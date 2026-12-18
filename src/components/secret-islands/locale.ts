/**
 * The site is English only, on unprefixed URLs (`/`, `/krabi-guide/…`, `/tours/…`). Visitors who want another
 * language use the Google Translate widget in the header – there are no translated URLs any more.
 *
 * Former language URLs are folded into the English page with ONE 301 hop:
 * `/de/…`, `/en/…`, `/zh/…`, `/ko/…`, `/ja/…` lose their prefix, and any `?lang=` parameter is dropped.
 */
import { TOURS_PATH, legacyTourLocation } from "./tour-slugs";

export type LocaleId = "de" | "en" | "zh" | "ko" | "ja";

/** Public HTML pages (cache headers). Assets, admin and sitemap are not content paths. */
export function isContentPath(pathname: string): boolean {
  return pathname === "/" || /^\/(krabi-guide|tours|touren|info|impressum|datenschutz)(\/|$)/.test(pathname);
}

export function splitLocalePrefix(pathname: string): { prefix: LocaleId | null; bare: string } {
  const match = pathname.match(/^\/(de|en|zh|ko|ja)(?=\/|$)/i);
  if (!match) return { prefix: null, bare: pathname || "/" };
  const prefix = match[1].toLowerCase() as LocaleId;
  const rest = pathname.slice(match[1].length + 1);
  const bare = rest === "" ? "/" : rest.startsWith("/") ? rest : `/${rest}`;
  return { prefix, bare };
}

/** Public path of a page. Every former language maps to the one English URL. */
export function localizedPath(path: string): string {
  return path === "" ? "/" : path.startsWith("/") ? path : `/${path}`;
}

/**
 * One-hop target for a request that is not already canonical, or null when the URL should stay.
 * Strips a former language prefix, a `?lang=` parameter and trailing slashes in the same redirect.
 */
export function localeRedirectTarget(pathname: string, search: string): string | null {
  const trimmed = pathname.length > 1 ? pathname.replace(/\/+$/, "") || "/" : pathname;
  // Old /secret-islands URLs are rewritten by their own route.
  if (trimmed === "/secret-islands" || trimmed.startsWith("/secret-islands/")) return null;

  let path = splitLocalePrefix(trimmed).bare;
  // Former German tour URLs go straight to the English tour page (one hop, also from `/en/touren/…`).
  if (path === "/touren") path = TOURS_PATH;
  else if (path.startsWith("/touren/")) path = legacyTourLocation(path.slice("/touren/".length));
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  params.delete("lang");
  const qs = params.toString();
  const target = qs ? `${path}?${qs}` : path;
  return target !== `${pathname}${search}` ? target : null;
}

/** Router input: nothing to rewrite (former prefixes are redirected by the server middleware before routing). */
export function rewriteLocaleInput({ url }: { url: URL }): URL {
  return url;
}

/** Router output: internal links never carry a language – drop any `?lang=` that old link helpers still add. */
export function rewriteLocaleOutput({ url }: { url: URL }): URL {
  const next = new URL(url.href);
  next.searchParams.delete("lang");
  return next;
}
