import { createFileRoute } from "@tanstack/react-router";
import { ARTICLES, readyGuideImages, type GuideArticle } from "@/components/krabi-guide/articles";
import { AERIAL_SHOTS, GALLERY, IMG, TOURS } from "@/components/secret-islands/content";
import { GUIDE_PATH, LANDING_PATH, absUrl } from "@/components/secret-islands/seo";
import { TOUR_PAGES, TOUR_SLUGS, TOURS_PATH, tourPath } from "@/components/secret-islands/tour-pages";
import { INFO_PATH, TOUR_PAGES_UPDATED } from "@/components/secret-islands/tour-seo";
import dates from "@/generated/content-dates.json";

/**
 * XML sitemap of the English-only site: one URL per page, no hreflang alternates and no ?lang variants.
 * Tour pages live under /tours/<english-slug>; the former /touren addresses 301 and are not listed.
 * Marketplace pages are not listed here – add them (or a sitemap index) when they should be submitted.
 * <lastmod> = real change date of the content files (src/generated/content-dates.json, written by `npm run dates` from git).
 */

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Image sitemap: only <image:loc> is still used by Google (caption/title/geo/license were deprecated in 2022). */
function imageTags(images: readonly string[]) {
  return [...new Set(images.map(absUrl))]
    .map((src) => `    <image:image>\n      <image:loc>${esc(src)}</image:loc>\n    </image:image>`)
    .join("\n");
}

const tourImages = (ids?: readonly string[]) => TOURS.filter((t) => !ids || ids.includes(t.id)).map((t) => t.image);

/** Images visible on the landing page (hero, tour cards, aerial shots, gallery). */
const LANDING_IMAGES = [...new Set([IMG.hero, ...tourImages(), ...AERIAL_SHOTS.map((s) => s.src), ...GALLERY.map((g) => g.src)])];
/** Hub: the article card images. */
const HUB_IMAGES = ARTICLES.map((a) => a.image);
/** Article: hero, uploaded gallery photos, tour cards. */
const articleImages = (a: GuideArticle) => [a.image, ...readyGuideImages(a).map((i) => i.src), ...a.sections.flatMap((s) => (s.figure ? [s.figure.src] : [])), ...tourImages(a.tourIds)];

function entry(path: string, lastmod: string, images: readonly string[] = []) {
  const imgs = images.length ? `\n${imageTags(images)}` : "";
  return `  <url>\n    <loc>${esc(absUrl(path))}</loc>\n    <lastmod>${lastmod}</lastmod>${imgs}\n  </url>`;
}

const tourLastmod = (d: string) => (d > TOUR_PAGES_UPDATED ? d : TOUR_PAGES_UPDATED);

function buildSitemap() {
  const tours = TOURS.filter((t) => TOUR_SLUGS[t.id] && TOUR_PAGES[t.id]);
  const urls = [
    entry(LANDING_PATH, dates.landing, LANDING_IMAGES),
    entry(GUIDE_PATH, dates.hub, HUB_IMAGES),
    entry(TOURS_PATH, tourLastmod(dates.tours), tourImages()),
    entry(INFO_PATH, dates.info),
    entry("/impressum", dates.info),
    entry("/datenschutz", dates.info),
    ...tours.map((t) => entry(tourPath(t.id), tourLastmod(dates.tours), [t.image, ...(TOUR_PAGES[t.id].figure ? [TOUR_PAGES[t.id].figure!.src] : [])])),
    ...ARTICLES.map((a) => entry(`${GUIDE_PATH}/${a.slug}`, (dates.slugs as Record<string, string>)[a.slug] ?? a.updated, articleImages(a))),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>
`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(buildSitemap(), {
          headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" },
        }),
    },
  },
});
