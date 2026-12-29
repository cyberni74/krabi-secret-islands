import { seoImage } from "./image-map";
export type Lang = "de" | "en" | "zh" | "ko" | "ja";
/** Source strings: German + English. The site renders English only (`en`); `de` is kept for internal use. */
export type L = { de: string; en: string };

export const LANGS: { id: Lang; label: string; flag: string; html: string }[] = [
  { id: "de", label: "Deutsch", flag: "🇩🇪", html: "de" },
  { id: "en", label: "English", flag: "🇬🇧", html: "en" },
  { id: "zh", label: "中文", flag: "🇨🇳", html: "zh-Hans" },
  { id: "ko", label: "한국어", flag: "🇰🇷", html: "ko" },
  { id: "ja", label: "日本語", flag: "🇯🇵", html: "ja" },
];

export const BRAND = {
  name: "Krabi Secret Islands",
  domain: "krabi-secret-islands.com",
  email: "info@krabi-secret-islands.com",
  // WhatsApp number (international format, digits only).
  whatsapp: "66922562293",
  whatsappDisplay: "+66 92 256 2293",
  instagram: "https://www.instagram.com/krabi_secret_islands/",
  facebook: "https://www.facebook.com/krabisecretislands",
  location: { de: "Pak Nam, Mueang Krabi, Krabi 81000, Thailand", en: "Pak Nam, Mueang Krabi, Krabi 81000, Thailand" },
};

/** Owner-supplied lockup (transparent PNG). Square app icon derived from the round scene: /icons/icon-512.png. */
export const LOGO_URL = "/brand/krabi-secret-islands-logo-800w.png";

/** Higgsfield illustration: overcrowded longtail boat (used in the Longtail-vs-Speedboat story). Move to /public/images/ for production. */
export const LONGTAIL_CROWD_IMG = {
  src: seoImage("crowded-longtail-boat-krabi.webp"),
  alt: {
    de: "Überfülltes Longtail-Boot in Krabi: genervtes Paar auf harten Holzbänken zwischen fremden Touristen und quengelnden Kindern",
    en: "Crowded longtail boat in Krabi packed with tourists – the opposite of a private catamaran tour from Ao Nang & Krabi Town",
  },
};

/** Higgsfield: our speedboat alone in a turquoise lagoon, couple relaxing with champagne. Move to /public/images/ for production. */
export const ROMANCE_IMGS = [
  {
    src: "/images/private-catamaran-krabi-couple-bow.webp",
    alt: {
      de: "Paar sitzt auf dem Bug des privaten Katamarans vor einer Kalksteinwand mit Dschungel bei Krabi",
      en: "Couple sitting on the bow of the private catamaran in front of a jungle-covered limestone cliff near Krabi",
    },
  },
  {
    src: "/images/sunset-tour-krabi-private-catamaran-phra-nang.webp",
    alt: {
      de: "Privater Katamaran bei Sonnenuntergang in der Phra-Nang-Bucht vor Kalksteinfelsen, Krabi",
      en: "Private catamaran at sunset in Phra Nang Bay in front of limestone cliffs, Krabi",
    },
  },
];

/** Scene photos generated with Higgsfield (GPT Image 2.5, 2K), SEO-named via /bilder/ (see image-map.ts). */

export const IMG = {
  // Our boat: white power catamaran (owner photos, /public/images). The old speedboat is gone – never show it again.
  hero: "/images/private-catamaran-krabi.webp",
  boat: "/images/private-catamaran-krabi.webp",
  boatCliff: "/images/power-catamaran-krabi-limestone-cliff.webp",
  boatFamily: "/images/private-catamaran-krabi-family.webp",
  boatCouple: "/images/private-catamaran-krabi-couple-bow.webp",
  boatLounge: "/images/private-catamaran-krabi-lounge-fruit.webp",
  // Aerial of Koh Hong (owner-supplied photo, /public/images) – aerial-shots / pillar image.
  hongAerial: "/images/koh-hong-island-private-tour.webp",
  ebbeFlut: "/images/ao-nang-boat-tour-gezeiten-ebbe-flut-vergleich-bucht-krabi.webp",
  krabiTown: "/images/ao-nang-boat-tour-krabi-town-uferpromenade-sonnenuntergang.webp",
  karstAerial: "/images/ao-nang-boat-tour-karstinseln-luftaufnahme-speedboat-andamanensee-krabi.webp",
  railayBeach: "/images/ao-nang-boat-tour-railay-strand-kalksteinfelsen-boote-krabi.webp",
  turquoiseBay: "/images/ao-nang-boat-tour-tuerkise-bucht-luftaufnahme-kalksteinfelsen-krabi.webp",
  tupChicken: "/images/ao-nang-boat-tour-tup-sandbank-chicken-island-krabi-luftblick.webp",
  beachBoats: "/images/ao-nang-boat-tour-weisser-strand-kalksteinfelsen-boote-krabi.webp",
  longtailExhaust: "/images/book-krabi-boat-longtail-boote-dieselabgase-rauchfahne-kanal.webp",
  karstAerialBoats: "/images/book-krabi-boat-karstinseln-luftaufnahme-boote-andamanensee.webp",
  emeraldLagoon: "/images/ao-nang-boat-tour-smaragdgruene-lagune-kalksteinwaende-krabi.webp",
  // Tour scenes with our catamaran (Higgsfield, generated from the owner's boat photos, /public/images).
  poda: "/images/4-islands-tour-krabi-private-catamaran-koh-poda.webp",
  tup: "/images/tup-sandbar-krabi-private-catamaran.webp",
  sunsetCat: "/images/sunset-tour-krabi-private-catamaran-phra-nang.webp",
  hong: "/images/hong-island-tour-krabi-private-catamaran-lagoon.webp",
  maya: "/images/phi-phi-tour-krabi-private-catamaran-maya-bay.webp",
  pileh: "/images/pileh-lagoon-phi-phi-private-catamaran.webp",
  bamboo: "/images/bamboo-island-phi-phi-private-catamaran.webp",
  jamesBond: "/images/james-bond-island-tour-private-catamaran-phang-nga.webp",
  kohRok: "/images/koh-rok-koh-ha-snorkel-tour-private-catamaran.webp",
  // Older scene photos without our boat in focus (Higgsfield CDN via /bilder/).
  roi: seoImage("koh-roi-lagoon-private-boat.webp"),
  kudu: seoImage("koh-kudu-private-boat-tour.webp"),
  reef: seoImage("snorkeling-turtle-private-boat-krabi.webp"),
  plankton: seoImage("bioluminescent-plankton-private-boat-krabi.webp"),
  fishReef: seoImage("reef-fishing-private-boat-krabi.webp"),
  deepSea: seoImage("private-fishing-boat-krabi.webp"),
  squid: seoImage("night-fishing-private-speedboat-krabi.webp"),
  bbq: seoImage("ao-nang-boat-tour-catch-and-cook-strand-bbq-krabi.webp"),
  railay: seoImage("railay-beach-private-boat-krabi.webp"),
  snorkelCouple: "",
  droneAerial: "",
  dinner: "",
  family: "",
  // Generic aliases used across guide articles and gallery.
  sandbar: "",
  lagoon: "",
  beach: "",
  island: "",
  aerial: "",
  sunset: "",
  snorkel: "",
  snorkel2: "",
  cliffs: "",
  bay: "",
};
IMG.snorkelCouple = IMG.kohRok;
IMG.droneAerial = IMG.boatCliff;
IMG.dinner = IMG.sunsetCat;
IMG.family = IMG.boatFamily;
IMG.sandbar = IMG.tup;
IMG.lagoon = IMG.hong;
IMG.beach = IMG.poda;
IMG.island = IMG.jamesBond;
IMG.aerial = IMG.droneAerial;
IMG.sunset = IMG.sunsetCat;
IMG.snorkel = IMG.reef;
IMG.snorkel2 = IMG.snorkelCouple;
IMG.cliffs = IMG.roi;
IMG.bay = IMG.maya;

/**
 * Central alt texts, keyed by image URL: describe what the picture shows (place + activity), never the product name.
 * Used everywhere an image renders (tours, gallery, booking picker, drone section, story, guide). zh/ko/ja come from
 * ./i18n (keyed by the German text). Alts of the AI scenes follow the generation prompts (CDN blocked in the build
 * sandbox) – re-check them against the pictures when the files move to /public/images.
 * Unknown URLs get an empty alt (decorative) instead of a guessed description.
 */
