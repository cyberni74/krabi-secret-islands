/**
 * <head> + JSON-LD for the tour landing pages (/tours and /tours/<slug>). Built on the shared helpers of ./seo.ts (not modified).
 * The tour pages are English only: one URL per page, self-canonical, no hreflang alternates and no ?lang variants.
 * Rules as in seo.ts: only mark up what is visible on the page, no AggregateRating/Review (REVIEWS_VERIFIED = false),
 * prices only from TOURS / SUNSET_EXTENSION (final price per boat, up to MAX_GUESTS guests).
 */
import { INFO_META, infoFaq } from "../krabi-guide/info-content";
import { TOURS, altFor, type Tour } from "./content";
import { documentDescription, documentTitle } from "./meta-fit";
import { BRAND_HEAD_LINKS, BUSINESS_ID, LANDING_PATH, ROBOTS_LARGE_IMAGES, absUrl, businessNode, langLinks, pageUrl, socialMeta } from "./seo";
import {
  tourMaxGuests,
  SUNSET_EXTENSION,
  TOURS_PATH,
  getTourPage,
  parkFeeText,
  stopName,
  tourFaq,
  tourPath,
  touristTypes,
  type TourLang,
  type TourPageContent,
} from "./tour-pages";

type Json = Record<string, unknown>;

/** Last content change of the tour pages (sitemap lastmod). Bump when the copy or tour data changes materially. */
export const TOUR_PAGES_UPDATED = "2026-12-21";

/** Language of the tour pages: always English (the site is English only). */
const EN = "en" as const;

const HOME: Record<TourLang, string> = { de: "Startseite", en: "Home" };
const TOURS_LABEL: Record<TourLang, string> = { de: "Touren", en: "Tours" };

/** Page language of the guest-info / legal pages: German by default, every other `?lang=` shows English. */
export function tourPageLang(search: { lang?: string }): TourLang {
  return search.lang && search.lang !== "de" ? "en" : "de";
}

/** Document title in the 55–60 character band when the source is close; never past 60. */
export function seoTitle(base: string): string {
  return documentTitle(base);
}

/** Absolute, language-free URL of a tour page (English only). */
const tourUrl = (path: string) => absUrl(path);

const crumbs = (tour?: { name: string; url: string }) => [
  { name: HOME.en, url: absUrl(LANDING_PATH) },
  { name: TOURS_LABEL.en, url: tourUrl(TOURS_PATH) },
  ...(tour ? [tour] : []),
];

function breadcrumbNode(url: string, items: { name: string; url: string }[]): Json {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })),
  };
}

