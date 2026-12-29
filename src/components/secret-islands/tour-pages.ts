/**
 * Content layer of the tour landing pages (/tours/<slug>). The site is English only: `en` is rendered and indexed,
 * `de` is kept in the L objects for type compatibility.
 *
 * Unique copy per tour (SEO title, meta description, H1, intro, audience, FAQ) lives in ./tour-pages-a.ts and ./tour-pages-b.ts.
 * Everything else on a page – price, duration, start time, stops/itinerary, inclusions, the sunset extension, the "price" FAQ –
 * is derived from TOURS / SUNSET_EXTENSION / MAX_GUESTS (content.ts), so a price or inclusion change in one place updates the
 * landing page, the schema.org Offer and the FAQ together.
 * No fact may be added here that is not in TOURS, the Insider Guide or the fixed boat facts (BOAT_FACTS).
 */
import { FISHING_GEAR_NOTE, MAX_GUESTS, SLOTS, tourMaxGuests, SUNSET_EXTENSION, TOURS, type L, type Tour, type TourCategory } from "./content";
import { TOUR_PAGES_A } from "./tour-pages-a";
import { TOUR_PAGES_B } from "./tour-pages-b";
import { TOUR_PAGES_C } from "./tour-pages-c";
import { TOUR_GROUPS, TOUR_SLUGS, TOURS_PATH, legacyTourLocation, tourIdForSlug } from "./tour-slugs";

export { FISHING_GEAR_NOTE, MAX_GUESTS, SUNSET_EXTENSION, tourMaxGuests, TOUR_GROUPS, TOUR_SLUGS, TOURS_PATH, legacyTourLocation, tourIdForSlug };
export type TourLang = "de" | "en";

export type TourPageContent = {
  /** SEO <title> without brand (≤ 60 characters; the brand is appended by tour-seo.ts only if it still fits). */
  title: L;
  /** Meta description, 140–158 characters. */
  description: L;
  h1: L;
  /** 140–220 words, paragraphs separated by a blank line. */
  intro: L;
  /** "Who is it for" – 2–3 sentences. */
  audience: L;
  /** Tour-specific questions (start point and price/inclusions are added by tourFaq()). */
  faq: { q: L; a: L }[];
  /** Tour ids of the three related tours. */
  related: string[];
  /** Optional figure shown under the itinerary (own image file in /public/images). */
  figure?: { src: string; alt: L; caption?: L; width: number; height: number };
};

export const TOUR_PAGES: Record<string, TourPageContent> = { ...TOUR_PAGES_A, ...TOUR_PAGES_B, ...TOUR_PAGES_C };

export function getTourPage(slug: string): { tour: Tour; page: TourPageContent; slug: string } | undefined {
  const id = tourIdForSlug(slug);
  const tour = id ? TOURS.find((t) => t.id === id) : undefined;
  const page = id ? TOUR_PAGES[id] : undefined;
  return tour && page ? { tour, page, slug } : undefined;
}

export const tourPath = (tourId: string) => `${TOURS_PATH}/${TOUR_SLUGS[tourId]}`;

/** Fixed boat facts shown on every tour page – only what the owner's photos show (no engine power, length or cabin claims). */
export const BOAT_FACTS = {
  title: { de: "Ihr Boot: privater Power-Katamaran", en: "Your boat: a private power catamaran" } as L,
  items: [
    { de: "Weißer Power-Katamaran mit zwei Rümpfen und zwei Außenbordmotoren", en: "White power catamaran with two hulls and twin outboard engines" },
    { de: "Großes Hardtop-Sonnendach über gepolsterten Sitzbänken", en: "Large hardtop sun roof over cushioned bench seats" },
    { de: "Lounge im Heck mit Tisch, offenes Vorschiff mit Reling", en: "Rear lounge with a table, open bow deck with railings" },
    { de: "Zwei Rümpfe: ruhige, stabile Lage im Wasser", en: "Two hulls: calm and stable in the water" },
    { de: `Maximal ${MAX_GUESTS} Gäste – privat, ohne fremde Gruppe`, en: `Maximum ${MAX_GUESTS} guests – private, no other groups` },
  ] as L[],
};

/* ───────── Derived pieces ───────── */

/** Stop names stored in TOURS (content.ts) → display name per language. Anything not listed is a place name used as is. */
const STOP_NAMES: Record<string, L> = {
  "Tup Sandbank": { de: "Tup-Sandbank", en: "Tup sandbar" },
  "Phra Nang Cave": { de: "Phra Nang Cave Beach", en: "Phra Nang Cave Beach" },
  "Phra Nang Bay": { de: "Phra-Nang-Bucht", en: "Phra Nang Bay" },
  "Koh Hong Lagoon": { de: "Lagune von Koh Hong", en: "Koh Hong Lagoon" },
  "Pileh Lagoon": { de: "Pileh-Lagune", en: "Pileh Lagoon" },
  "Phang Nga Bay": { de: "Phang-Nga-Bucht", en: "Phang Nga Bay" },
};

