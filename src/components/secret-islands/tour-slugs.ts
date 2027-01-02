import type { L, TourCategory } from "./content";

/** Public path of the tour landing pages (/tours and /tours/<slug>). English only. */
export const TOURS_PATH = "/tours";
/** Former German path of the tour pages: /touren and /touren/<slug> answer with a 301 to /tours. */
export const LEGACY_TOURS_PATH = "/touren";

/**
 * SEO slugs of the tour landing pages, keyed by TOURS id (content.ts). English kebab-case, primary keyword first.
 * Kept in its own tiny module so the landing page (sections-mid) can link to the pages without bundling the page copy.
 * Changing a slug later needs an entry in LEGACY_TOUR_SLUGS (301 from the old URL).
 */
export const TOUR_SLUGS: Record<string, string> = {
  "4-islands": "4-islands-tour-krabi",
  "hong-island": "hong-island-tour-krabi",
  "phi-phi": "phi-phi-tour-from-krabi",
  "4-islands-hong": "4-islands-hong-island-combo",
  "4-islands-phi-phi": "4-islands-phi-phi-combo",
  "phi-phi-hong": "phi-phi-hong-island-combo",
  "james-bond-hong": "james-bond-island-hong-island-tour",
  "koh-rok-koh-ha": "koh-rok-koh-ha-tour",
  "fishing-4-islands": "fishing-trip-4-islands-zone-krabi",
  "fishing-phi-phi": "fishing-trip-phi-phi-zone-krabi",
  "fishing-offshore-60-85": "offshore-fishing-krabi-60-85m",
  "fishing-offshore-100-180": "offshore-fishing-krabi-100-180m",
};

/**
 * Former /touren/<slug> addresses → current English slug, or `null` for the overview (/tours).
 * Covers the removed speedboat tours and the short-lived German slugs of the current tours.
 * /touren/<old> answers with a permanent 301 (src/routes/touren.$slug.tsx); unknown slugs also go to /tours.
 */
export const LEGACY_TOUR_SLUGS: Record<string, string | null> = {
  // German slugs of the current tours
  "4-islands-tour-krabi": "4-islands-tour-krabi",
  "4-islands-sunset-tour-krabi": "4-islands-tour-krabi",
  "hong-island-tour-krabi": "hong-island-tour-krabi",
  "phi-phi-tour-krabi": "phi-phi-tour-from-krabi",
  "4-islands-hong-island-kombi": "4-islands-hong-island-combo",
  "4-islands-phi-phi-kombi": "4-islands-phi-phi-combo",
  "phi-phi-hong-island-kombi": "phi-phi-hong-island-combo",
  "james-bond-island-hong-island-tour": "james-bond-island-hong-island-tour",
  "koh-rok-koh-ha-tour": "koh-rok-koh-ha-tour",
  // Removed tours (old speedboat programme)
  "hong-island-privat": "hong-island-tour-krabi",
  "phi-phi-frueh": "phi-phi-tour-from-krabi",
  "koh-rok-koh-haa-schnorcheln": "koh-rok-koh-ha-tour",
  "james-bond-island-privat": "james-bond-island-hong-island-tour",
  "railay-phra-nang-halbtagestour": "4-islands-tour-krabi",
  "familien-bootstour-krabi": "4-islands-tour-krabi",
  "sunset-dinner-krabi": "4-islands-tour-krabi",
  "sunset-plankton-kombi": "4-islands-tour-krabi",
  "leuchtendes-plankton-krabi": "4-islands-tour-krabi",
  "koh-roi-phang-nga-bucht": "james-bond-island-hong-island-tour",
  "riff-angeln-krabi": null,
  "hochseeangeln-krabi": null,
  "nacht-tintenfisch-angeln": null,
  "catch-and-cook-sunset-bbq": null,
};

/**
 * Removed tour pages under /tours/<slug> -> closest current tour page (permanent 301, see server/middleware/seo.ts).
 * The standalone 4 Islands Sunset Tour (17:00-20:00) was removed on 2027-01-02: only the 12 tours of the owner's list.
 */
export const REMOVED_TOUR_PAGES: Record<string, string> = {
  "4-islands-sunset-tour-krabi": "4-islands-tour-krabi",
};

const ID_BY_SLUG = new Map(Object.entries(TOUR_SLUGS).map(([id, slug]) => [slug, id]));

export function tourIdForSlug(slug: string): string | undefined {
  return ID_BY_SLUG.get(slug);
}

/** 301 target for a former /touren/<slug> address: the matching /tours/<slug> page, otherwise the overview /tours. */
export function legacyTourLocation(slug: string): string {
  const target = Object.prototype.hasOwnProperty.call(LEGACY_TOUR_SLUGS, slug) ? LEGACY_TOUR_SLUGS[slug] : ID_BY_SLUG.has(slug) ? slug : null;
  return target ? `${TOURS_PATH}/${target}` : TOURS_PATH;
}

/** Tour groups of the overview (/touren) and the footer; the first category of a tour decides its group. */
export const TOUR_GROUPS: { id: TourCategory; anchor: string; title: L }[] = [
  { id: "single", anchor: "tagestouren", title: { de: "Tagestouren", en: "Day trips" } },
  { id: "combo", anchor: "kombi-touren", title: { de: "Kombi-Touren", en: "Combo trips" } },
  { id: "fishing", anchor: "angeltouren", title: { de: "Angeltouren", en: "Fishing trips" } },
];

/** Label of the link on the landing-page tour cards. Plain {de,en} object here (not inline in a .tsx) – zh/ko/ja fall back to English. */
export const TOUR_PAGE_LINK: L = { de: "Details & itinerary", en: "Details & itinerary" };
