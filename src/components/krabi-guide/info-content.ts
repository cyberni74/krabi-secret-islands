import { comboPriceText, startingPriceText, tourPriceText } from "./price-text";
/**
 * Content of the guest-info page (/info, DE + EN). Four SEO topics, each with H2, text, optional list and FAQ.
 * Facts only from TOURS / MAX_GUESTS / SUNSET_EXTENSION (content.ts) and the Insider Guide. No fee amounts (park fees: general sentence only),
 * no invented pier names, parking or pick-up promises (those are "confirmed on request").
 */
import type { Bi } from "./types";

export type InfoLink = { kind: "tour" | "guide" | "tours" | "guideHub"; slug?: string; tourId?: string; label: Bi };

export type InfoSection = {
  id: string;
  h2: Bi;
  body: { de: string[]; en: string[] };
  list?: { de: string[]; en: string[] };
  table?: { head: Bi[]; rows: Bi[][] };
  links: InfoLink[];
  faq: { q: Bi; a: Bi }[];
};

export const INFO_META = {
  title: {
    de: "Private Bootstour Krabi | Treffpunkt, Preise und Ablauf",
    en: "Private Boat Tour in Krabi | Meeting Point, Prices, Boat",
  },
  description: {
    de: "Private Bootstour Krabi: Treffpunkt in Ao Nang oder Krabi Town, was der Preis pro Boot enthält, privater Katamaran oder Gruppe, und ein Tag mit 4 Islands und Sunset.",
    en: "Private boat tour Krabi: meeting point in Ao Nang or Krabi Town, what the per-boat price includes, a private catamaran versus a group, and a 4 Islands sunset day.",
  },
  h1: {
    de: "Krabi Bootstour: Infos vor der Buchung",
    en: "Krabi private boat tour: info before you book",
  },
  intro: {
    de: "Wo startet die Tour, was ist im Preis enthalten, lohnt sich ein privates Boot gegenüber einer Gruppentour und wie sieht ein Tag mit den 4 Islands und Sonnenuntergang aus? Hier finden Sie die vier Antworten, die uns vor der Buchung am häufigsten gestellt werden. Alle Touren fahren wir privat mit unserem Power-Katamaran ab Ao Nang & Krabi Town, für bis zu 12 Gäste und zu einem Preis pro Boot.",
    en: "Where does the tour start, what is included in the price, is a private boat worth it compared with a group tour, and what does a day with the 4 Islands and sunset look like? Here are the four answers we are asked most often before booking. We run all tours privately on our power catamaran from Ao Nang & Krabi Town, for up to 12 guests and at a price per boat.",
  },
} as const;

