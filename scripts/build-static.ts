/**
 * build:static — GitHub Pages build (docs/decisions.md D23).
 * Runs the Next static export, then adds what a plain file host needs:
 * a root redirect (the proxy does this on a server), directory indexes.
 * (Custom domain and Jekyll need no files here: Pages deploys via Actions.)
 */
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { EMPTY_EXPORT_SLUG } from "../src/config/locales";
import { features } from "../src/config/site";

const OUT = "out";
const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
if (!origin) {
  console.error("build:static FAILED — set NEXT_PUBLIC_SITE_URL (canonical URLs are baked in)");
  process.exit(1);
}

rmSync(OUT, { recursive: true, force: true });
const build = spawnSync("pnpm", ["exec", "next", "build"], {
  stdio: "inherit",
  env: { ...process.env, STATIC_EXPORT: "1" },
});
if (build.status !== 0) process.exit(build.status ?? 1);

// Stand-ins for dynamic routes that have no entries yet, and pages that are
// switched off (glossary): their export is a 404 body served with status 200.
const drop = (dir: string): void => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.name.startsWith(EMPTY_EXPORT_SLUG) || (!features.showGlossary && /^glossary(\.|$)/.test(entry.name))) {
      rmSync(path, { recursive: true, force: true });
    } else if (entry.isDirectory() && entry.name !== "_next") drop(path);
  }
};
drop(OUT);

// /en is both en.html and the folder en/: give every page a directory index
// too, so /en, /en/ and /en/contact/ all resolve. Canonicals prevent duplicates.
function addIndexes(dir: string): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "_next") addIndexes(path);
    } else if (entry.name.endsWith(".html") && !["index.html", "404.html", "_not-found.html"].includes(entry.name)) {
      const target = path.slice(0, -".html".length);
      mkdirSync(target, { recursive: true });
      if (!existsSync(join(target, "index.html"))) copyFileSync(path, join(target, "index.html"));
    }
  }
}
addIndexes(OUT);

const robots = process.env.SITE_ENV === "production" ? "" : '<meta name="robots" content="noindex">';
writeFileSync(
  join(OUT, "index.html"),
  `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>INCLUDE</title>${robots}<link rel="canonical" href="${origin}/en"><meta http-equiv="refresh" content="0; url=/en"></head><body><p><a href="/en">INCLUDE</a></p></body></html>\n`,
);
console.log(`build:static done — ${OUT}/ for ${origin}`);
