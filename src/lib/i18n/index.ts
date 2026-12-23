import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Links must target the physical English segments, exactly as src/proxy.server.ts
// serves them: with localised pathnames, draft-locale links 404 (/it/il-progetto).
const { pathnames: _localised, ...linkRouting } = routing;

/**
 * Link/usePathname derived from next-intl HOW IT RUNS: locale-prefixed, with
 * hrefs accepted as plain strings so dynamic routes (/news/[slug] etc.) can
 * render filled URLs.
 */
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(
  // Loose hrefs: typed as `string` so dynamic routes render filled URLs.
  linkRouting as unknown as Parameters<typeof createNavigation>[0],
);

export { routing } from "./routing";