export const IMAGE_ALT: Record<string, L> = {
  [IMG.ebbeFlut]: {
    de: "Dieselbe Bucht bei Krabi bei Ebbe (links) und bei Flut (rechts) vor Kalksteinfelsen – Vergleich der Gezeiten",
    en: "The same bay near Krabi at low tide (left) and high tide (right) in front of limestone cliffs – tide comparison",
  },
  [IMG.krabiTown]: {
    de: "Uferpromenade in Krabi Town bei Sonnenuntergang mit Booten am Steg und Kalksteinfelsen am Fluss",
    en: "Krabi Town riverfront promenade at sunset with boats at the pier and limestone hills across the river",
  },
  [IMG.karstAerial]: {
    de: "Luftaufnahme von Kalksteininseln und türkisem Flachwasser vor Krabi mit einem Speedboot in der Andamanensee",
    en: "Aerial view of limestone islands and turquoise shallows off Krabi with a speedboat in the Andaman Sea",
  },
  [IMG.railayBeach]: {
    de: "Strand bei Railay und Phra Nang mit hohen Kalksteinfelsen, weißem Sand und türkisem Wasser",
    en: "Beach at Railay and Phra Nang with tall limestone cliffs, white sand and turquoise water",
  },
  [IMG.longtailExhaust]: {
    de: "Zwei Longtail-Boote mit Motor am Heck beschleunigen auf einem Kanal, dahinter eine dunkle Rauchfahne und Gischt",
    en: "Two longtail boats with the engine at the stern accelerating on a canal, with a dark plume of smoke and spray behind them",
  },
  [IMG.karstAerialBoats]: {
    de: "Luftaufnahme von Karstinseln, Sandstränden und Booten auf türkisem Wasser in der Andamanensee bei Krabi",
    en: "Aerial view of karst islands, sandy beaches and boats on turquoise water in the Andaman Sea near Krabi",
  },
  [IMG.turquoiseBay]: {
    de: "Luftaufnahme einer türkisen Bucht mit weißem Strand zwischen Kalksteinfelsen bei Krabi",
    en: "Aerial view of a turquoise bay with a white beach between limestone cliffs near Krabi",
  },
  [IMG.tupChicken]: {
    de: "Tup-Sandbank mit Chicken Island im Hintergrund: weißer Sandstreifen durch türkises Wasser bei Krabi",
    en: "Tup sandbar with Chicken Island in the background: white sand strip through turquoise water near Krabi",
  },
  [IMG.beachBoats]: {
    de: "Weißer Sandstrand mit Booten vor Kalksteinfelsen und türkisem Wasser bei Krabi",
    en: "White sand beach with boats in front of limestone cliffs and turquoise water near Krabi",
  },
  [IMG.emeraldLagoon]: {
    de: "Smaragdgrüne Lagune zwischen Kalksteinwänden mit zwei Booten bei Krabi",
    en: "Emerald lagoon between limestone walls with two boats near Krabi",
  },
  "/bilder/book-krabi-boat-phang-nga-bucht-karstfelsen-morgennebel-speedboat.webp": {
    de: "Speedboot vor Karstfelsen der Phang-Nga-Bucht im Morgennebel",
    en: "Speedboat in front of limestone karst cliffs in Phang Nga Bay in morning mist",
  },
  [IMG.hongAerial]: {
    de: "Luftaufnahme von Koh Hong bei Krabi: türkises Wasser, weißer Sandstrand und Kalksteinfelsen",
    en: "Koh Hong island private tour from Ao Nang & Krabi Town: aerial view of the beach, lagoon and limestone cliffs",
  },
  [IMG.boat]: {
    de: "Weißer Power-Katamaran mit Sonnendach und zwei Außenbordmotoren vor Kalksteininseln bei Krabi",
    en: "White power catamaran with sun roof and twin outboard engines in front of limestone islands near Krabi",
  },
  [IMG.boatCliff]: {
    de: "Privater Katamaran in türkisem Wasser vor einer orangefarbenen Kalksteinwand mit Dschungel bei Krabi",
    en: "Private catamaran in turquoise water in front of an orange limestone cliff with jungle near Krabi",
  },
  [IMG.boatFamily]: {
    de: "Familie mit zwei Kindern auf dem privaten Katamaran vor Kalksteinfelsen in Krabi",
    en: "Family with two children on the private catamaran in front of limestone cliffs in Krabi",
  },
  [IMG.boatCouple]: {
    de: "Paar sitzt auf dem Bug des privaten Katamarans vor einer Kalksteinwand mit Dschungel bei Krabi",
    en: "Couple sitting on the bow of the private catamaran in front of a jungle-covered limestone cliff near Krabi",
  },
  [IMG.boatLounge]: {
    de: "Sitzbänke und Tisch mit Obstkorb im Heck des Katamarans, dahinter Lagune und Kalksteinfelsen",
    en: "Bench seats and a table with a fruit basket in the catamaran's rear lounge, lagoon and limestone cliffs behind",
  },
  [IMG.poda]: {
    de: "Privater Katamaran ankert vor dem weißen Strand von Koh Poda, Gäste schwimmen im türkisen Wasser",
    en: "Private catamaran anchored off Koh Poda's white beach, guests swimming in turquoise water",
  },
  [IMG.tup]: {
    de: "Tup-Sandbank bei Ebbe von oben, daneben der private Katamaran, Gäste laufen über den Sandweg",
    en: "Tup sandbar at low tide from above, the private catamaran alongside, guests walking the sand path",
  },
  [IMG.sunsetCat]: {
    de: "Privater Katamaran bei Sonnenuntergang in der Phra-Nang-Bucht vor Kalksteinfelsen, Krabi",
    en: "Private catamaran at sunset in Phra Nang Bay in front of limestone cliffs, Krabi",
  },
  [IMG.hong]: {
    de: "Privater Katamaran in der smaragdgrünen Lagune von Koh Hong, umgeben von Kalksteinwänden",
    en: "Private catamaran in Koh Hong's emerald lagoon, surrounded by limestone walls",
  },
  [IMG.maya]: {
    de: "Privater Katamaran mit Gästen vor den Kalksteinfelsen bei Maya Bay, Phi Phi Leh",
    en: "Private catamaran with guests in front of the limestone cliffs near Maya Bay, Phi Phi Leh",
  },
  [IMG.pileh]: {
    de: "Gäste springen vom privaten Katamaran in das türkise Wasser der Pileh-Lagune auf Phi Phi",
    en: "Guests jumping from the private catamaran into the turquoise water of Pileh Lagoon, Phi Phi",
  },
  [IMG.bamboo]: {
    de: "Privater Katamaran vor dem weißen Strand von Bamboo Island, Gäste schnorcheln neben dem Boot",
    en: "Private catamaran off Bamboo Island's white beach, guests snorkelling next to the boat",
  },
  [IMG.jamesBond]: {
    de: "Privater Katamaran in der Phang-Nga-Bucht vor James Bond Island mit der Felsnadel Koh Tapu",
    en: "Private catamaran in Phang Nga Bay in front of James Bond Island and the Koh Tapu rock needle",
  },
  [IMG.kohRok]: {
    de: "Gäste schnorcheln über dem Riff neben dem privaten Katamaran bei Koh Rok",
    en: "Guests snorkelling over the reef next to the private catamaran at Koh Rok",
  },
  [IMG.roi]: {
    de: "Versteckte Lagune von Koh Roi in der Phang-Nga-Bucht, umschlossen von Kalksteinfelsen",
    en: "Koh Roi lagoon private boat tour from Ao Nang & Krabi Town: a hidden lagoon enclosed by limestone cliffs in Phang Nga Bay",
  },
  [IMG.kudu]: {
    de: "Zum Himmel offene Höhle auf Koh Kudu in der Phang-Nga-Bucht mit grünem Wasser",
    en: "Koh Kudu private boat tour in Phang Nga Bay: an open-roof cave with green water, reached from Ao Nang & Krabi Town",
  },
  [IMG.reef]: {
    de: "Schnorcheln über einem Korallenriff bei Krabi: Meeresschildkröte zwischen bunten Rifffischen",
    en: "Snorkeling with a sea turtle on a private boat tour in Krabi, over a coral reef near Ao Nang",
  },
  [IMG.plankton]: {
    de: "Leuchtendes Plankton bei Nacht: blaue Biolumineszenz im Wasser neben dem privaten Speedboat in Krabi",
    en: "Bioluminescent plankton snorkeling at night from a private boat in Krabi, glowing blue beside the hull",
  },
  [IMG.fishReef]: {
    de: "Frisch gefangener Zackenbarsch beim Riffangeln vom privaten Boot bei Krabi",
    en: "Reef fishing from a private boat in Krabi: a freshly caught grouper on the stern",
  },
  [IMG.deepSea]: {
    de: "Hochseeangeln vor Krabi: Trolling-Ruten am Heck des Speedboats auf der Andamanensee",
    en: "Private fishing boat in Krabi: trolling rods at the stern of a speedboat on the Andaman Sea",
  },
  [IMG.squid]: {
    de: "Nachtangeln auf Tintenfisch mit Lampen am Boot vor Krabi",
    en: "Night fishing on a private speedboat in Krabi: squid fishing under lamps off Ao Nang",
  },
  [IMG.bbq]: {
    de: "Catch & Cook: fangfrischer Fisch auf dem Grill beim Strand-BBQ im Sonnenuntergang bei Krabi",
    en: "Catch & cook: freshly caught fish on the grill at a sunset beach BBQ near Krabi",
  },
  [IMG.railay]: {
    de: "Railay Beach bei Krabi in der goldenen Stunde, gerahmt von Kalksteinfelsen",
    en: "Railay Beach private boat tour from Ao Nang & Krabi Town: golden-hour sand and limestone cliffs in Krabi",
  },
  [LONGTAIL_CROWD_IMG.src]: LONGTAIL_CROWD_IMG.alt,
};

/**
 * Aerial photos for the hero "aerial shots" button and the drone section (photos only – the former Pexels stock
 * clips were removed because they were presented as our own footage). Add own drone clips here once they exist.
 */
/** Owner photos of the catamaran (boat section + lightbox). */
export const BOAT_PHOTOS: { src: string; title: L }[] = [
  { src: IMG.boat, title: { de: "Unser Power-Katamaran", en: "Our power catamaran" } },
  { src: IMG.boatFamily, title: { de: "Platz für die ganze Familie", en: "Room for the whole family" } },
  { src: IMG.boatLounge, title: { de: "Lounge mit Tisch im Heck", en: "Rear lounge with table" } },
  { src: IMG.boatCouple, title: { de: "Bugdeck vor den Felsen", en: "Bow deck by the cliffs" } },
  { src: IMG.boatCliff, title: { de: "Ankern vor der Kalksteinwand", en: "Anchored by the limestone cliff" } },
];