export const INFO_SECTIONS: InfoSection[] = [
  /* 1 ─────────────────────────── Meeting point */
  {
    id: "treffpunkt-ao-nang",
    h2: { de: "Krabi Bootstour Treffpunkt: Start in Ao Nang oder Krabi Town", en: "Krabi boat tour meeting point: start in Ao Nang or Krabi Town" },
    body: {
      de: [
        "Alle unsere Touren starten in Ao Nang oder Krabi Town an der Küste von Krabi. Vor Ort sind Taxis günstig, sodass Sie von Ihrem Hotel unkompliziert zum Treffpunkt kommen. Anders als bei Gruppentouren wartet dabei kein Sammelbus auf andere Gäste: Ihr Katamaran fährt los, wenn Ihre Gruppe da ist.",
        "Den genauen Treffpunkt, die Startzeit und eine Wegbeschreibung schicken wir Ihnen nach Ihrer Anfrage per WhatsApp oder E-Mail, abgestimmt auf Ihre Tour. Die Startzeiten sind einfach: Alle Ganztagestouren laufen von 09:00 bis 17:00 Uhr, auf Wunsch mit Sunset-Verlängerung bis 19:00 Uhr. Die 4 Islands Sunset Tour startet um 17:00 Uhr und endet um 20:00 Uhr.",
        "Wie es mit Parkplätzen für den eigenen Mietwagen oder Roller aussieht, bestätigen wir Ihnen bei der Anfrage. Nennen Sie uns dazu einfach den gewünschten Tag.",
      ],
      en: [
        "All our tours start in Ao Nang or Krabi Town on the Krabi coast. Taxis are cheap locally, so getting from your hotel to the meeting point is easy. Unlike group tours there is no shuttle bus waiting for other guests: your catamaran leaves when your group is there.",
        "We send you the exact meeting point, start time and directions by WhatsApp or e-mail after your inquiry, tailored to your tour. Start times are simple: all full-day trips run from 9 am to 5 pm, optionally extended to 7 pm for the sunset. The 4 Islands Sunset Tour starts at 5 pm and ends at 8 pm.",
        "How parking works for your own rental car or scooter, we confirm when you inquire. Just tell us the day you have in mind.",
      ],
    },
    list: {
      de: [
        "Start: Ao Nang oder Krabi Town, privater Power-Katamaran, bis zu 12 Gäste",
        "Anreise zum Treffpunkt: Taxis sind vor Ort günstig",
        "Treffpunkt und Zeit bestätigen wir nach der Anfrage per WhatsApp oder E-Mail",
        "Parken mit Mietwagen oder Roller: Bestätigung bei der Anfrage",
      ],
      en: [
        "Start: Ao Nang or Krabi Town, private power catamaran, up to 12 guests",
        "Getting to the meeting point: taxis are cheap locally",
        "We confirm meeting point and time after your inquiry by WhatsApp or e-mail",
        "Parking with a rental car or scooter: confirmed when you inquire",
      ],
    },
    links: [
      { kind: "tours", label: { de: "Alle Touren ab Ao Nang & Krabi Town", en: "All tours from Ao Nang & Krabi Town" } },
      { kind: "guide", slug: "ao-nang-vs-railay-where-to-stay", label: { de: "Ao Nang oder Railay: Wo wohnen?", en: "Ao Nang vs Railay: where to stay" } },
    ],
    faq: [
      {
        q: { de: "Wo ist der Treffpunkt für die Bootstour in Ao Nang oder Krabi Town?", en: "Where is the meeting point for the boat tour in Ao Nang or Krabi Town?" },
        a: {
          de: "Die Touren starten in Ao Nang oder Krabi Town. Den genauen Treffpunkt und die Startzeit bestätigen wir Ihnen nach der Anfrage per WhatsApp oder E-Mail.",
          en: "The tours start in Ao Nang or Krabi Town. We confirm the exact meeting point and start time after your inquiry by WhatsApp or e-mail.",
        },
      },
      {
        q: { de: "Wie komme ich von meinem Hotel zum Boot?", en: "How do I get from my hotel to the boat?" },
        a: {
          de: "Vor Ort sind Taxis günstig; Sie kommen selbst zum Treffpunkt, den wir nach der Anfrage bestätigen.",
          en: "Taxis are cheap locally; you come to the meeting point yourself, which we confirm after your inquiry.",
        },
      },
    ],
  },

  /* 2 ─────────────────────────── What is included */
  {
    id: "was-ist-im-preis-enthalten",
    h2: { de: "Was ist im Preis einer privaten Bootstour enthalten?", en: "What is included in the price of a private boat tour?" },
    body: {
      de: [
        "Unsere Preise gelten pro Boot für bis zu 12 Gäste, nicht pro Person. Das bedeutet: Je mehr Gäste mitfahren, desto günstiger wird die Tour pro Kopf. Im Tourpreis enthalten sind laut Leistungsliste der private Power-Katamaran mit Kapitän, Zeit zum Schnorcheln, Schwimmen und Entspannen, Trinkwasser, Softdrinks und frisches Obst sowie Schnorchelausrüstung und Schwimmwesten. Die genaue Liste steht auf der Seite jeder Tour.",
        `Die Preise sind Endpreise pro Boot: 4 Islands ${tourPriceText("4-islands", "de")} THB, Hong Island ${tourPriceText("hong-island", "de")} THB, Phi Phi ${tourPriceText("phi-phi", "de")} THB, die Kombi-Touren zwischen ${comboPriceText("min", "de")} und ${comboPriceText("max", "de")} THB, Koh Rok + Koh Ha ${tourPriceText("koh-rok-koh-ha", "de")} THB. Die kürzeste Tour, die 4 Islands Sunset Tour von 17:00 bis 20:00 Uhr, kostet ${startingPriceText("de")} THB. Einzige Option: Jede Ganztagestour lässt sich für ${tourPriceText("sunset-extension", "de")} THB bis 19:00 Uhr verlängern, damit Sie den Sonnenuntergang auf dem Wasser erleben. Ein Mittagessen ist nicht Teil der Leistungsliste; bringen Sie gern eigene Snacks mit oder fragen Sie uns bei der Anfrage nach Möglichkeiten.`,
        "Nationalpark-Eintritt: Einige Inseln bzw. Nationalparks verlangen eine Eintrittsgebühr. Diese ist nicht im Tourpreis enthalten und wird vor Ort direkt am Eingang bei den Rangern bezahlt. Bitte halten Sie dafür Bargeld in Baht bereit.",
      ],
      en: [
        "Our prices apply per boat for up to 12 guests, not per person. The more guests join, the cheaper the tour becomes per head. According to the inclusions, the tour price covers the private power catamaran with captain, time to snorkel, swim and relax, drinking water, soft drinks and fresh fruit, plus snorkel gear and life jackets. The exact list is on the page of each tour.",
        `Prices are final prices per boat: 4 Islands ${tourPriceText("4-islands", "en")} THB, Hong Island ${tourPriceText("hong-island", "en")} THB, Phi Phi ${tourPriceText("phi-phi", "en")} THB, the combo trips between ${comboPriceText("min", "en")} and ${comboPriceText("max", "en")} THB, Koh Rok + Koh Ha ${tourPriceText("koh-rok-koh-ha", "en")} THB. The shortest trip, the 4 Islands Sunset Tour from 5 pm to 8 pm, costs ${startingPriceText("en")} THB. The only option: any full-day trip can be extended to 7 pm for ${tourPriceText("sunset-extension", "en")} THB so you see the sunset on the water. Lunch is not part of the inclusions; feel free to bring your own snacks or ask us about options when you inquire.`,
        "National park entrance: some islands and national parks charge an entrance fee. This is not included in the tour price and is paid on site directly to the rangers at the entrance. Please have cash in baht ready.",
      ],
    },
    list: {
      de: [
        "Enthalten: privater Power-Katamaran mit Kapitän, Trinkwasser, Softdrinks & frisches Obst, Zeit zum Schnorcheln, Schwimmen & Entspannen",
        "Ebenfalls enthalten: Schnorchelausrüstung & Schwimmwesten",
        `Optional: Sunset-Verlängerung bis 19:00 Uhr für ${tourPriceText("sunset-extension", "de")} THB pro Boot (Ganztagestouren)`,
        "Nicht im Tourpreis: Eintrittsgebühr einzelner Inseln bzw. Nationalparks, vor Ort bei den Rangern",
      ],
      en: [
        "Included: private power catamaran with captain, drinking water, soft drinks & fresh fruit, time to snorkel, swim & relax",
        "Also included: snorkel gear & life jackets",
        `Optional: sunset extension until 7 pm for ${tourPriceText("sunset-extension", "en")} THB per boat (full-day trips)`,
        "Not in the tour price: entrance fee of some islands or national parks, paid on site to the rangers",
      ],
    },
    links: [
      { kind: "guide", slug: "private-boat-charter-krabi-cost", label: { de: "Was kostet eine private Bootstour in Krabi?", en: "How much does a private boat tour in Krabi cost?" } },
      { kind: "guide", slug: "krabi-national-park-fees-islands", label: { de: "Nationalpark-Gebühren: So funktioniert der Inseleintritt", en: "National park fees: how island entry works" } },
    ],
    faq: [
      {
        q: { de: "Was ist im Preis einer privaten Bootstour in Krabi enthalten?", en: "What is included in the price of a private boat tour in Krabi?" },
        a: {
          de: `Laut Leistungsliste der private Power-Katamaran mit Kapitän, Zeit zum Schnorcheln, Schwimmen und Entspannen, Trinkwasser, Softdrinks, frisches Obst, Schnorchelausrüstung und Schwimmwesten. Optional ist bei Ganztagestouren eine Sunset-Verlängerung bis 19:00 Uhr für ${tourPriceText("sunset-extension", "de")} THB pro Boot.`,
          en: `According to the inclusions: the private power catamaran with captain, time to snorkel, swim and relax, drinking water, soft drinks, fresh fruit, snorkel gear and life jackets. Optionally, full-day trips can be extended to 7 pm for ${tourPriceText("sunset-extension", "en")} THB per boat.`,
        },
      },
      {
        q: { de: "Ist die Nationalpark-Gebühr im Tourpreis enthalten?", en: "Is the national park fee included in the tour price?" },
        a: {
          de: "Nein. Einige Inseln bzw. Nationalparks verlangen eine Eintrittsgebühr. Diese ist nicht im Tourpreis enthalten und wird vor Ort direkt am Eingang bei den Rangern bezahlt.",
          en: "No. Some islands and national parks charge an entrance fee. This is not included in the tour price and is paid on site directly to the rangers at the entrance.",
        },
      },
      {
        q: { de: "Gilt der Preis pro Person oder pro Boot?", en: "Is the price per person or per boat?" },
        a: {
          de: "Pro Boot für bis zu 12 Gäste, nicht pro Person.",
          en: "Per boat for up to 12 guests, not per person.",
        },
      },
    ],
  },

  /* 3 ─────────────────────────── Private vs group */
  {
    id: "privat-oder-gruppentour",
    h2: { de: "Krabi Ausflüge buchen: privat oder Gruppentour?", en: "Booking Krabi excursions: private or group tour?" },
    body: {
      de: [
        "Gruppentouren sind für viele der günstigste Einstieg: Sie zahlen pro Person, fahren mit vielen anderen Gästen und folgen einem festen Fahrplan mit Sammel-Pickups und festem Mittagessen. Das funktioniert, hat aber einen Preis in Zeit und Ruhe. Bei einem privaten Katamaran gehört das Boot Ihrer Gruppe, und Sie entscheiden gemeinsam mit dem Kapitän über Tempo, Stopps und Zeitfenster.",
        "Rechnerisch lohnt sich ein privates Boot vor allem für Familien und Freundesgruppen, weil der Preis pro Boot gilt und sich auf bis zu 12 Gäste verteilt. Für Familien, Paare und Freundesgruppen kommt dazu, dass wir antizyklisch fahren, also früher oder später als die Gruppenboote, und damit Orte oft dann erreichen, wenn dort wenig los ist.",
      ],
      en: [
        "Group tours are the cheapest entry for many: you pay per person, travel with many other guests and follow a fixed schedule with shared pick-ups and a fixed lunch. That works, but it costs time and peace. On a private catamaran the boat belongs to your group, and you decide together with the captain about pace, stops and time window.",
        "In terms of numbers a private boat pays off especially for families and groups of friends, because the price applies per boat and is shared by up to 12 guests. For families, couples and groups of friends it also helps that we go against the flow, that is earlier or later than the group boats, and so often reach places when little is going on.",
      ],
    },
    table: {
      head: [
        { de: "Kriterium", en: "Criterion" },
        { de: "Private Bootstour (wir)", en: "Private boat tour (us)" },
        { de: "Gruppentour", en: "Group tour" },
      ],
      rows: [
        [
          { de: "Preisbasis", en: "Price basis" },
          { de: "Pro Boot, bis 12 Gäste", en: "Per boat, up to 12 guests" },
          { de: "Pro Person", en: "Per person" },
        ],
        [
          { de: "Gäste an Bord", en: "Guests on board" },
          { de: "Nur Ihre Gruppe, max. 12", en: "Only your group, max. 12" },
          { de: "Viele fremde Gäste", en: "Many other guests" },
        ],
        [
          { de: "Zeitplan", en: "Schedule" },
          { de: "Abstimmung mit dem Kapitän, antizyklische Startzeiten", en: "Agreed with the captain, off-peak start times" },
          { de: "Fester Fahrplan, feste Stopps", en: "Fixed timetable, fixed stops" },
        ],
        [
          { de: "Start", en: "Start" },
          { de: "Ab Ao Nang oder Krabi Town, Treffpunkt nach Absprache", en: "From Ao Nang or Krabi Town, meeting point agreed with you" },
          { de: "Feste Abfahrt, meist mit Sammel-Pickup", en: "Fixed departure, usually with shared pick-up" },
        ],
        [
          { de: "Gut für", en: "Good for" },
          { de: "Familien, Paare, Freundesgruppen bis 12 Personen", en: "Families, couples, groups of friends up to 12" },
          { de: "Reisende mit kleinem Budget, Solo-Reisende", en: "Budget travellers, solo travellers" },
        ],
      ],
    },
    links: [
      { kind: "tours", label: { de: "Alle privaten Touren ansehen", en: "View all private tours" } },
      { kind: "guide", slug: "longtail-vs-speedboat-krabi", label: { de: "Longtail, Speedboot oder Katamaran?", en: "Longtail, speedboat or catamaran?" } },
      { kind: "guide", slug: "hong-island-vs-4-islands-vs-phi-phi", label: { de: "Hong Island, 4 Islands oder Phi Phi?", en: "Hong Island, 4 Islands or Phi Phi?" } },
    ],
    faq: [
      {
        q: { de: "Lohnt sich ein privates Boot gegenüber einer Gruppentour?", en: "Is a private boat worth it compared with a group tour?" },
        a: {
          de: "Das hängt von Gruppengröße und Wünschen ab. Ein privater Katamaran wird pro Boot für bis zu 12 Gäste berechnet und lohnt sich besonders für Familien und Gruppen, denen Ruhe und flexible Zeiten wichtig sind. Wer vor allem das niedrigste Budget pro Person sucht, fährt mit einer Gruppentour günstiger.",
          en: "It depends on group size and wishes. A private catamaran is priced per boat for up to 12 guests and pays off especially for families and groups who value peace and flexible timing. If the lowest budget per person is your main aim, a group tour is cheaper.",
        },
      },
      {
        q: { de: "Wie viele Gäste fahren auf einem privaten Boot mit?", en: "How many guests travel on a private boat?" },
        a: {
          de: "Auf unserem Katamaran höchstens 12, und ausschließlich Ihre eigene Gruppe.",
          en: "On our catamaran a maximum of 12, and only your own group.",
        },
      },
    ],
  },

  /* 4 ─────────────────────────── One-day route */
  {
    id: "tagesroute-4-islands-sunset",
    h2: { de: "Ein-Tages-Route: 4 Islands und Sunset", en: "One-day route: 4 Islands and sunset" },
    body: {
      de: [
        "Die beliebteste Tagesroute ist unsere 4 Islands Tour mit dem privaten Katamaran: Wir legen um 09:00 Uhr in Ao Nang oder Krabi Town ab und fahren bis 17:00 Uhr über die vier berühmten Stopps Koh Poda, Chicken Island, Tup-Sandbank und Phra Nang. Je nach Seegang und Gezeiten passt der Kapitän die Reihenfolge an, damit Sie die Sandbank bei Niedrigwasser erreichen.",
        `Wer den Sonnenuntergang auf dem Wasser erleben möchte, hat zwei Möglichkeiten: die Ganztagestour mit Sunset-Verlängerung bis 19:00 Uhr (${tourPriceText("sunset-extension", "de")} THB pro Boot zusätzlich) oder die kurze 4 Islands Sunset Tour von 17:00 bis 20:00 Uhr für ${startingPriceText("de")} THB pro Boot. Zu welcher Uhrzeit die Sonne in welchem Monat untergeht, steht in unserer berechneten Übersicht im Guide.`,
      ],
      en: [
        "The most popular one-day route is our 4 Islands tour by private catamaran: we leave Ao Nang or Krabi Town at 9 am and spend until 5 pm on the four famous stops Koh Poda, Chicken Island, the Tup sandbar and Phra Nang. Depending on sea and tides the captain adjusts the order so you reach the sandbar at low water.",
        `If you want to see the sunset on the water, there are two options: the full-day trip with the sunset extension until 7 pm (an extra ${tourPriceText("sunset-extension", "en")} THB per boat) or the short 4 Islands Sunset Tour from 5 pm to 8 pm for ${startingPriceText("en")} THB per boat. At what time the sun sets in which month is in our calculated overview in the guide.`,
      ],
    },
    list: {
      de: [
        "09:00 Uhr: Start in Ao Nang oder Krabi Town",
        "Tagsüber: Koh Poda, Chicken Island, Tup-Sandbank (bei Niedrigwasser begehbar) und Bucht von Phra Nang, Reihenfolge nach Seegang und Gezeiten",
        "Zwischendurch: Zeit zum Schnorcheln, Schwimmen und Entspannen",
        "17:00 Uhr: Rückkehr nach Ao Nang, mit Sunset-Verlängerung um 19:00 Uhr",
      ],
      en: [
        "9 am: start in Ao Nang or Krabi Town",
        "During the day: Koh Poda, Chicken Island, the Tup sandbar (walkable at low tide) and the bay of Phra Nang, order depending on sea and tides",
        "In between: time to snorkel, swim and relax",
        "5 pm: back in Ao Nang, or 7 pm with the sunset extension",
      ],
    },
    links: [
      { kind: "tour", tourId: "4-islands", label: { de: "4 Islands Tour mit dem privaten Katamaran", en: "4 Islands Tour by private catamaran" } },
      { kind: "tour", tourId: "4-islands-sunset", label: { de: "4 Islands Sunset Tour (17–20 Uhr)", en: "4 Islands Sunset Tour (5–8 pm)" } },
      { kind: "guide", slug: "4-islands-krabi-names-map-sandbar-timing", label: { de: "4 Islands Krabi: Namen, Karte, Sandbank", en: "4 Islands Krabi: names, map, sandbar" } },
      { kind: "guide", slug: "krabi-sunset-time-by-month", label: { de: "Sonnenuntergang Krabi: Uhrzeiten pro Monat", en: "Krabi sunset time by month" } },
    ],
    faq: [
      {
        q: { de: "Wie lange dauert die 4-Islands-Tour?", en: "How long does the 4 Islands tour take?" },
        a: {
          de: `Die Ganztagestour läuft von 09:00 bis 17:00 Uhr ab Ao Nang oder Krabi Town und kostet ${tourPriceText("4-islands", "de")} THB pro Boot für bis zu 12 Gäste. Mit Sunset-Verlängerung sind Sie um 19:00 Uhr zurück. Die 4 Islands Sunset Tour dauert drei Stunden, von 17:00 bis 20:00 Uhr.`,
          en: `The full-day trip runs from 9 am to 5 pm from Ao Nang or Krabi Town and costs ${tourPriceText("4-islands", "en")} THB per boat for up to 12 guests. With the sunset extension you are back at 7 pm. The 4 Islands Sunset Tour takes three hours, from 5 pm to 8 pm.`,
        },
      },
      {
        q: { de: "Welche Inseln besucht die 4-Islands-Tour?", en: "Which islands does the 4 Islands tour visit?" },
        a: {
          de: "Koh Poda, Chicken Island, die Tup-Sandbank und die Bucht von Phra Nang. Die Reihenfolge richtet sich nach Seegang und Gezeiten.",
          en: "Koh Poda, Chicken Island, the Tup sandbar and the bay of Phra Nang. The order depends on sea conditions and tides.",
        },
      },
    ],
  },
];

/** All FAQ entries (visible on the page and emitted as FAQPage JSON-LD), in page order. */
export function infoFaq(lang: "de" | "en"): { q: string; a: string }[] {
  return INFO_SECTIONS.flatMap((s) => s.faq.map((f) => ({ q: f.q[lang], a: f.a[lang] })));
}
