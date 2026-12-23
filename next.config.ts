import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/lib/i18n/request.ts");

// Security headers (§12). CSP starts Report-Only; enforced after a soak period (ADR pending).
const securityHeaders: NonNullable<NextConfig["headers"]> = async () => [
  {
    source: "/:path*",
    headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
      },
      { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
      {
        key: "Content-Security-Policy-Report-Only",
        value: [
          "default-src 'self'",
          "img-src 'self'",
          "font-src 'self'",
          "connect-src 'self'",
          "style-src 'self' 'unsafe-inline'",
          "script-src 'self'",
          "base-uri 'self'",
          "form-action 'self'",
          "frame-ancestors 'none'",
          "object-src 'none'",
        ].join("; "),
      },
      { key: "X-Frame-Options", value: "DENY" },
    ],
  },
];

/**
 * STATIC_EXPORT=1 (pnpm build:static) builds the GitHub Pages variant (D23):
 * plain files in out/. Files named *.server.ts(x) — proxy, API routes and other
 * routes that need a server or must not be public — are routes only in the
 * normal build, because "server.ts" is not a page extension in the static one.
 */
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  output: isStatic ? "export" : "standalone",
  pageExtensions: isStatic ? ["tsx", "ts"] : ["server.tsx", "server.ts", "tsx", "ts"],
  ...(isStatic
    ? {
        images: { unoptimized: true },
        turbopack: {
          resolveAlias: { "@/app/actions/contact": "./src/app/actions/contact.static.ts" },
        },
      }
    : { headers: securityHeaders }),
  reactStrictMode: true,
  poweredByHeader: false,

  // Repo content (MDX/YAML) is read at runtime by the loaders; include it in
  // the standalone trace or every loadPage/listNews call 404s silently.
  outputFileTracingIncludes: { "/**": ["./content/**/*"] },

  // Lint runs via `pnpm lint` in CI, not on every build (build stays fast, deterministic).
};

export default withNextIntl(nextConfig);