export const AERIAL_SHOTS: { src: string; title: L }[] = [
  { src: IMG.hongAerial, title: { de: "Koh Hong von oben", en: "Koh Hong from above" } },
  { src: IMG.poda, title: { de: "Koh Poda von oben", en: "Koh Poda from above" } },
  { src: IMG.tup, title: { de: "Tup-Sandbank bei Ebbe", en: "Tup sandbar at low tide" } },
];

const NO_ALT: L = { de: "", en: "" };
/** Alt text for an image URL (see IMAGE_ALT). */
export const altFor = (src: string): L => IMAGE_ALT[src] ?? NO_ALT;

export const UI = {
  navTours: { de: "Touren", en: "Tours" },
  navBoat: { de: "Das Boot", en: "The boat" },
  navGallery: { de: "Galerie", en: "Gallery" },
  navGuide: { de: "Guide", en: "Guide" },
  navFaq: { de: "FAQ", en: "FAQ" },
  ctaInquire: { de: "Jetzt Wunschtermin anfragen", en: "Request your preferred date" },
  ctaTour: { de: "Tour anfragen", en: "Request tour" },
  ctaWhatsapp: { de: "WhatsApp Direkt", en: "WhatsApp Direct" },
  heroBadge: {
    de: "Privater Katamaran • Bis 12 Gäste • Preis pro Boot",
    en: "Private catamaran • Up to 12 guests • Price per boat",
  },
  heroTitleA: { de: "Krabi Secret Islands –", en: "Krabi Secret Islands –" },
  heroTitleB: { de: "Ihr privater Katamaran ab Ao Nang & Krabi\u00A0Town", en: "your private catamaran from Ao Nang & Krabi\u00A0Town" },
  heroSub: {
    de: "4 Islands, Hong Island, Phi Phi, James Bond Island und Koh Rok – mit dem eigenen Power-Katamaran statt im vollen Gruppenboot. Ruhig im Wasser, viel Platz und Schatten, Ihr Tempo.",
    en: "4 Islands, Hong Island, Phi Phi, James Bond Island and Koh Rok – on your own power catamaran instead of a packed group boat. Steady in the water, plenty of space and shade, your pace.",
  },
  heroPrimary: { de: "Jetzt Verfügbarkeit prüfen", en: "Check availability" },
  heroSecondary: { de: "Luftaufnahmen ansehen", en: "View aerial shots" },
  pills: [
    { de: "Bis 12 Gäste", en: "Up to 12 guests" },
    { de: "Ganztags 09:00–17:00", en: "Full day 09:00–17:00" },
    { de: "Sunset-Verlängerung bis 19:00", en: "Sunset extension until 19:00" },
    { de: "Inkl. Getränke & Obst", en: "Drinks & fruit incl." },
    { de: "Schnorchelausrüstung inklusive", en: "Snorkel gear included" },
  ],
  stats: [
    { v: "100 %", l: { de: "Privat – nur Ihre Gruppe", en: "Private – just your group" } },
    { v: "2", l: { de: "Rümpfe – ruhig im Wasser", en: "Hulls – steady in the water" } },
    { v: "12", l: { de: "Gäste max.", en: "Guests max." } },
  ],
  compareEyebrow: { de: "Der Unterschied", en: "The difference" },
  compareTitle: { de: "Warum Krabi Secret Islands vs. Andere", en: "Why Krabi Secret Islands vs. the rest" },
  compareSub: {
    de: "Derselbe Ozean – ein völlig anderes Erlebnis. Tippen Sie auf eine Bootsart zum Vergleichen.",
    en: "Same ocean – a completely different experience. Tap a boat type to compare.",
  },
  toursEyebrow: { de: "Exklusive Touren", en: "Exclusive tours" },
  toursTitle: { de: "Ihre private Route. Ihr Tempo.", en: "Your private route. Your pace." },
  toursSub: {
    de: "Ganztags 09:00–17:00 oder Sunset 17:00–20:00. Endpreis pro Boot für bis zu 12 Gäste, nicht pro Person.",
    en: "Full day 09:00–17:00 or sunset 17:00–20:00. Final price per boat for up to 12 guests, not per person.",
  },
  perBoat: { de: "pro Boot", en: "per boat" },
  from: { de: "ab", en: "from" },
  details: { de: "Details & Anfragen", en: "Details & inquire" },
  stops: { de: "Stopps", en: "Stops" },
  included: { de: "Inklusive", en: "Included" },
  duration: { de: "Dauer", en: "Duration" },
  boatEyebrow: { de: "Ihr Boot", en: "Your boat" },
  boatTitle: { de: "Der private Power-Katamaran", en: "The private power catamaran" },
  boatText: {
    de: "Zwei Rümpfe, zwei Motoren, viel Platz: Unser weißer Katamaran liegt ruhiger im Wasser als ein klassisches Speedboot, hat ein großes Sonnendach, gepolsterte Sitzbänke und ein offenes Bugdeck. Für bis zu 12 Gäste – und immer nur für Ihre Gruppe.",
    en: "Two hulls, two engines, plenty of space: our white catamaran sits steadier in the water than a classic speedboat, with a large sun roof, cushioned bench seats and an open bow deck. For up to 12 guests – and always just your group.",
  },
  galleryEyebrow: { de: "Galerie", en: "Gallery" },
  galleryTitle: { de: "Sehen, was andere nie sehen", en: "See what others never see" },
  guideEyebrow: { de: "Insider Blog & Reiseführer", en: "Insider blog & travel guide" },
  guideTitle: { de: "Krabi Secret Islands Guide", en: "Krabi Secret Islands Guide" },
  guideSub: {
    de: "Insider-Wissen für Ihren perfekten Tag auf dem Meer.",
    en: "Insider knowledge for your perfect day at sea.",
  },
  searchPlaceholder: { de: "Guide durchsuchen …", en: "Search the guide …" },
  readMore: { de: "Weiterlesen", en: "Read more" },
  minRead: { de: "Min. Lesezeit", en: "min read" },
  noResults: { de: "Keine Artikel gefunden.", en: "No articles found." },
  articleCta: { de: "Inseltour nach diesem Guide anfragen", en: "Request an island tour based on this guide" },
  reviewsEyebrow: { de: "Gästestimmen", en: "Guest reviews" },
  reviewsTitle: { de: "Privat. Leise. Unvergesslich.", en: "Private. Quiet. Unforgettable." },
  faqEyebrow: { de: "FAQ", en: "FAQ" },
  faqTitle: { de: "Häufige Fragen", en: "Frequently asked questions" },
  finalTitle: { de: "Ihr Inselparadies wartet – nur für Sie.", en: "Your island paradise awaits – just for you." },
  finalSub: {
    de: "Antwort meist innerhalb von 30 Minuten. Unverbindlich & kostenlos anfragen.",
    en: "Usually answered within 30 minutes. Free, no-obligation request.",
  },
  footerTagline: {
    de: "Privater Katamaran-Charter für bis zu 12 Gäste. Abseits der Massen.",
    en: "Private catamaran charter for up to 12 guests. Away from the crowds.",
  },
  imprint: { de: "Impressum", en: "Imprint" },
  privacy: { de: "Datenschutz", en: "Privacy policy" },
  hoursLine: { de: "Anfragen jederzeit · Antwort meist in 30 Minuten", en: "Requests any time · reply usually within 30 minutes" },
  // TODO(owner): add the real TAT licence number, e.g. "TAT-Lizenz Nr. …".
  tat: { de: "TAT-lizenzierter Veranstalter", en: "TAT-licensed operator" },
  marine: { de: "Marine Department geprüft", en: "Marine Department certified" },
  contact: { de: "Kontakt", en: "Contact" },
  legalNote: {
    de: "Lizenzierter Tourveranstalter, registriert bei der Tourism Authority of Thailand. Alle Boote mit Rettungswesten, Erste-Hilfe-Ausrüstung und Marine-Funk.",
    en: "Licensed tour operator registered with the Tourism Authority of Thailand. All boats carry life jackets, first-aid kits and marine radio.",
  },
  close: { de: "Schließen", en: "Close" },
} satisfies Record<string, unknown>;