export function stopName(stop: string, lang: TourLang): string {
  return STOP_NAMES[stop]?.[lang] ?? stop;
}

export function formatTime(time: string, lang: TourLang): string {
  if (lang === "de") return `${time} Uhr`;
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "pm" : "am"}`;
}

/** Start times of the tour (slot times from SLOTS: full day 09:00, sunset 17:00). */
export function tourStarts(tour: Tour): { label: L; time: string }[] {
  return tour.slots.flatMap((id) => {
    const slot = SLOTS.find((s) => s.id === id);
    return slot ? [{ label: slot.label, time: slot.time }] : [];
  });
}

export function formatHours(hours: number, lang: TourLang): string {
  const n = lang === "de" ? String(hours).replace(".", ",") : String(hours);
  return lang === "de" ? `${n} Std.` : `${n} hrs`;
}

/** Plain-text price for running text: "18.400 THB" (de) / "THB 18,400" (en). */
export function priceText(price: number, lang: TourLang): string {
  const grouped = String(price).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "de" ? "." : ",");
  return lang === "de" ? `${grouped} THB` : `THB ${grouped}`;
}

/** One sentence on the optional sunset extension (only for tours with `sunsetExtension`). */
export function sunsetExtensionText(lang: TourLang): string {
  const p = priceText(SUNSET_EXTENSION.price, lang);
  return lang === "de"
    ? `Optional verlängern Sie die Tour mit der Sunset-Verlängerung bis 19:00 Uhr für ${p} pro Boot – Sonnenuntergang auf dem Meer inklusive.`
    : `Optionally, extend the trip until 7 pm with the sunset extension for ${p} per boat – sunset on the sea included.`;
}

/** General park-fee sentence: no amounts (they are set by the parks and paid on site). */
export function parkFeeText(lang: TourLang): string {
  return lang === "de"
    ? "Eintrittsgebühren der Nationalparks sind nicht im Preis enthalten und werden vor Ort bezahlt."
    : "National park entrance fees are not included in the price and are paid on site.";
}

/** Tour-specific FAQ + data-derived questions about start point and price/inclusions (answers built only from TOURS). */
export function tourFaq(tour: Tour, page: TourPageContent, lang: TourLang): { q: string; a: string }[] {
  const items = page.faq.map((f) => ({ q: f.q[lang], a: f.a[lang] }));
  const included = tour.includes.map((i) => i[lang]).join("; ");
  const fish = tour.fishing ? ` ${FISHING_GEAR_NOTE[lang]}` : "";
  const ext = tour.sunsetExtension ? ` ${sunsetExtensionText(lang)}` : "";
  const q = lang === "de" ? "Was kostet die Tour und was ist enthalten?" : "How much does the tour cost and what is included?";
  const a =
    lang === "de"
      ? `Die Tour kostet ${priceText(tour.price, lang)} pro Boot für bis zu ${tourMaxGuests(tour)} Gäste, nicht pro Person (${tour.duration.de}). Enthalten sind: ${included}. ${parkFeeText(lang)}${fish}${ext}`
      : `The tour costs ${priceText(tour.price, lang)} per boat for up to ${tourMaxGuests(tour)} guests, not per person (${tour.duration.en}). Included: ${included}. ${parkFeeText(lang)}${fish}${ext}`;
  const times = tourStarts(tour).map((x) => formatTime(x.time, lang)).join(" / ");
  const startQ = lang === "de" ? "Wo startet die Tour und wann geht es los?" : "Where does the tour start and at what time?";
  const startA =
    lang === "de"
      ? `Abfahrt ist in Ao Nang oder Krabi Town um ${times}. Den genauen Treffpunkt bestätigen wir Ihnen nach der Anfrage; vor Ort kommen Sie bequem per Taxi hin.`
      : `Departure is from Ao Nang or Krabi Town at ${times}. We confirm the exact meeting point after your inquiry; a taxi gets you there easily.`;
  return [...items, { q: startQ, a: startA }, { q, a }];
}

/** Short audience labels for schema.org `touristType`, derived from the tour's categories. */
const TOURIST_TYPE: Record<TourCategory, L> = {
  single: { de: "Inselhopping-Interessierte", en: "Island-hopping travellers" },
  combo: { de: "Reisende, die zwei Touren an einem Tag verbinden", en: "Travellers combining two trips in one day" },
  sunset: { de: "Paare und Sonnenuntergangs-Fans", en: "Couples and sunset lovers" },
  fishing: { de: "Angelfreunde", en: "Fishing enthusiasts" },
};
export function touristTypes(tour: Tour, lang: TourLang): string[] {
  return [...tour.categories.map((c) => TOURIST_TYPE[c][lang]), lang === "de" ? `Familien und Gruppen bis ${tourMaxGuests(tour)} Personen` : `Families and groups of up to ${tourMaxGuests(tour)}`];
}