function faqNode(url: string, items: { q: string; a: string }[]): Json {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

function offerNode(tour: Tour, url: string): Json {
  const perBoat = `Final price per boat (up to ${tourMaxGuests(tour)} guests), not per person. ${parkFeeText(EN)}`;
  return {
    "@type": "Offer",
    url,
    price: tour.price,
    priceCurrency: "THB",
    availability: "https://schema.org/InStock",
    priceSpecification: { "@type": "PriceSpecification", price: tour.price, priceCurrency: "THB", description: perBoat },
    seller: { "@id": BUSINESS_ID },
    ...(tour.sunsetExtension
      ? {
          addOn: {
            "@type": "Offer",
            name: SUNSET_EXTENSION.label.en,
            description: SUNSET_EXTENSION.desc.en,
            price: SUNSET_EXTENSION.price,
            priceCurrency: "THB",
          },
        }
      : {}),
  };
}

export function tourJsonLd(tour: Tour, page: TourPageContent): Json {
  const url = tourUrl(tourPath(tour.id));
  const name = tour.title.en;
  return {
    "@context": "https://schema.org",
    "@graph": [
      businessNode(EN),
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: page.title.en,
        description: page.description.en,
        inLanguage: EN,
        isPartOf: { "@id": BUSINESS_ID },
        primaryImageOfPage: { "@type": "ImageObject", url: absUrl(tour.image), caption: altFor(tour.image).en },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#trip` },
      },
      {
        "@type": "TouristTrip",
        "@id": `${url}#trip`,
        name,
        description: tour.description.en,
        url,
        image: absUrl(tour.image),
        inLanguage: EN,
        touristType: touristTypes(tour, EN),
        tripOrigin: { "@type": "Place", name: "Ao Nang or Krabi Town, Krabi" },
        itinerary: {
          "@type": "ItemList",
          itemListElement: tour.stops.map((s, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Place", name: stopName(s, EN) } })),
        },
        provider: { "@id": BUSINESS_ID },
        offers: offerNode(tour, url),
      },
      breadcrumbNode(url, crumbs({ name, url })),
      faqNode(url, tourFaq(tour, page, EN)),
    ],
  };
}

export function toursHubJsonLd(page: { title: string; description: string }): Json {
  const url = tourUrl(TOURS_PATH);
  return {
    "@context": "https://schema.org",
    "@graph": [
      businessNode(EN),
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: page.title,
        description: page.description,
        inLanguage: EN,
        isPartOf: { "@id": BUSINESS_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#tours` },
      },
      {
        "@type": "ItemList",
        "@id": `${url}#tours`,
        numberOfItems: TOURS.length,
        itemListElement: TOURS.map((t, i) => ({ "@type": "ListItem", position: i + 1, url: tourUrl(tourPath(t.id)), name: t.title.en })),
      },
      breadcrumbNode(url, crumbs()),
    ],
  };
}

export const TOURS_HUB_META = {
  title: {
    de: "Private Boat Tours Krabi by Catamaran | Krabi Secret Islands",
    en: "Private Boat Tours Krabi by Catamaran | Krabi Secret Islands",
  },
  description: {
    de: "Private catamaran tours from Ao Nang & Krabi Town: 4 Islands, Hong Island, Phi Phi, James Bond Island, Koh Rok, sunset and fishing. Up to 12 guests (fishing: 8), one price per boat.",
    en: "Private catamaran tours from Ao Nang & Krabi Town: 4 Islands, Hong Island, Phi Phi, James Bond Island, Koh Rok, sunset and fishing. Up to 12 guests (fishing: 8), one price per boat.",
  },
};

const canonical = (path: string) => [{ rel: "canonical", href: tourUrl(path) }, ...BRAND_HEAD_LINKS];

/** `head()` result for /tours/<slug>. */
export function tourHead(slug: string) {
  const found = getTourPage(slug);
  if (!found) {
    return {
      meta: [{ title: "Tour not found | Krabi Secret Islands" }, { name: "robots", content: "noindex" }, { name: "theme-color", content: "#0a192f" }],
      links: BRAND_HEAD_LINKS,
    };
  }
  const { tour, page } = found;
  const path = tourPath(tour.id);
  const title = seoTitle(page.title.en);
  const description = documentDescription(page.description.en);
  const alt = altFor(tour.image).en;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "theme-color", content: "#0a192f" },
      ROBOTS_LARGE_IMAGES,
      ...socialMeta({ title, description, url: tourUrl(path), image: tour.image, type: "website", lang: EN }),
      { property: "og:image:alt", content: alt },
      { name: "twitter:image:alt", content: alt },
      { "script:ld+json": tourJsonLd(tour, page) },
    ],
    links: canonical(path),
  };
}

/** `head()` result for /tours. */
export function toursHubHead() {
  const title = seoTitle(TOURS_HUB_META.title.en);
  const description = documentDescription(TOURS_HUB_META.description.en);
  const image = TOURS[0].image;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "theme-color", content: "#0a192f" },
      ROBOTS_LARGE_IMAGES,
      ...socialMeta({ title, description, url: tourUrl(TOURS_PATH), image, type: "website", lang: EN }),
      { property: "og:image:alt", content: altFor(image).en },
      { name: "twitter:image:alt", content: altFor(image).en },
      { "script:ld+json": toursHubJsonLd({ title: TOURS_HUB_META.title.en, description }) },
    ],
    links: canonical(TOURS_PATH),
  };
}