export type ComparisonId = "ksi" | "group" | "longtail";
export const COMPARISON: {
  id: ComparisonId;
  name: L;
  short: L;
  tag: L;
  good: boolean;
  points: L[];
}[] = [
  {
    id: "ksi",
    name: { de: "Krabi Secret Islands", en: "Krabi Secret Islands" },
    short: { de: "Secret Islands", en: "Secret Islands" },
    tag: { de: "Privat-Charter", en: "Private charter" },
    good: true,
    points: [
      { de: "Bis 12 Gäste – nur Ihre Gruppe", en: "Up to 12 guests – only your group" },
      { de: "Katamaran: zwei Rümpfe, liegt ruhig im Wasser", en: "Catamaran: two hulls, steady in the water" },
      { de: "Großes Sonnendach und gepolsterte Sitzbänke", en: "Large sun roof and cushioned bench seats" },
      { de: "Bugdeck zum Sonnen und Fotografieren", en: "Bow deck for sunbathing and photos" },
      { de: "Endpreis pro Boot – keine versteckten Kosten", en: "Final price per boat – no hidden costs" },
      { de: "Viel Zeit zum Schnorcheln, Schwimmen & Entspannen", en: "Plenty of time to snorkel, swim & relax" },
    ],
  },
  {
    id: "group",
    name: { de: "Gruppen-Speedboote", en: "Group speedboats" },
    short: { de: "Gruppen-Speedboote", en: "Group speedboats" },
    tag: { de: "Massentour", en: "Mass tour" },
    good: false,
    points: [
      { de: "30–40 fremde Personen an Bord", en: "30–40 strangers on board" },
      { de: "Starrer Zeitplan, keine Pausen nach Wunsch", en: "Rigid schedule, no stops on request" },
      { de: "Überfüllte Buchten zur Hauptzeit", en: "Crowded bays at peak time" },
      { de: "Enge Sitzbänke, kaum Schatten", en: "Cramped benches, little shade" },
      { de: "Kaum Zeit zum Schnorcheln & Baden", en: "Hardly any time to snorkel & swim" },
    ],
  },
  {
    id: "longtail",
    name: { de: "Klassische Longtail-Boote", en: "Classic longtail boats" },
    short: { de: "Longtail-Boote", en: "Longtail boats" },
    tag: { de: "Traditionell", en: "Traditional" },
    good: false,
    points: [
      { de: "Lauter, offener Dieselmotor", en: "Loud, open diesel engine" },
      { de: "Spritzendes Wasser – alles wird nass", en: "Spraying water – everything gets wet" },
      { de: "Unbequeme Holzsitze", en: "Uncomfortable wooden seats" },
      { de: "Langsam – weniger Zeit an den Spots", en: "Slow – less time at the spots" },
    ],
  },
];

export type TourCategory = "single" | "combo" | "sunset" | "fishing";
export const TOUR_FILTERS: { id: "all" | TourCategory; label: L }[] = [
  { id: "all", label: { de: "Alle", en: "All" } },
  { id: "single", label: { de: "Tagestouren", en: "Day trips" } },
  { id: "combo", label: { de: "Kombi-Touren", en: "Combo trips" } },
  { id: "sunset", label: { de: "Sunset", en: "Sunset" } },
  { id: "fishing", label: { de: "Angeln", en: "Fishing" } },
];

/** Departure slots used by tours and the booking calendar. Full-day trips 09:00–17:00, sunset trip 17:00–20:00. */
export type SlotId = "morning" | "sunset" | "fish" | "offshore";
export const SLOTS: { id: SlotId; time: string; label: L }[] = [
  { id: "morning", time: "09:00", label: { de: "Ganztags", en: "Full day" } },
  { id: "sunset", time: "17:00", label: { de: "Sunset", en: "Sunset" } },
  { id: "fish", time: "08:00", label: { de: "Angeln", en: "Fishing" } },
  { id: "offshore", time: "06:00", label: { de: "Offshore-Angeln", en: "Offshore fishing" } },
];

/** Maximum guests on the catamaran (private charter, price per boat). Fishing tours: Tour.maxGuests (8 gear sets). */
export const MAX_GUESTS = 12;

/** Guest limit of a tour: 12 on the catamaran day trips, 8 on the fishing trips (8 gear sets). */
export const tourMaxGuests = (tour?: { maxGuests?: number } | null): number => tour?.maxGuests ?? MAX_GUESTS;

/** Fishing tours with snorkelling offer a choice at booking. */
export type FishMode = "fish-snorkel" | "fish-only";
export const FISH_MODES: { id: FishMode; label: L }[] = [
  { id: "fish-snorkel", label: { de: "Angeln + Schnorcheln", en: "Fishing + snorkelling" } },
  { id: "fish-only", label: { de: "Nur Angeln", en: "Fishing only" } },
];
/** Shown on fishing tour pages, in the booking summary and in the booking message area. */
export const FISHING_GEAR_NOTE: L = {
  de: "Bei Beschädigung der Ausrüstung werden berechnet: Rolle 3.000 THB, Rute 2.000 THB.",
  en: "If fishing gear is damaged, we charge: reel THB 3,000, rod THB 2,000.",
};

/**
 * Fixed net price table (THB per boat). The customer price on the website is net × 1.15 (owner decision 2026-12-29,
 * net prices may live in the source). Net/gross/commission are never shown to guests – only the compact "N: … B: …"
 * line at the end of the WhatsApp message and the operator view /anfragen use them.
 */
export const PRICE_FACTOR = 1.15;
export function grossFromNet(net: number): number {
  return Math.round(net * PRICE_FACTOR);
}

/**
 * Optional sunset extension of a full-day trip: back at 19:00 instead of 17:00 (+4,600 THB gross, 4,000 net).
 * Offered on the full-day tours and on the fishing tours of the 4-Islands and Phi-Phi zone.
 */
export const SUNSET_EXTENSION = {
  net: 4000,
  price: grossFromNet(4000),
  label: { de: "Sunset-Verlängerung bis 19:00", en: "Sunset extension until 19:00" } as L,
  desc: {
    de: "Statt um 17:00 sind Sie erst um 19:00 zurück – Sonnenuntergang auf dem Meer inklusive.",
    en: "Back at 7 pm instead of 5 pm – sunset on the sea included.",
  } as L,
};

export type Tour = {
  id: string;
  /** Fixed partner net price per boat (THB); `price` = grossFromNet(net). Never shown to guests. */
  net: number;
  /** Guest limit when below MAX_GUESTS (fishing tours: 8 gear sets). */
  maxGuests?: number;
  /** Fishing tours: depth zone and the booking choice (one mode = fixed). */
  fishing?: { depth: L; modes: FishMode[] };
  title: L;
  short: L;
  categories: TourCategory[];
  image: string;
  /** Final price per boat (THB) for up to MAX_GUESTS guests. */
  price: number;
  hours: number;
  duration: L;
  slots: SlotId[];
  /** Full-day trip that can be extended to 19:00 (SUNSET_EXTENSION). */
  sunsetExtension: boolean;
  badge?: L;
  stops: string[];
  description: L;
  includes: L[];
};

const INC_BOAT: L = { de: "Privater Power-Katamaran mit Kapitän – nur Ihre Gruppe", en: "Private power catamaran with captain – your group only" };
const INC_DRINKS: L = { de: "Trinkwasser, Softdrinks & frisches Obst", en: "Drinking water, soft drinks & fresh fruit" };
const INC_SNORKEL: L = { de: "Schnorchelausrüstung & Schwimmwesten", en: "Snorkel gear & life jackets" };
const INC_FISHING: L = { de: "Angelausrüstung für bis zu 8 Gäste (8 Sets)", en: "Fishing gear for up to 8 guests (8 sets)" };
const INC_SNORKEL_OPT: L = { de: "Schnorchelausrüstung & Schwimmwesten (bei Angeln + Schnorcheln)", en: "Snorkel gear & life jackets (with fishing + snorkelling)" };
const INC_LIFEJACKETS: L = { de: "Schwimmwesten", en: "Life jackets" };
const INC_RELAX: L = { de: "Zeit zum Schnorcheln, Schwimmen & Entspannen", en: "Time to snorkel, swim & relax" };
const FISH_DAY: L = { de: "Ganztags · 08:00–17:00", en: "Full day · 08:00–17:00" };
const FISH_OFFSHORE: L = { de: "Offshore · 06:00–18:00", en: "Offshore · 06:00–18:00" };
const FULL_DAY: L = { de: "Ganztags · 09:00–17:00", en: "Full day · 09:00–17:00" };

export const TOURS: Tour[] = [
  {
    id: "4-islands",
    title: { de: "4 Islands Tour mit dem privaten Katamaran", en: "4 Islands Tour by Private Catamaran" },
    short: {
      de: "Koh Poda, Chicken Island, Tup-Sandbank und Phra Nang – der Krabi-Klassiker ohne Gruppenboot.",
      en: "Koh Poda, Chicken Island, Tup sandbar and Phra Nang – Krabi's classic without a group boat.",
    },
    categories: ["single"],
    image: IMG.poda,
    net: 16000,
    price: grossFromNet(16000),
    hours: 8,
    duration: FULL_DAY,
    slots: ["morning"],
    sunsetExtension: true,
    badge: { de: "Bestseller", en: "Bestseller" },
    stops: ["Koh Poda", "Chicken Island", "Tup Sandbank", "Phra Nang Cave"],
    description: {
      de: "Die berühmtesten Inseln vor Ao Nang, aber in Ihrem Tempo: Baden am weißen Strand von Koh Poda, Schnorcheln am Riff von Chicken Island, bei Ebbe zu Fuß über die Tup-Sandbank und zum Abschluss die Höhle und der Strand von Phra Nang. Kurze Wege, viel Zeit im Wasser.",
      en: "The most famous islands off Ao Nang, at your own pace: swim at Koh Poda's white beach, snorkel the reef at Chicken Island, walk the Tup sandbar at low tide and finish at Phra Nang's cave and beach. Short hops, lots of time in the water.",
    },
    includes: [INC_BOAT, INC_RELAX, INC_DRINKS, INC_SNORKEL],
  },
  {
    id: "4-islands-sunset",
    title: { de: "4 Islands Sunset Tour", en: "4 Islands Sunset Tour" },
    short: {
      de: "Drei Stunden am späten Nachmittag – Baden, dann Sonnenuntergang vor den Kalksteinfelsen.",
      en: "Three late-afternoon hours – a swim, then sunset in front of the limestone cliffs.",
    },
    categories: ["sunset"],
    image: IMG.sunsetCat,
    net: 7000,
    price: grossFromNet(7000),
    hours: 3,
    duration: { de: "3 Std. · 17:00–20:00", en: "3 hrs · 17:00–20:00" },
    slots: ["sunset"],
    sunsetExtension: false,
    badge: { de: "Kurz & günstig", en: "Short & great value" },
    stops: ["Koh Poda", "Chicken Island", "Phra Nang Bay"],
    description: {
      de: "Wenn die Gruppenboote zurück sind, fahren wir los: ein Badestopp bei Koh Poda, vorbei an Chicken Island und den Sonnenuntergang erleben Sie vor den Felsen von Phra Nang. Ideal für den Anreisetag oder als romantischer Abend zu zweit.",
      en: "We set off when the group boats are back: a swim stop at Koh Poda, past Chicken Island and the sunset in front of Phra Nang's cliffs. Ideal on arrival day or as a romantic evening for two.",
    },
    includes: [INC_BOAT, INC_DRINKS, INC_SNORKEL],
  },
  {
    id: "hong-island",
    title: { de: "Hong Island Tour mit dem privaten Katamaran", en: "Hong Island Tour by Private Catamaran" },
    short: {
      de: "Die smaragdgrüne Lagune von Koh Hong und die stillen Buchten ringsum.",
      en: "Koh Hong's emerald lagoon and the quiet bays around it.",
    },
    categories: ["single"],
    image: IMG.hong,
    net: 19000,
    price: grossFromNet(19000),
    hours: 8,
    duration: FULL_DAY,
    slots: ["morning"],
    sunsetExtension: true,
    stops: ["Koh Hong Lagoon", "Hong Beach", "Koh Lao Lading", "Koh Pakbia"],
    description: {
      de: "Mit dem Katamaran in die Hong-Lagune, umringt von senkrechten Felswänden. Danach Schnorcheln am Hong Beach, die winzige Bucht von Koh Lao Lading und die Doppelstrände von Koh Pakbia – mit Pausen, so lange Sie möchten.",
      en: "By catamaran into Hong Lagoon, ringed by sheer rock walls. Then snorkelling at Hong Beach, the tiny cove of Koh Lao Lading and the twin beaches of Koh Pakbia – with breaks as long as you like.",
    },
    includes: [INC_BOAT, INC_RELAX, INC_DRINKS, INC_SNORKEL],
  },
  {
    id: "phi-phi",
    title: { de: "Phi Phi Island Tour mit dem privaten Katamaran", en: "Phi Phi Island Tour by Private Catamaran" },
    short: {
      de: "Maya Bay, Pileh-Lagune und Bamboo Island – ab Ao Nang & Krabi Town, privat für bis zu 12 Gäste.",
      en: "Maya Bay, Pileh Lagoon and Bamboo Island – from Ao Nang & Krabi Town, private for up to 12 guests.",
    },
    categories: ["single"],
    image: IMG.maya,
    net: 21000,
    price: grossFromNet(21000),
    hours: 8,
    duration: FULL_DAY,
    slots: ["morning"],
    sunsetExtension: true,
    stops: ["Maya Bay", "Pileh Lagoon", "Viking Cave", "Bamboo Island"],
    description: {
      de: "Über die offene Andamanensee nach Phi Phi: Maya Bay, Schwimmen in der türkisen Pileh-Lagune, vorbei an der Viking Cave und Strandpause am weißen Sand von Bamboo Island. Der Katamaran liegt ruhig im Wasser – angenehm auch bei längerer Überfahrt.",
      en: "Across the open Andaman Sea to Phi Phi: Maya Bay, a swim in turquoise Pileh Lagoon, past Viking Cave and a beach break on Bamboo Island's white sand. The catamaran sits steady in the water – comfortable on the longer crossing too.",
    },
    includes: [INC_BOAT, INC_RELAX, INC_DRINKS, INC_SNORKEL],
  },
  {
    id: "4-islands-hong",
    title: { de: "Kombi: 4 Islands + Hong Island", en: "Combo: 4 Islands + Hong Island" },
    short: {
      de: "Die zwei beliebtesten Touren Krabis an einem Tag.",
      en: "Krabi's two most popular trips in one day.",
    },
    categories: ["combo"],
    image: IMG.tup,
    net: 22000,
    price: grossFromNet(22000),
    hours: 8,
    duration: FULL_DAY,
    slots: ["morning"],
    sunsetExtension: true,
    badge: { de: "Beliebte Kombi", en: "Popular combo" },
    stops: ["Koh Hong Lagoon", "Koh Pakbia", "Tup Sandbank", "Chicken Island", "Koh Poda", "Phra Nang Cave"],
    description: {
      de: "Vormittags die Hong-Lagune und Koh Pakbia, nachmittags die 4 Islands: Tup-Sandbank, Chicken Island, Koh Poda und Phra Nang. Möglich, weil ein privater Katamaran nicht auf andere Gäste wartet.",
      en: "Hong Lagoon and Koh Pakbia in the morning, the 4 Islands in the afternoon: Tup sandbar, Chicken Island, Koh Poda and Phra Nang. Possible because a private catamaran waits for no one else.",
    },
    includes: [INC_BOAT, INC_RELAX, INC_DRINKS, INC_SNORKEL],
  },
  {
    id: "4-islands-phi-phi",
    title: { de: "Kombi: 4 Islands + Phi Phi", en: "Combo: 4 Islands + Phi Phi" },
    short: {
      de: "Phi Phi am Vormittag, die Inseln vor Ao Nang auf dem Rückweg.",
      en: "Phi Phi in the morning, the islands off Ao Nang on the way back.",
    },
    categories: ["combo"],
    image: IMG.bamboo,
    net: 24000,
    price: grossFromNet(24000),
    hours: 8,
    duration: FULL_DAY,
    slots: ["morning"],
    sunsetExtension: true,
    stops: ["Maya Bay", "Pileh Lagoon", "Bamboo Island", "Chicken Island", "Koh Poda", "Phra Nang Cave"],
    description: {
      de: "Erst nach Phi Phi zu Maya Bay, Pileh-Lagune und Bamboo Island, auf dem Rückweg Badestopps an Chicken Island, Koh Poda und Phra Nang. Zwei Tagestouren an einem Tag, ohne Hotelwechsel und ohne Gruppenboot.",
      en: "First to Phi Phi for Maya Bay, Pileh Lagoon and Bamboo Island, then swim stops at Chicken Island, Koh Poda and Phra Nang on the way back. Two day trips in one, no group boat.",
    },
    includes: [INC_BOAT, INC_RELAX, INC_DRINKS, INC_SNORKEL],
  },
  {
    id: "phi-phi-hong",
    title: { de: "Kombi: Phi Phi + Hong Island", en: "Combo: Phi Phi + Hong Island" },
    short: {
      de: "Zwei Lagunen-Highlights: Pileh auf Phi Phi und die Hong-Lagune.",
      en: "Two lagoon highlights: Pileh on Phi Phi and Hong Lagoon.",
    },
    categories: ["combo"],
    image: IMG.pileh,
    net: 30000,
    price: grossFromNet(30000),
    hours: 8,
    duration: FULL_DAY,
    slots: ["morning"],
    sunsetExtension: true,
    stops: ["Maya Bay", "Pileh Lagoon", "Bamboo Island", "Koh Hong Lagoon", "Hong Beach"],
    description: {
      de: "Die große Inselrunde: Maya Bay, Pileh-Lagune und Bamboo Island im Süden, danach quer zur Hong-Lagune im Norden. Viel Strecke, die der Katamaran ruhig und zügig zurücklegt.",
      en: "The grand island loop: Maya Bay, Pileh Lagoon and Bamboo Island in the south, then across to Hong Lagoon in the north. A lot of distance, covered smoothly and quickly by the catamaran.",
    },
    includes: [INC_BOAT, INC_RELAX, INC_DRINKS, INC_SNORKEL],
  },
  {
    id: "james-bond-hong",
    title: { de: "Kombi: James Bond Island + Hong Island", en: "Combo: James Bond Island + Hong Island" },
    short: {
      de: "Die Felsnadel aus dem Bond-Film und die Hong-Lagune an einem Tag.",
      en: "The rock needle from the Bond film and Hong Lagoon in one day.",
    },
    categories: ["combo"],
    image: IMG.jamesBond,
    net: 30000,
    price: grossFromNet(30000),
    hours: 8,
    duration: FULL_DAY,
    slots: ["morning"],
    sunsetExtension: true,
    stops: ["James Bond Island (Khao Phing Kan)", "Phang Nga Bay", "Koh Hong Lagoon", "Hong Beach"],
    description: {
      de: "In die Phang-Nga-Bucht zu James Bond Island mit der berühmten Felsnadel Koh Tapu, durch die Kalksteinlandschaft der Bucht und danach zur Hong-Lagune zum Schwimmen und Schnorcheln.",
      en: "Into Phang Nga Bay to James Bond Island and its famous rock needle Koh Tapu, through the bay's limestone landscape and then to Hong Lagoon for a swim and snorkel.",
    },
    includes: [INC_BOAT, INC_RELAX, INC_DRINKS, INC_SNORKEL],
  },
  {
    id: "koh-rok-koh-ha",
    title: { de: "Koh Rok + Koh Ha Schnorcheltour", en: "Koh Rok + Koh Ha Snorkel Trip" },
    short: {
      de: "Die klarsten Riffe der Andamanensee – nur in der Saison (16. Nov bis 15. Mai).",
      en: "The clearest reefs of the Andaman Sea – in season only (16 Nov to 15 May).",
    },
    categories: ["single"],
    image: IMG.kohRok,
    net: 41000,
    price: grossFromNet(41000),
    hours: 8,
    duration: FULL_DAY,
    slots: ["morning"],
    sunsetExtension: true,
    badge: { de: "Premium", en: "Premium" },
    stops: ["Koh Ha", "Koh Rok Nai", "Koh Rok Nok"],
    description: {
      de: "Die weiteste Tour: zu den Kalksteintürmen von Koh Ha und den Zwillingsinseln Koh Rok im Mu Ko Lanta Nationalpark. Korallengärten, Schildkröten mit Glück und Wasser, so klar wie sonst kaum vor Krabi.",
      en: "Our longest trip: to the limestone towers of Koh Ha and the twin islands of Koh Rok in Mu Ko Lanta National Park. Coral gardens, turtles if you're lucky and water clearer than almost anywhere off Krabi.",
    },
    includes: [INC_BOAT, INC_RELAX, INC_DRINKS, INC_SNORKEL],
  },
  {
    id: "fishing-4-islands",
    net: 23000,
    price: grossFromNet(23000),
    title: { de: "Angeltour 4-Islands-Zone (15–25 m Tiefe)", en: "Fishing Trip – 4 Islands Zone (15–25 m)" },
    short: {
      de: "Privat Angeln vor Ao Nang in 15–25 m Tiefe – wahlweise mit Schnorcheln. Bis 8 Gäste.",
      en: "Private fishing off Ao Nang in 15–25 m of water – with or without snorkelling. Up to 8 guests.",
    },
    categories: ["fishing"],
    image: IMG.boatCliff,
    maxGuests: 8,
    fishing: { depth: { de: "15–25 m Tiefe", en: "15–25 m depth" }, modes: ["fish-snorkel", "fish-only"] },
    hours: 9,
    duration: FISH_DAY,
    slots: ["fish"],
    sunsetExtension: true,
    stops: ["4 Islands fishing zone (15–25 m)"],
    description: {
      de: "Ein ganzer Tag auf dem privaten Katamaran in der Angelzone der 4 Islands, in 15–25 m Wassertiefe. Sie wählen bei der Buchung: Angeln + Schnorcheln oder nur Angeln. Ausrüstung für alle 8 Gäste ist an Bord.",
      en: "A full day on the private catamaran in the 4 Islands fishing zone, in 15–25 m of water. You choose when booking: fishing + snorkelling, or fishing only. Gear for all 8 guests is on board.",
    },
    includes: [INC_BOAT, INC_FISHING, INC_DRINKS, INC_SNORKEL_OPT],
  },
  {
    id: "fishing-phi-phi",
    net: 28000,
    price: grossFromNet(28000),
    title: { de: "Angeltour Phi-Phi-Zone (25–45 m Tiefe)", en: "Fishing Trip – Phi Phi Zone (25–45 m)" },
    short: {
      de: "Privat Angeln in der Phi-Phi-Zone in 25–45 m Tiefe – wahlweise mit Schnorcheln. Bis 8 Gäste.",
      en: "Private fishing in the Phi Phi zone in 25–45 m of water – with or without snorkelling. Up to 8 guests.",
    },
    categories: ["fishing"],
    image: IMG.boat,
    maxGuests: 8,
    fishing: { depth: { de: "25–45 m Tiefe", en: "25–45 m depth" }, modes: ["fish-snorkel", "fish-only"] },
    hours: 9,
    duration: FISH_DAY,
    slots: ["fish"],
    sunsetExtension: true,
    stops: ["Phi Phi fishing zone (25–45 m)"],
    description: {
      de: "Ein ganzer Tag auf dem privaten Katamaran in der Angelzone bei Phi Phi, in 25–45 m Wassertiefe. Sie wählen bei der Buchung: Angeln + Schnorcheln oder nur Angeln. Ausrüstung für alle 8 Gäste ist an Bord.",
      en: "A full day on the private catamaran in the Phi Phi fishing zone, in 25–45 m of water. You choose when booking: fishing + snorkelling, or fishing only. Gear for all 8 guests is on board.",
    },
    includes: [INC_BOAT, INC_FISHING, INC_DRINKS, INC_SNORKEL_OPT],
  },
  {
    id: "fishing-offshore-60-85",
    net: 41000,
    price: grossFromNet(41000),
    title: { de: "Offshore-Angeln (60–85 m Tiefe)", en: "Offshore Fishing (60–85 m)" },
    short: {
      de: "Weit draußen auf der Andamanensee in 60–85 m Tiefe: 12 Stunden nur Angeln, bis 8 Gäste.",
      en: "Far out on the Andaman Sea in 60–85 m of water: 12 hours of fishing only, up to 8 guests.",
    },
    categories: ["fishing"],
    image: IMG.boatLounge,
    maxGuests: 8,
    fishing: { depth: { de: "60–85 m Tiefe", en: "60–85 m depth" }, modes: ["fish-only"] },
    hours: 12,
    duration: FISH_OFFSHORE,
    slots: ["offshore"],
    sunsetExtension: false,
    stops: ["Offshore fishing grounds (60–85 m)"],
    description: {
      de: "Die lange Angeltour für Fortgeschrittene: Abfahrt um 06:00 Uhr, zwölf Stunden auf dem offenen Meer in 60–85 m Wassertiefe. Nur Angeln, Ausrüstung für alle 8 Gäste ist an Bord.",
      en: "The long fishing day: leave at 6 am and spend twelve hours on the open sea in 60–85 m of water. Fishing only; gear for all 8 guests is on board.",
    },
    includes: [INC_BOAT, INC_FISHING, INC_DRINKS, INC_LIFEJACKETS],
  },
  {
    id: "fishing-offshore-100-180",
    net: 46000,
    price: grossFromNet(46000),
    title: { de: "Offshore-Angeln (100–180 m Tiefe)", en: "Offshore Fishing (100–180 m)" },
    short: {
      de: "Tiefsee-Angeln in 100–180 m Tiefe: 12 Stunden nur Angeln, bis 8 Gäste.",
      en: "Deep-water fishing in 100–180 m of water: 12 hours of fishing only, up to 8 guests.",
    },
    categories: ["fishing"],
    image: IMG.boat,
    maxGuests: 8,
    fishing: { depth: { de: "100–180 m Tiefe", en: "100–180 m depth" }, modes: ["fish-only"] },
    hours: 12,
    duration: FISH_OFFSHORE,
    slots: ["offshore"],
    sunsetExtension: false,
    stops: ["Deep offshore fishing grounds (100–180 m)"],
    description: {
      de: "Unsere weiteste Angeltour: Abfahrt um 06:00 Uhr, zwölf Stunden draußen in 100–180 m Wassertiefe. Nur Angeln, Ausrüstung für alle 8 Gäste ist an Bord.",
      en: "Our furthest fishing trip: leave at 6 am and spend twelve hours out in 100–180 m of water. Fishing only; gear for all 8 guests is on board.",
    },
    includes: [INC_BOAT, INC_FISHING, INC_DRINKS, INC_LIFEJACKETS],
  },
];