/** Guest-info page (/info, DE + EN). */
export const INFO_PATH = "/info";

export function infoJsonLd(lang: TourLang): Json {
  const url = pageUrl(INFO_PATH, lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      businessNode(lang),
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: INFO_META.title[lang],
        description: INFO_META.description[lang],
        inLanguage: lang,
        isPartOf: { "@id": BUSINESS_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      breadcrumbNode(url, [
        { name: HOME[lang], url: pageUrl(LANDING_PATH, lang) },
        { name: lang === "de" ? "Gäste-Info" : "Guest info", url },
      ]),
      faqNode(url, infoFaq(lang)),
    ],
  };
}

export function infoHead(lang: TourLang) {
  const title = seoTitle(INFO_META.title[lang]);
  const description = documentDescription(INFO_META.description[lang]);
  const image = TOURS[0].image;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "theme-color", content: "#0a192f" },
      ROBOTS_LARGE_IMAGES,
      ...socialMeta({ title, description, url: pageUrl(INFO_PATH, lang), image, type: "website", lang }),
      { property: "og:image:alt", content: altFor(image)[lang] },
      { name: "twitter:image:alt", content: altFor(image)[lang] },
      { "script:ld+json": infoJsonLd(lang) },
    ],
    links: [...langLinks(INFO_PATH, lang, ["de", "en"]), ...BRAND_HEAD_LINKS],
  };
}

const LEGAL_PATH = { imprint: "/impressum", privacy: "/datenschutz" } as const;
const LEGAL_COPY = {
  imprint: {
    title: { de: "Impressum Krabi Secret Islands Co | Pak Nam, Krabi 81000", en: "Imprint of Krabi Secret Islands Co | Pak Nam, Krabi 81000" },
    description: {
      de: "Impressum von Krabi Secret Islands Co.: Pak Nam, Mueang Krabi, Krabi 81000, Thailand, E-Mail und WhatsApp. Private Bootstouren ab Ao Nang und Krabi Town.",
      en: "Imprint of Krabi Secret Islands Co.: Pak Nam, Mueang Krabi, Krabi 81000, Thailand, email and WhatsApp. Private boat tours from Ao Nang and Krabi Town.",
    },
  },
  privacy: {
    title: { de: "Datenschutz von Krabi Secret Islands | Daten der Buchung", en: "Privacy Policy of Krabi Secret Islands | Your Booking Data" },
    description: {
      de: "Datenschutz von Krabi Secret Islands: Buchungsanfragen speichern Name und Tourwunsch. Auskunft oder Löschung per E-Mail, Aufbewahrung nur solange nötig.",
      en: "Privacy policy of Krabi Secret Islands: what a booking request stores, how long we keep it, and how to ask by email for access or deletion of your details.",
    },
  },
} as const;

/** `<head>` for /impressum and /datenschutz (German unprefixed, English under /en). */
export function legalHead(kind: keyof typeof LEGAL_COPY, lang: TourLang) {
  const path = LEGAL_PATH[kind];
  const title = seoTitle(LEGAL_COPY[kind].title[lang]);
  const description = documentDescription(LEGAL_COPY[kind].description[lang]);
  const url = pageUrl(path, lang);
  const name = LEGAL_COPY[kind].title[lang];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "theme-color", content: "#0a192f" },
      ROBOTS_LARGE_IMAGES,
      ...socialMeta({ title, description, url, type: "website", lang }),
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@graph": [
            businessNode(lang),
            { "@type": "WebPage", "@id": url, url, name, description, inLanguage: lang, isPartOf: { "@id": BUSINESS_ID } },
            {
              "@type": "BreadcrumbList",
              "@id": `${url}#breadcrumb`,
              itemListElement: [
                { "@type": "ListItem", position: 1, name: HOME[lang], item: pageUrl(LANDING_PATH, lang) },
                { "@type": "ListItem", position: 2, name, item: url },
              ],
            },
          ],
        },
      },
    ],
    links: [...langLinks(path, lang, ["de", "en"]), ...BRAND_HEAD_LINKS],
  };
}