export type GalleryCat = "drone" | "secret" | "underwater";
export const GALLERY_TABS: { id: "all" | GalleryCat; label: L }[] = [
  { id: "all", label: { de: "Alle", en: "All" } },
  { id: "drone", label: { de: "Von oben", en: "From above" } },
  { id: "secret", label: { de: "Geheime Inseln", en: "Secret islands" } },
  { id: "underwater", label: { de: "Unterwasser/Schnorcheln", en: "Underwater/snorkeling" } },
];

export type GalleryItem = {
  id: string;
  cat: GalleryCat;
  src: string;
  /** Visible caption – must name what the picture shows (alt comes from IMAGE_ALT). */
  title: L;
  tall?: boolean;
};

export const GALLERY: GalleryItem[] = [
  { id: "g1", cat: "drone", src: IMG.tup, title: { de: "Tup-Sandbank bei Ebbe", en: "Tup sandbar at low tide" }, tall: true },
  { id: "g2", cat: "secret", src: IMG.hong, title: { de: "Mit dem Katamaran in die Hong-Lagune", en: "By catamaran into Hong Lagoon" } },
  { id: "g3", cat: "secret", src: IMG.jamesBond, title: { de: "James Bond Island", en: "James Bond Island" }, tall: true },
  { id: "g4", cat: "underwater", src: IMG.kohRok, title: { de: "Schnorcheln bei Koh Rok", en: "Snorkelling at Koh Rok" } },
  { id: "g5", cat: "drone", src: IMG.poda, title: { de: "Koh Poda – Traumstrand", en: "Koh Poda – dream beach" } },
  { id: "g6", cat: "secret", src: IMG.maya, title: { de: "Maya Bay auf Phi Phi", en: "Maya Bay on Phi Phi" }, tall: true },
  { id: "g7", cat: "underwater", src: IMG.pileh, title: { de: "Sprung in die Pileh-Lagune", en: "Jumping into Pileh Lagoon" } },
  { id: "g8", cat: "secret", src: IMG.sunsetCat, title: { de: "Sonnenuntergang vor Phra Nang", en: "Sunset at Phra Nang" } },
  { id: "g9", cat: "drone", src: IMG.boatLounge, title: { de: "Lounge im Heck des Katamarans", en: "Rear lounge of the catamaran" } },
  { id: "g10", cat: "secret", src: IMG.bamboo, title: { de: "Bamboo Island", en: "Bamboo Island" } },
];

export type Article = {
  id: string;
  title: L;
  excerpt: L;
  category: L;
  image: string;
  minutes: number;
  tourId: string;
  body: { de: string[]; en: string[] };
};

export const ARTICLES: Article[] = [
  {
    id: "best-time-4-islands",
    title: {
      de: "Die beste Uhrzeit für die 4-Islands-Tour: Wie Sie den Massen entkommen",
      en: "The best time for the 4-Islands tour: how to escape the crowds",
    },
    excerpt: {
      de: "Zwischen 10 und 14 Uhr landen über 60 Boote an Poda. Wir zeigen, wann die Inseln wirklich leer sind.",
      en: "Between 10 am and 2 pm over 60 boats land at Poda. Here's when the islands are truly empty.",
    },
    category: { de: "Planung", en: "Planning" },
    image: IMG.sunset,
    minutes: 4,
    tourId: "4islands-sunset",
    body: {
      de: [
        "Die 4-Islands-Tour ist die beliebteste Tour in Krabi – und genau das ist ihr Problem. Zwischen 10:00 und 14:00 Uhr legen an Koh Poda und der Tup-Sandbank teils über 60 Boote gleichzeitig an.",
        "Der Trick: antizyklisch fahren. Entweder sehr früh (Abfahrt 07:30) oder spät (ab 13:30). Die Gruppenboote folgen alle demselben Fahrplan, weil Hotel-Pick-ups und Mittagessen fest getaktet sind.",
        "Mit einem privaten Speedboat starten wir, wenn die anderen gehen. Gegen 16:00 Uhr ist Koh Poda fast leer, das Licht wird golden und die Sandbank zeigt sich bei Ebbe von ihrer schönsten Seite.",
        "Unser Tipp: Kombinieren Sie die späte Abfahrt mit dem Sonnenuntergang vor Phra Nang. Kein anderes Boot bleibt so lange – das ist der Moment, den Sie nie vergessen werden.",
      ],
      en: [
        "The 4-Islands tour is Krabi's most popular trip – and that's exactly its problem. Between 10 am and 2 pm, more than 60 boats can be moored at Koh Poda and Tup sandbar at the same time.",
        "The trick: go against the flow. Either very early (7:30 am) or late (from 1:30 pm). Group boats all follow the same schedule because hotel pick-ups and lunch are fixed.",
        "With a private speedboat we leave when the others go home. Around 4 pm Koh Poda is almost empty, the light turns golden and the sandbar shines at low tide.",
        "Our tip: combine the late departure with sunset at Phra Nang. No other boat stays that long – it's the moment you will never forget.",
      ],
    },
  },
  {
    id: "tide-guide",
    title: {
      de: "Gezeiten-Guide Krabi: Wann sind die schönsten Sandbänke sichtbar?",
      en: "Krabi tide guide: when are the most beautiful sandbars visible?",
    },
    excerpt: {
      de: "Die Tup-Sandbank erscheint nur bei Ebbe. So planen Sie Ihren Tag nach dem Mond.",
      en: "Tup sandbar only appears at low tide. How to plan your day by the moon.",
    },
    category: { de: "Natur", en: "Nature" },
    image: IMG.sandbar,
    minutes: 5,
    tourId: "4islands-sunset",
    body: {
      de: [
        "Krabi hat einen Tidenhub von bis zu 3 Metern. Das verändert die Landschaft komplett: Sandbänke tauchen auf, Lagunen werden zugänglich – oder eben nicht.",
        "Die berühmte Tup-Sandbank zwischen Koh Tup und Chicken Island ist nur bei Wasserständen unter ca. 1,0 m begehbar. Am besten sind die Tage rund um Neu- und Vollmond (Springtide).",
        "Für Koh Roi in der Phang-Nga-Bucht gilt das Gegenteil: Der Tunnel in die versteckte Lagune ist nur bei mittlerem Wasserstand passierbar – bei Flut zu hoch, bei Ebbe zu flach.",
        "Wir planen jede private Tour nach der Tidentabelle. Sagen Sie uns Ihr Wunschdatum – wir stellen die perfekte Reihenfolge der Inseln zusammen.",
      ],
      en: [
        "Krabi has a tidal range of up to 3 metres. That completely changes the landscape: sandbars emerge, lagoons become accessible – or not.",
        "The famous Tup sandbar between Koh Tup and Chicken Island is only walkable below roughly 1.0 m. The best days are around new and full moon (spring tides).",
        "For Koh Roi in Phang Nga Bay it's the opposite: the tunnel into the hidden lagoon is only passable at mid-tide – too high at flood, too shallow at ebb.",
        "We plan every private tour around the tide table. Tell us your preferred date – we'll arrange the perfect island order.",
      ],
    },
  },
  {
    id: "drone-thailand",
    title: {
      de: "Drohnen-Fotografie in Thailand: Was Sie beachten müssen & unsere VIP-Lösung",
      en: "Drone photography in Thailand: what to know & our VIP solution",
    },
    excerpt: {
      de: "Registrierung bei CAAT und NBTC, Versicherung, Nationalpark-Regeln – und wie Sie sich all das sparen.",
      en: "CAAT and NBTC registration, insurance, national park rules – and how to skip all of it.",
    },
    category: { de: "Drohne", en: "Drone" },
    image: IMG.aerial,
    minutes: 6,
    tourId: "phang-nga-uncharted",
    body: {
      de: [
        "Wer in Thailand eine Drohne fliegen will, muss sie bei der NBTC und der CAAT registrieren und eine Haftpflichtversicherung nachweisen. Die Bearbeitung dauert oft mehrere Wochen.",
        "In Nationalparks wie Hat Noppharat Thara – Mu Ko Phi Phi gelten zusätzliche Regeln. Ohne Genehmigung drohen hohe Strafen und die Beschlagnahmung der Drohne.",
        "Starts von einem fahrenden Boot sind technisch anspruchsvoll: Rückkehr-Funktionen orientieren sich am Startpunkt – der aber bewegt sich. Viele Drohnen landen so im Meer.",
        "Unsere VIP-Lösung: Ein lizenzierter Pilot fliegt mit allen Genehmigungen von unserem Boot aus. Sie genießen den Moment – und bekommen am Abend ein fertig geschnittenes 4K-Reel aufs Handy.",
      ],
      en: [
        "Flying a drone in Thailand requires registration with both NBTC and CAAT plus proof of liability insurance. Processing often takes several weeks.",
        "National parks such as Hat Noppharat Thara – Mu Ko Phi Phi have additional rules. Flying without a permit risks heavy fines and confiscation.",
        "Launching from a moving boat is technically tricky: return-to-home uses the take-off point – which keeps moving. Many drones end up in the sea.",
        "Our VIP solution: a licensed pilot flies from our boat with all permits. You enjoy the moment – and receive a finished 4K reel on your phone that evening.",
      ],
    },
  },
  {
    id: "koh-roi-kudu",
    title: {
      de: "Koh Roi & Koh Kudu: Die geheimsten Inseln der Phang-Nga-Bucht",
      en: "Koh Roi & Koh Kudu: the most secret islands of Phang Nga Bay",
    },
    excerpt: {
      de: "Versteckte Lagunen, Felstunnel und kein einziges Gruppenboot. Ein Insider-Porträt.",
      en: "Hidden lagoons, rock tunnels and not a single group boat. An insider portrait.",
    },
    category: { de: "Geheimtipps", en: "Hidden gems" },
    image: IMG.cliffs,
    minutes: 5,
    tourId: "phang-nga-uncharted",
    body: {
      de: [
        "Nördlich der bekannten James-Bond-Insel liegen Inseln, die in keinem Reisekatalog stehen. Koh Roi ist eine davon: außen eine steile Kalksteinwand, innen eine smaragdgrüne Lagune.",
        "Der Zugang erfolgt schwimmend durch einen niedrigen Felstunnel – nur bei passendem Wasserstand. Drinnen: Stille, Mangroven und manchmal Makaken.",
        "Koh Kudu besitzt ebenfalls ein „Hong“ – einen eingestürzten Höhlenraum, der zum Himmel offen ist. Am Nachmittag fällt das Licht senkrecht hinein.",
        "Weil die Anfahrt mit großen Booten zu lang ist, sind diese Inseln Privat-Chartern vorbehalten. Genau dafür ist unsere Uncharted-Tour gemacht.",
      ],
      en: [
        "North of the famous James Bond Island lie islands you won't find in any brochure. Koh Roi is one of them: a sheer limestone wall outside, an emerald lagoon inside.",
        "Access is by swimming through a low rock tunnel – only at the right tide. Inside: silence, mangroves and sometimes macaques.",
        "Koh Kudu also has a 'hong' – a collapsed cave chamber open to the sky. In the afternoon the light falls straight in.",
        "Because the trip is too long for big boats, these islands are reserved for private charters. That's exactly what our Uncharted tour is made for.",
      ],
    },
  },
];

/**
 * Only real, verifiable guest reviews may be shown (fake reviews are unlawful, e.g. UWG in Germany).
 * The entries below are layout placeholders: set REVIEWS_VERIFIED = true only after replacing them with real reviews.
 */
export const REVIEWS_VERIFIED = false;

export const REVIEWS: { name: string; origin: L; type: L; text: L; tour: L }[] = [
  {
    name: "Julia & Markus",
    origin: { de: "München", en: "Munich" },
    type: { de: "Paar · Flitterwochen", en: "Couple · Honeymoon" },
    tour: { de: "4-Islands VIP & Sunset", en: "4-Islands VIP & Sunset" },
    text: {
      de: "Wir hatten Phra Nang zum Sonnenuntergang komplett für uns. Kein Lärm, kein Gedränge – der Kapitän hat uns jeden Wunsch erfüllt. Das Drohnenvideo war am Abend schon auf dem Handy!",
      en: "We had Phra Nang all to ourselves at sunset. No noise, no crowds – the captain fulfilled every wish. The drone video was on our phones that evening!",
    },
  },
  {
    name: "Familie Hoffmann",
    origin: { de: "Zürich", en: "Zurich" },
    type: { de: "Familie · 2 Kinder", en: "Family · 2 kids" },
    tour: { de: "Hong Island Secret Lagoons", en: "Hong Island Secret Lagoons" },
    text: {
      de: "Mit Kindern auf einem Longtail – nie wieder. Hier: Schatten, bequeme Bootssessel, leiser Motor, kalte Getränke. Die Kids haben Schildkröten gesehen und wollen nächstes Jahr wieder hin.",
      en: "Kids on a longtail – never again. Here: shade, comfortable boat chairs, a quiet engine, cold drinks. The kids saw turtles and want to come back next year.",
    },
  },
  {
    name: "Sophie L.",
    origin: { de: "Hamburg", en: "Hamburg" },
    type: { de: "Paar · Heiratsantrag", en: "Couple · Proposal" },
    tour: { de: "Uncharted Phang Nga", en: "Uncharted Phang Nga" },
    text: {
      de: "Mein Freund hat mir in der Lagune von Koh Roi einen Antrag gemacht – die Drohne hat alles gefilmt. Diese Aufnahmen sind unbezahlbar. Danke für die perfekte Organisation!",
      en: "My boyfriend proposed in Koh Roi's lagoon – the drone filmed everything. That footage is priceless. Thank you for the perfect organisation!",
    },
  },
  {
    name: "Daniel & Chris",
    origin: { de: "London", en: "London" },
    type: { de: "Freunde · 4 Personen", en: "Friends · 4 people" },
    tour: { de: "Hong Island Secret Lagoons", en: "Hong Island Secret Lagoons" },
    text: {
      de: "Wir waren um 8 Uhr allein in der Hong-Lagune, während die Gruppenboote erst um 11 kamen. Absolut jeden Baht wert.",
      en: "We were alone in Hong Lagoon at 8 am, while group boats only arrived at 11. Worth every baht.",
    },
  },
];

export const FAQ: { q: L; a: L }[] = [
  {
    q: { de: "Wie viel Zeit bleibt zum Schnorcheln, Schwimmen und Entspannen?", en: "How much time is there to snorkel, swim and relax?" },
    a: {
      de: "So viel Sie möchten – das ist der große Vorteil einer privaten Tour. Kein Gruppenzeitplan treibt Sie weiter: Sie schnorcheln an den Riffen, solange es Spaß macht, schwimmen in türkisen Buchten und entspannen im Schatten oder am einsamen Strand. Schnorchel-Equipment stellen wir kostenlos zur Verfügung – bitte bei der Buchung ankreuzen.",
      en: "As much as you like – that's the big advantage of a private tour. No group schedule rushes you on: snorkel the reefs as long as you enjoy it, swim in turquoise bays and relax in the shade or on a lonely beach. We provide snorkel gear free of charge – please tick it when booking.",
    },
  },
  {
    q: { de: "Kann man bei Ihnen tauchen?", en: "Do you offer diving?" },
    a: {
      de: "Nein, professionelles Tauchen (Gerätetauchen mit Flasche, Tauchgänge oder Tauchkurse) bieten wir nicht an. Bei uns geht es ums Schnorcheln, Schwimmen und Baden: Mit Maske, Schnorchel und Flossen erkunden Sie die Riffe direkt vom Boot, springen in türkise Buchten und entspannen am Strand. Wer tauchen möchte, bucht dafür bitte einen spezialisierten Tauchanbieter.",
      en: "No, we don't offer professional diving (scuba diving, guided dives or dive courses). Our tours are about snorkeling, swimming and bathing: with mask, snorkel and fins you explore the reefs straight from the boat, jump into turquoise bays and relax on the beach. If you want to dive, please book a specialised dive operator.",
    },
  },
  {
    q: { de: "Wie viele Gäste passen auf den Katamaran?", en: "How many guests fit on the catamaran?" },
    a: {
      de: "Bis zu 12 Gäste. Der Preis gilt pro Boot, nicht pro Person – mit Familie oder Freunden wird es pro Kopf also deutlich günstiger. Es fährt immer nur Ihre Gruppe mit.",
      en: "Up to 12 guests. The price is per boat, not per person – with family or friends it gets much cheaper per head. Only your group is on board.",
    },
  },
  {
    q: { de: "Wie lange dauern die Touren?", en: "How long are the tours?" },
    a: {
      de: "Alle Tagestouren und Kombi-Touren dauern von 09:00 bis 17:00. Gegen Aufpreis von 4.600 THB verlängern Sie bis 19:00 und erleben den Sonnenuntergang auf dem Meer. Die 4 Islands Sunset Tour läuft von 17:00 bis 20:00.",
      en: "All day trips and combo trips run from 9 am to 5 pm. For 4,600 THB extra you can extend until 7 pm and watch the sunset at sea. The 4 Islands Sunset Tour runs from 5 pm to 8 pm.",
    },
  },
  {
    q: { de: "Was ist im Preis enthalten?", en: "What is included in the price?" },
    a: {
      de: "Der private Katamaran mit Kapitän für Ihre Gruppe, Trinkwasser, Softdrinks und frisches Obst, Schnorchelausrüstung und Schwimmwesten. Nicht enthalten sind die Eintrittsgebühren der Nationalparks, die vor Ort direkt bei den Rangern bezahlt werden.",
      en: "The private catamaran with captain for your group, drinking water, soft drinks and fresh fruit, snorkel gear and life jackets. National park entrance fees are not included; they are paid on site directly to the rangers.",
    },
  },
  {
    q: { de: "Wie sicher sind die Touren?", en: "How safe are the tours?" },
    a: {
      de: "Unser Katamaran ist vom Marine Department zugelassen, hat zwei Motoren, Rettungswesten (auch für Kinder), Erste-Hilfe-Set, GPS und Marinefunk an Bord. Durch die zwei Rümpfe liegt er ruhiger im Wasser als ein Einrumpfboot. Unsere Kapitäne kennen die Andamanensee und ihre Gezeiten genau.",
      en: "Our catamaran is Marine Department licensed, with twin engines, life jackets (incl. kids' sizes), first-aid kit, GPS and marine radio on board. With two hulls it sits steadier in the water than a monohull. Our captains know the Andaman Sea and its tides inside out.",
    },
  },
  {
    q: { de: "Was passiert bei schlechtem Wetter?", en: "What happens in bad weather?" },
    a: {
      de: "Sicherheit geht vor. Bei Sturmwarnung verschieben wir kostenlos auf einen anderen Tag oder erstatten 100 %. Leichter Regen ist in den Tropen meist nach 20 Minuten vorbei – wir passen die Route flexibel an.",
      en: "Safety first. With a storm warning we reschedule free of charge or refund 100%. Light tropical rain usually passes in 20 minutes – we adjust the route flexibly.",
    },
  },
  {
    q: { de: "Ab wann kann ich buchen und wie bezahle ich?", en: "When can I book and how do I pay?" },
    a: {
      de: "Anfragen sind jederzeit möglich. Nach Bestätigung genügt eine Anzahlung von 30 % per Karte oder Überweisung, der Rest wird am Tourtag bar oder per Karte bezahlt. Stornierung: Bis 7 Tage vor der Tour erstatten wir die Anzahlung oder buchen kostenlos auf einen anderen Termin um. Weniger als 7 Tage vorher ist die Anzahlung nicht erstattbar. Bei Sturmwarnung verschieben wir kostenlos oder erstatten 100 %.",
      en: "You can request any time. After confirmation, a 30% deposit by card or bank transfer secures the date; the rest is paid on tour day in cash or by card. Cancellation: up to 7 days before the tour we refund your deposit or rebook you free of charge to another date. Less than 7 days before the tour, the deposit is not refundable. With a storm warning we reschedule free of charge or refund 100%.",
    },
  },
  {
    q: { de: "Sind die Touren für Kinder und Senioren geeignet?", en: "Are the tours suitable for kids and seniors?" },
    a: {
      de: "Absolut. Der Katamaran liegt stabil im Wasser, hat gepolsterte Sitzbänke, einen Tisch im Heck und viel Schatten unter dem großen Sonnendach. Tempo und Route passen wir an Ihre Gruppe an.",
      en: "Absolutely. The catamaran is stable in the water, with cushioned bench seats, a table in the rear and lots of shade under the large sun roof. We adjust speed and route to your group.",
    },
  },
];

/**
 * <title> + meta description of /secret-islands (Google shows ~50–60 / ~150–160 characters).
 */
export const SEO_META = {
  title: {
    de: "Privater Katamaran ab Ao Nang & Krabi Town",
    en: "Catamaran Tours from Ao Nang & Krabi Town | Secret Islands",
  },
  description: {
    de: "Private Bootstour im Katamaran ab Ao Nang & Krabi Town: 4 Islands, Hong Island, Phi Phi, James Bond Island. Bis 12 Gäste, Preis pro Boot ab 8.050 THB.",
    en: "Private catamaran tour from Ao Nang & Krabi Town: 4 Islands, Hong Island, Phi Phi, James Bond Island. Max 12 guests, price per boat from 8,050 THB.",
  },
};
