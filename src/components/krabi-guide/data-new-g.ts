import { MAX_GUESTS } from "../secret-islands/content";
import { tourPriceText } from "./price-text";
import { IMG } from "../secret-islands/content";
import type { GuideArticleInput } from "./types";

/**
 * New guide articles, batch G: the "9 Islands" combination (Hong group + 4 Islands in one private day, TOURS id
 * "4-islands-hong") and Bamboo Island as part of the Phi Phi Island Tour.
 * Fact policy:
 *  - Prices only from TOURS / SUNSET_EXTENSION (content.ts): final prices per boat for up to 12 guests.
 *  - National park: only the general sentence that an entrance fee is paid on site to the rangers and is not included. No amounts.
 *  - No meals are included (TOURS lists water, soft drinks, fruit); no catering or drone extras exist any more.
 *  - No tide tables, no clock times beyond the published schedules, no ratings or review claims, no third-party prices.
 */
export const NEW_ARTICLES_G: GuideArticleInput[] = [
  /* ───────────── 1. 9 Islands: Hong + 4 Islands in one day ───────────── */
  {
    slug: "krabi-9-islands-hong-and-4-islands-one-day",
    category: "insider",
    short: { de: "9 Islands: Hong + 4 Islands", en: "9 Islands: Hong + 4 Islands" },
    primaryKeyword: "krabi 9 islands tour",
    keywords: [
      "9 Inseln Tour Krabi",
      "9 Islands Tour Krabi privat",
      "Hong Island 4 Islands Kombination",
      "Krabi Inselhopping Ganztag",
      "krabi 9 islands tour",
      "Krabi 9 Islands tour Hong and 4 Islands",
      "Hong Island and 4 Islands in one day",
      "private 9 islands tour krabi",
      "krabi full day island hopping private catamaran",
    ],
    title: {
      de: "Krabi 9 Islands Tour: Hong und 4 Islands an einem Tag",
      en: "Krabi 9 Islands Tour: Hong and 4 Islands in One Day",
    },
    metaDescription: {
      de: "9 Inseln Tour Krabi privat: Hong Island und die 4 Islands an einem Tag mit dem Katamaran – Stopps, Gezeiten, Ablauf 09:00–17:00 und Preis pro Boot.",
      en: "Krabi 9 Islands tour done privately: Hong Island and the 4 Islands in one day by catamaran – the stops, the tides, the 9 am–5 pm schedule and price per boat.",
    },
    h1: {
      de: "Krabi 9 Islands Tour: Hong Island und die 4 Islands an einem Tag – privat",
      en: "Krabi 9 Islands tour: Hong Island and the 4 Islands in one day – privately",
    },
    intro: {
      de: `Wer in Ao Nang nach einer 9 Inseln Tour Krabi sucht, meint fast immer dasselbe: Hong Island und die 4 Islands an einem Tag. Unter Namen wie „9 Islands“ oder „Hong + 4 Islands“ kombinieren viele Anbieter die Hong-Gruppe mit der Poda-Gruppe vor Ao Nang. Bei uns heißt diese Tour schlicht Kombi 4 Islands + Hong Island: ein privater Katamaran für bis zu 12 Gäste, 09:00 bis 17:00 Uhr, ${tourPriceText("4-islands-hong", "de")} THB pro Boot. Dieser Guide erklärt ehrlich, was an einem Tag realistisch ist, welche Inseln dazugehören und warum Tup-Sandbank und Hong-Lagune unterschiedliche Wasserstände mögen.`,
      en: `If you search for a Krabi 9 Islands tour in Ao Nang, you almost always mean the same thing: Hong Island and the 4 Islands in one day. Under names such as “9 Islands” or “Hong + 4 Islands”, many operators combine the Hong group with the Poda group off Ao Nang. With us this trip is simply called the 4 Islands + Hong Island combo: a private catamaran for up to 12 guests, 9 am to 5 pm, ${tourPriceText("4-islands-hong", "en")} THB per boat. This guide explains honestly what is realistic in one day, which islands belong to it and why the Tup sandbar and the Hong lagoon like different water levels.`,
    },
    sections: [
      {
        id: "what-is-a-9-islands-tour",
        h2: {
          de: "Was ist eine 9 Islands Tour in Krabi?",
          en: "What is a Krabi 9 Islands tour?",
        },
        body: {
          de: [
            "„9 Islands“ ist ein Tourname, keine offizielle Bezeichnung. Gezählt wird meist jede Insel, jeder Felsen und jeder Strand, an dem das Boot hält oder vorbeifährt, aus zwei Gruppen: der Hong-Gruppe nordwestlich von Ao Nang und den 4 Islands im Süden Richtung Railay. Welche neun es genau sind, unterscheidet sich von Anbieter zu Anbieter.",
            "Für Ihren Tag sagt die Zahl deshalb wenig. Wichtiger ist, an wie vielen Orten Sie tatsächlich aussteigen, baden oder schnorcheln und wie viel Zeit Sie dort haben. Auf einer Gruppentour mit vielen Stopps bleibt pro Insel oft wenig Zeit, weil der Fahrplan für alle gleich ist.",
          ],
          en: [
            "“9 Islands” is a tour name, not an official designation. Usually every island, rock and beach the boat stops at or passes is counted, from two groups: the Hong group northwest of Ao Nang and the 4 Islands to the south towards Railay. Exactly which nine they are differs from operator to operator.",
            "For your day the number therefore says little. The more important question is at how many places you actually get off, swim or snorkel, and how much time you have there. On a group tour with many stops there is often little time per island, because the schedule is the same for everyone.",
          ],
        },
      },
      {
        id: "islands-hong-group-and-4-islands",
        h2: {
          de: "Die Stopps unserer Kombi 4 Islands + Hong Island",
          en: "The stops on our 4 Islands + Hong Island combo",
        },
        body: {
          de: [
            "Die beiden Gruppen liegen in unterschiedlichen Richtungen von Ao Nang: Die 4 Islands sind nah, die Hong-Gruppe liegt etwas weiter draußen. Unsere Kombi fährt vormittags in die Hong-Lagune und nach Koh Pakbia und nachmittags zu den 4 Islands. Die Reihenfolge kann der Kapitän nach den Gezeiten des Tages anpassen.",
            "Ein Hinweis zum Namen: Es gibt zwei Inseln namens Koh Hong. Gemeint ist die Insel im Than-Bok-Khorani-Nationalpark vor Krabi, nicht die in der Phang Nga Bucht.",
          ],
          en: [
            "The two groups lie in different directions from Ao Nang: the 4 Islands are close, the Hong group lies a little further out. Our combo heads into Hong Lagoon and to Koh Pakbia in the morning and to the 4 Islands in the afternoon. The captain can adjust the order to the day’s tides.",
            "A note on the name: there are two islands called Koh Hong. This is the island in Than Bok Khorani National Park off Krabi, not the one in Phang Nga Bay.",
          ],
        },
        list: {
          de: [
            "Koh Hong: smaragdgrüne Lagune, umringt von Felswänden",
            "Koh Pakbia: zwei Strände, verbunden durch eine Sandzunge",
            "Tup-Sandbank: zu Fuß zwischen zwei Inseln, nur bei Niedrigwasser",
            "Chicken Island: Riffe beim markanten Hühnerkopf-Felsen, zum Schnorcheln",
            "Koh Poda: weißer Sand, Kalksteinturm, gutes Baden",
            "Phra Nang Cave: Höhle und Strand vor Kalksteinwänden",
          ],
          en: [
            "Koh Hong: emerald lagoon ringed by rock walls",
            "Koh Pakbia: two beaches joined by a sand spit",
            "Tup sandbar: walk between two islands, low tide only",
            "Chicken Island: reefs by the striking chicken-head rock, for snorkelling",
            "Koh Poda: white sand, limestone tower, good swimming",
            "Phra Nang Cave: cave and beach in front of limestone walls",
          ],
        },
        tip: {
          de: "Mehr zu den einzelnen Zielen finden Sie in unseren Insel-Guides zu Hong Island und zu den 4 Islands mit Namen, Karte in Worten und Sandbank-Timing.",
          en: "You will find more on each destination in our island guides to Hong Island and to the 4 Islands, with names, a map in words and sandbar timing.",
        },
      },
      {
        id: "hong-and-4-islands-one-day-private",
        h2: {
          de: "Hong Island und 4 Islands an einem Tag: Preis und Ablauf",
          en: "Hong Island and the 4 Islands in one day: price and schedule",
        },
        body: {
          de: [
            `Die Kombi startet um 09:00 Uhr in Ao Nang oder Krabi Town und endet um 17:00 Uhr. Sie kostet ${tourPriceText("4-islands-hong", "de")} THB pro Boot für bis zu 12 Gäste, nicht pro Person – zu zwölft sind das rechnerisch ${tourPriceText("4-islands-hong", "de", MAX_GUESTS)} THB pro Kopf. Enthalten sind der private Power-Katamaran mit Kapitän, Zeit zum Schnorcheln, Schwimmen und Entspannen, Trinkwasser, Softdrinks, frisches Obst sowie Schnorchelausrüstung und Schwimmwesten.`,
            "Ehrlich gesagt: Sechs Stopps an einem Tag bedeuten kürzere Aufenthalte als bei einer einzelnen Inselgruppe. Wer lieber länger an der Lagune oder auf der Sandbank bleibt, wählt eine der beiden Einzeltouren. Möglich ist die Kombi, weil ein privater Katamaran nicht auf andere Gäste wartet.",
          ],
          en: [
            `The combo leaves Ao Nang or Krabi Town at 9 am and ends at 5 pm. It costs ${tourPriceText("4-islands-hong", "en")} THB per boat for up to 12 guests, not per person – with twelve that works out at ${tourPriceText("4-islands-hong", "en", MAX_GUESTS)} THB per head. Included are the private power catamaran with captain, time to snorkel, swim and relax, drinking water, soft drinks, fresh fruit, snorkel gear and life jackets.`,
            "To be honest: six stops in one day mean shorter stays than with a single island group. If you would rather stay longer at the lagoon or on the sandbar, choose one of the two single tours. The combo works because a private catamaran waits for no one else.",
          ],
        },
        table: {
          caption: {
            de: "4 Islands, Hong Island oder beides: die Optionen im Vergleich (Preise pro Boot, bis 12 Gäste)",
            en: "4 Islands, Hong Island or both: the options compared (prices per boat, up to 12 guests)",
          },
          head: [
            { de: "Option", en: "Option" },
            { de: "Zeit", en: "Time" },
            { de: "Stopps", en: "Stops" },
            { de: "Preis", en: "Price" },
            { de: "Gut für", en: "Good for" },
          ],
          rows: [
            [
              { de: "4 Islands Tour", en: "4 Islands Tour" },
              { de: "09:00–17:00", en: "9 am–5 pm" },
              { de: "Koh Poda, Chicken Island, Tup-Sandbank, Phra Nang Cave", en: "Koh Poda, Chicken Island, Tup sandbar, Phra Nang Cave" },
              { de: `${tourPriceText("4-islands", "de")} THB`, en: `${tourPriceText("4-islands", "en")} THB` },
              { de: "Familien, viel Zeit am Strand und auf der Sandbank", en: "Families, lots of time on the beach and the sandbar" },
            ],
            [
              { de: "Hong Island Tour", en: "Hong Island Tour" },
              { de: "09:00–17:00", en: "9 am–5 pm" },
              { de: "Hong-Lagune, Hong Beach, Koh Lao Lading, Koh Pakbia", en: "Hong Lagoon, Hong Beach, Koh Lao Lading, Koh Pakbia" },
              { de: `${tourPriceText("hong-island", "de")} THB`, en: `${tourPriceText("hong-island", "en")} THB` },
              { de: "Lagune und Buchten ohne Zeitdruck", en: "Lagoon and coves without time pressure" },
            ],
            [
              { de: "Kombi 4 Islands + Hong Island", en: "Combo 4 Islands + Hong Island" },
              { de: "09:00–17:00", en: "9 am–5 pm" },
              { de: "Hong-Lagune, Koh Pakbia, Tup-Sandbank, Chicken Island, Koh Poda, Phra Nang Cave", en: "Hong Lagoon, Koh Pakbia, Tup sandbar, Chicken Island, Koh Poda, Phra Nang Cave" },
              { de: `${tourPriceText("4-islands-hong", "de")} THB`, en: `${tourPriceText("4-islands-hong", "en")} THB` },
              { de: "Die Highlights beider Gruppen an einem Tag", en: "The highlights of both groups in one day" },
            ],
          ],
        },
      },
      {
        id: "tides-tup-sandbar-hong-lagoon",
        h2: {
          de: "Gezeiten: Tup-Sandbank und Hong-Lagune am selben Tag",
          en: "Tides: the Tup sandbar and the Hong lagoon on the same day",
        },
        body: {
          de: [
            "Das ist die eigentliche Herausforderung einer 9-Islands-Tour, über die kaum jemand spricht: Die beiden bekanntesten Ziele mögen unterschiedliche Wasserstände. Die Tup-Sandbank taucht nur rund um Niedrigwasser auf und ist bei Flut überspült. Die Hong-Lagune dagegen ist bei höherem Wasser am schönsten; bei Ebbe wird sie flach, Teile fallen trocken.",
            "Die Andamanensee hat meist zwei Hoch- und zwei Niedrigwasser am Tag, und die Zeiten verschieben sich von Tag zu Tag um fast eine Stunde nach hinten. Zwischen Niedrig- und Hochwasser liegen grob sechs Stunden. Für einen Ganztag ist das eine gute Nachricht: In acht Stunden lassen sich beide Ziele meist so legen, dass jedes seinen passenden Wasserstand bekommt. Garantieren lässt sich das nicht für jedes Datum.",
            "Deshalb passt der Kapitän die Reihenfolge der Stopps an den Wasserstand Ihres Tages an. Unser Gezeiten-Guide erklärt, wie Sie eine Tidentabelle selbst lesen.",
          ],
          en: [
            "This is the real challenge of a 9 Islands tour that rarely anyone talks about: the two best-known destinations like different water levels. The Tup sandbar only appears around low water and is submerged at high tide. The Hong lagoon, on the other hand, is at its best at higher water; at low tide it becomes shallow and parts dry out.",
            "The Andaman Sea usually has two high and two low waters a day, and the times shift later by almost an hour from one day to the next. Roughly six hours lie between low and high water. For a full day that is good news: in eight hours both destinations can usually be placed so that each gets its suitable water level. This cannot be guaranteed for every date.",
            "That is why the captain adapts the order of stops to the water level on your day. Our tides guide explains how to read a tide table yourself.",
          ],
        },
        tip: {
          de: "Nennen Sie uns bei der Anfrage Wunschtermin und Ausweichtermin. Wir sagen Ihnen offen, an welchem Tag Sandbank und Lagune besser zusammenpassen.",
          en: "Give us your preferred date and a fallback date when you enquire. We tell you openly on which day the sandbar and the lagoon fit together better.",
        },
      },
      {
        id: "full-day-or-expedition",
        h2: {
          de: "Kombi oder Einzeltour: was passt zu Ihnen?",
          en: "Combo or single tour: which suits you?",
        },
        body: {
          de: ["Alle drei Varianten laufen von 09:00 bis 17:00 Uhr. Der Unterschied liegt in der Zeit pro Stopp. Als Faustregel aus der Planung:"],
          en: ["All three options run from 9 am to 5 pm. The difference lies in the time per stop. As a rule of thumb from planning:"],
        },
        list: {
          de: [
            "Kombi 4 Islands + Hong Island: für alle, die beide Gruppen an einem Tag sehen möchten und kürzere Stopps in Kauf nehmen",
            "Nur 4 Islands: für Familien mit kleinen Kindern und alle, die lieber länger an einem Strand bleiben",
            "Nur Hong Island: wenn die Lagune Ihre Priorität ist",
            "Zwei Tage statt einem langen: wenn Sie mehrere Tage in Ao Nang sind und lieber entspannter unterwegs sind",
            `Sonnenuntergang dazu: jede der drei Touren lässt sich für ${tourPriceText("sunset-extension", "de")} THB pro Boot bis 19:00 Uhr verlängern`,
          ],
          en: [
            "4 Islands + Hong Island combo: for anyone who wants to see both groups in one day and accepts shorter stops",
            "4 Islands only: for families with small children and anyone who would rather stay longer at one beach",
            "Hong Island only: if the lagoon is your priority",
            "Two days instead of one long one: if you are in Ao Nang for several days and prefer a more relaxed pace",
            `Add the sunset: each of the three tours can be extended until 7 pm for ${tourPriceText("sunset-extension", "en")} THB per boat`,
          ],
        },
      },
      {
        id: "food-fees-what-to-bring",
        h2: {
          de: "Verpflegung, Gebühren und was Sie mitnehmen sollten",
          en: "Food, fees and what to bring",
        },
        body: {
          de: [
            "An Bord gibt es Trinkwasser, Softdrinks und frisches Obst. Ein Mittagessen ist nicht enthalten; bringen Sie für den langen Tag am besten eigene Snacks mit.",
            "Einige Inseln bzw. Nationalparks verlangen eine Eintrittsgebühr; sie ist nicht im Tourpreis enthalten und wird vor Ort bei den Rangern bezahlt. Den Hintergrund erklärt unser Artikel zu den Nationalpark-Gebühren in Krabi.",
          ],
          en: [
            "Drinking water, soft drinks and fresh fruit are on board. Lunch is not included; for a long day it is best to bring your own snacks.",
            "Some islands or national parks charge an entrance fee; it is not included in the tour price and is paid on site to the rangers. Our article on national park fees in Krabi explains the background.",
          ],
        },
        list: {
          de: [
            "Wasserschuhe für die Sandbank und steinige Einstiege",
            "Hut, UV-Shirt und riffschonende Sonnencreme, denn auf der Sandbank gibt es keinen Schatten",
            "Wasserdichte Tasche für Handy und Kamera",
            "Bargeld für mögliche Eintrittsgebühren vor Ort",
          ],
          en: [
            "Water shoes for the sandbar and stony entry points",
            "A hat, rash guard and reef-safe sunscreen, because there is no shade on the sandbar",
            "A dry bag for phone and camera",
            "Cash for any entrance fees on site",
          ],
        },
      },
    ],
    faq: [
      {
        q: {
          de: "Welche Inseln gehören zu einer 9 Islands Tour in Krabi?",
          en: "Which islands are part of a Krabi 9 Islands tour?",
        },
        a: {
          de: "Meist eine Kombination aus der Hong-Gruppe und den 4 Islands; die genaue Zählung unterscheidet sich je nach Anbieter. Unsere Kombi hält an der Hong-Lagune, Koh Pakbia, der Tup-Sandbank, Chicken Island, Koh Poda und der Phra Nang Cave.",
          en: "Usually a combination of the Hong group and the 4 Islands; the exact count differs between operators. Our combo stops at Hong Lagoon, Koh Pakbia, the Tup sandbar, Chicken Island, Koh Poda and Phra Nang Cave.",
        },
      },
      {
        q: {
          de: "Kann man Hong Island und die 4 Islands an einem Tag besuchen?",
          en: "Can you visit Hong Island and the 4 Islands in one day?",
        },
        a: {
          de: "Ja, mit unserer privaten Kombi 4 Islands + Hong Island von 09:00 bis 17:00 Uhr. Die Aufenthalte sind kürzer als bei einer einzelnen Inselgruppe.",
          en: "Yes, with our private 4 Islands + Hong Island combo from 9 am to 5 pm. The stays are shorter than with a single island group.",
        },
      },
      {
        q: {
          de: "Was kostet eine private Hong Island und 4 Islands Tour?",
          en: "How much does a private Hong Island and 4 Islands tour cost?",
        },
        a: {
          de: `Bei uns ${tourPriceText("4-islands-hong", "de")} THB pro Boot für bis zu 12 Gäste. Mögliche Eintrittsgebühren vor Ort kommen hinzu; die Sunset-Verlängerung bis 19:00 Uhr kostet ${tourPriceText("sunset-extension", "de")} THB pro Boot.`,
          en: `With us ${tourPriceText("4-islands-hong", "en")} THB per boat for up to 12 guests. Any entrance fees on site come on top; the sunset extension until 7 pm costs ${tourPriceText("sunset-extension", "en")} THB per boat.`,
        },
      },
      {
        q: {
          de: "Klappen Tup-Sandbank und Hong-Lagune am selben Tag?",
          en: "Do the Tup sandbar and the Hong lagoon work on the same day?",
        },
        a: {
          de: "Meist ja, weil zwischen Niedrig- und Hochwasser grob sechs Stunden liegen. Die Sandbank braucht Ebbe, die Lagune eher höheres Wasser. Der Kapitän legt die Reihenfolge nach dem Wasserstand Ihres Tages; ein perfektes Timing lässt sich nicht für jedes Datum garantieren.",
          en: "Usually yes, because roughly six hours lie between low and high water. The sandbar needs low tide, the lagoon rather higher water. The captain sets the order according to the water level on your day; perfect timing cannot be guaranteed for every date.",
        },
      },
      {
        q: {
          de: "Ist eine 9 Islands Tour mit Kindern machbar?",
          en: "Is a 9 Islands tour doable with children?",
        },
        a: {
          de: "Ja, aber mit kleinen Kindern ist die 4 Islands Tour mit weniger Stopps und längeren Pausen oft entspannter. Die Tup-Sandbank ist flach, trotzdem zählen Wasserschuhe, Sonnenschutz und ein Blick auf die steigende Flut.",
          en: "Yes, but with small children the 4 Islands Tour with fewer stops and longer breaks is often more relaxed. The Tup sandbar is shallow, but water shoes, sun protection and an eye on the rising tide matter.",
        },
      },
    ],
    related: ["krabi-tides-guide", "hong-island-krabi", "4-islands-krabi-names-map-sandbar-timing", "hong-island-vs-4-islands-vs-phi-phi"],
    tourIds: ["4-islands-hong", "hong-island", "4-islands"],
    image: IMG.hong,
  },

  /* ───────────── 2. Bamboo Island Krabi ───────────── */
  {
    slug: "bamboo-island-krabi",
    category: "island",
    short: { de: "Bamboo Island", en: "Bamboo Island" },
    primaryKeyword: "Bamboo Island Krabi",
    keywords: [
      "Bamboo Island Krabi",
      "Bootstour Phi Phi Maya Bay Bamboo Island",
      "Bamboo Island ab Krabi",
      "Bamboo Island Phi Phi",
      "Bamboo Island Schnorcheln",
      "Krabi Bamboo Island tour",
      "Bamboo Island from Krabi",
      "Phi Phi Maya Bay Bamboo Island tour from Krabi",
      "Bamboo Island private catamaran",
      "Koh Mai Phai",
    ],
    title: {
      de: "Bamboo Island Krabi: Bootstour mit Phi Phi & Maya Bay",
      en: "Bamboo Island Krabi: Phi Phi & Maya Bay Boat Tour",
    },
    metaDescription: {
      de: "Bamboo Island ab Krabi: Lage bei Phi Phi, weißer Strand, Schnorcheln, Strandpause und wie Sie Maya Bay, Pileh-Lagune und Bamboo Island privat verbinden.",
      en: "Bamboo Island from Krabi: where it lies near Phi Phi, its white beach, snorkelling, a beach break and how to combine it with Maya Bay on a private tour.",
    },
    h1: {
      de: "Bamboo Island Krabi: weißer Strand bei Phi Phi – und wie Sie ihn mit Maya Bay verbinden",
      en: "Bamboo Island Krabi: a white beach near Phi Phi – and how to combine it with Maya Bay",
    },
    intro: {
      de: "Bamboo Island ist der entspannte Gegenpol zu einem Phi-Phi-Tag voller großer Namen. Nach Maya Bay, der Pileh-Lagune und der Viking Cave wartet hier ein weißer Strand mit flachem Wasser, an dem Sie schwimmen, schnorcheln und Mittagspause machen. Wer „Bamboo Island Krabi“ sucht, meint meist genau diese Kombination: eine Bootstour ab Ao Nang mit Phi Phi, Maya Bay und Bamboo Island an einem Tag. Dieser Guide erklärt, wo Bamboo Island liegt, was Sie dort erwartet, wie die Insel in unsere private Phi Phi Island Tour mit dem Katamaran passt, was Sie zur Pause am Strand wissen sollten und welche Regeln rund um Maya Bay gelten. Wir halten uns dabei an das, was wir sicher wissen: Wie voll ein Strand ist und wie das Wasser aussieht, ändert sich mit Tag, Wetter und Saison.",
      en: "Bamboo Island is the relaxed counterpart to a Phi Phi day full of big names. After Maya Bay, Pileh Lagoon and Viking Cave, a white beach with shallow water awaits, where you swim, snorkel and take a lunch break. Anyone searching for “Bamboo Island Krabi” usually means exactly this combination: a boat tour from Ao Nang with Phi Phi, Maya Bay and Bamboo Island in one day. This guide explains where Bamboo Island lies, what to expect there, how the island fits into our private Phi Phi Island Tour by catamaran, what to know about the beach break and which rules apply around Maya Bay. We stick to what we know for sure: how busy a beach is and how the water looks change with the day, the weather and the season.",
    },
    sections: [
      {
        id: "where-is-bamboo-island",
        h2: {
          de: "Wo liegt Bamboo Island? Lage ab Krabi",
          en: "Where is Bamboo Island? Location from Krabi",
        },
        body: {
          de: [
            "Bamboo Island, auf Thai Koh Mai Phai, ist eine kleine Insel der Phi-Phi-Gruppe. Die Gruppe besteht aus der bewohnten Hauptinsel Phi Phi Don mit Hotels, Restaurants und dem Hafen Ton Sai, der unbewohnten, felsigen Phi Phi Leh mit Maya Bay, Pileh Lagoon und Viking Cave sowie kleineren Inseln wie Bamboo Island und Mosquito Island im Norden.",
            "Das Gebiet gehört zum Nationalpark Hat Noppharat Thara–Mu Ko Phi Phi. Von Ao Nang aus fahren Sie mit dem Speedboat bei ruhiger See etwa 45 bis 60 Minuten bis Phi Phi. Bamboo Island ist also kein Ziel für einen kurzen Nachmittag, sondern Teil eines Tagesausflugs, bei dem sich die Fahrt lohnt, weil Sie mehrere Highlights verbinden.",
            "Wer nach Bamboo Island ab Krabi sucht, landet deshalb fast immer bei einer Phi-Phi-Tour. Eine Fähre zu den großen Häfen bringt Sie nicht direkt an diesen Strand; dafür brauchen Sie ein Boot, das dort anlegt.",
          ],
          en: [
            "Bamboo Island, Koh Mai Phai in Thai, is a small island of the Phi Phi group. The group consists of the inhabited main island of Phi Phi Don with hotels, restaurants and Ton Sai pier, the uninhabited, rocky Phi Phi Leh with Maya Bay, Pileh Lagoon and Viking Cave, and smaller islands such as Bamboo Island and Mosquito Island to the north.",
            "The area belongs to Hat Noppharat Thara–Mu Ko Phi Phi National Park. From Ao Nang the speedboat ride to Phi Phi takes about 45 to 60 minutes in calm seas. Bamboo Island is therefore not a destination for a short afternoon but part of a day trip, where the ride is worthwhile because you combine several highlights.",
            "That is why anyone looking for Bamboo Island from Krabi almost always ends up with a Phi Phi tour. A ferry to the big piers does not take you straight to this beach; for that you need a boat that stops there.",
          ],
        },
      },
      {
        id: "what-to-expect",
        h2: {
          de: "Was Sie auf Bamboo Island erwartet",
          en: "What to expect on Bamboo Island",
        },
        body: {
          de: [
            "Bamboo Island ist vor allem ein Strandstopp. Statt hoher Felswände wie an Phi Phi Leh erwartet Sie ein weißer Sandstrand mit flachem Wasser, in dem sich gut baden lässt, auch für Kinder, die noch nicht sicher schwimmen, solange ein Erwachsener dabei ist. Schatten finden Sie unter den Bäumen im Inselinneren, nicht direkt am Wasser.",
            "Zum Schnorcheln eignen sich die Bereiche rund um die Insel, an denen das flache Wasser in tieferes Riff übergeht. Was Sie dort sehen, hängt von Sicht, Wetter und Glück ab; versprechen können wir einzelne Tiere nicht. Schnorchel-Ausrüstung stellen wir kostenlos, bitte kreuzen Sie sie bei der Buchung an.",
          ],
          en: [
            "Bamboo Island is above all a beach stop. Instead of high cliffs as at Phi Phi Leh, you find a white sand beach with shallow water that is good for swimming, also for children who cannot yet swim confidently, as long as an adult is with them. Shade is under the trees inland, not directly by the water.",
            "For snorkelling, the areas around the island where shallow water drops into deeper reef are a good choice. What you see there depends on visibility, weather and luck; we cannot promise particular animals. We provide snorkel gear free of charge, please tick it when booking.",
          ],
        },
        list: {
          de: [
            "Weißer Sandstrand mit flachem Wasser zum Baden",
            "Schnorcheln dort, wo das flache Wasser in tieferes Riff übergeht",
            "Schatten unter den Bäumen im Inselinneren",
            "Ruhiger Ausgleich nach den Felslandschaften von Phi Phi Leh",
          ],
          en: [
            "White sand beach with shallow water for swimming",
            "Snorkelling where the shallow water drops into deeper reef",
            "Shade under the trees inland",
            "A calm counterpart to the rock scenery of Phi Phi Leh",
          ],
        },
      },
      {
        id: "phi-phi-maya-bay-bamboo-island-tour",
        h2: {
          de: "Bootstour Phi Phi, Maya Bay und Bamboo Island an einem Tag",
          en: "Phi Phi, Maya Bay and Bamboo Island boat tour in one day",
        },
        body: {
          de: [
            "Unsere private Phi Phi Island Tour mit dem Katamaran verbindet genau diese Ziele. Wir fahren um 09:00 Uhr ab Ao Nang oder Krabi Town los, besuchen Maya Bay, schwimmen in der türkisfarbenen Pileh-Lagune, fahren an der Viking Cave vorbei und machen Pause am weißen Strand von Bamboo Island. Um 17:00 Uhr sind Sie zurück.",
            "Die Reihenfolge passt der Kapitän dem Andrang des Tages an; Maya Bay, wo die Uhrzeit am meisten zählt, kommt oft zuerst. Bamboo Island als Strandstopp passt gut ans Ende, wenn Sie nach Lagune und Felsen einfach im Wasser liegen und essen möchten. Die Tabelle zeigt, was Sie an jedem Stopp tun können.",
            `Der Preis liegt bei ${tourPriceText("phi-phi", "de")} THB pro Boot für bis zu 12 Gäste, nicht pro Person. Im Preis enthalten sind laut Leistungsliste der private Power-Katamaran mit Kapitän, Zeit zum Schnorcheln, Schwimmen und Entspannen, Schnorchelausrüstung und Schwimmwesten, Trinkwasser, Softdrinks und frisches Obst. Wer Phi Phi mit einer zweiten Inselgruppe verbinden möchte, wählt die Kombi 4 Islands + Phi Phi (${tourPriceText("4-islands-phi-phi", "de")} THB) oder Phi Phi + Hong Island (${tourPriceText("phi-phi-hong", "de")} THB).`,
          ],
          en: [
            "Our private Phi Phi Island Tour by catamaran combines exactly these destinations. We leave Ao Nang or Krabi Town at 9 am, visit Maya Bay, swim in turquoise Pileh Lagoon, pass Viking Cave and take a break on Bamboo Island’s white beach. You are back at 5 pm.",
            "The captain adapts the order to the day’s crowds; Maya Bay, where timing matters most, often comes first. Bamboo Island as a beach stop fits well at the end, when after the lagoon and the cliffs you simply want to lie in the water and eat. The table shows what you can do at each stop.",
            `The price is ${tourPriceText("phi-phi", "en")} THB per boat for up to 12 guests, not per person. According to the inclusion list it covers the private power catamaran with captain, time to snorkel, swim and relax, snorkel gear and life jackets, drinking water, soft drinks and fresh fruit. If you want to combine Phi Phi with a second island group, choose the 4 Islands + Phi Phi combo (${tourPriceText("4-islands-phi-phi", "en")} THB) or Phi Phi + Hong Island (${tourPriceText("phi-phi-hong", "en")} THB).`,
          ],
        },
        table: {
          caption: {
            de: "Die Stopps der Phi Phi Island Tour im Überblick",
            en: "The stops of the Phi Phi Island Tour at a glance",
          },
          head: [
            { de: "Stopp", en: "Stop" },
            { de: "Was es ist", en: "What it is" },
            { de: "Baden?", en: "Swimming?" },
            { de: "Gut zu wissen", en: "Good to know" },
          ],
          rows: [
            [
              { de: "Maya Bay", en: "Maya Bay" },
              { de: "Ikonische Bucht an Phi Phi Leh, Besuch über einen Steg auf der Rückseite", en: "Iconic bay on Phi Phi Leh, visited via a jetty on the back side" },
              { de: "Nein, Schwimmen ist seit der Wiedereröffnung nicht erlaubt", en: "No, swimming has not been allowed since the reopening" },
              { de: "Jährliche Schließung während des Südwestmonsuns, zuletzt 1. Aug. bis 30. Sep.", en: "Annual closure during the southwest monsoon, most recently 1 Aug to 30 Sep" },
            ],
            [
              { de: "Pileh-Lagune", en: "Pileh Lagoon" },
              { de: "Smaragdgrünes Becken zwischen Felswänden", en: "Emerald basin between cliffs" },
              { de: "Ja, direkt vom Boot, sofern die Parkregeln es erlauben", en: "Yes, straight off the boat, as far as the park rules allow" },
              { de: "Früh am Tag am ruhigsten", en: "Calmest early in the day" },
            ],
            [
              { de: "Viking Cave", en: "Viking Cave" },
              { de: "Höhle an Phi Phi Leh", en: "Cave on Phi Phi Leh" },
              { de: "Kein Badestopp", en: "Not a swim stop" },
              { de: "Nur von außen zu sehen, Betreten nicht erlaubt (Schwalbennester)", en: "Seen from outside only, entry not allowed (swiftlet nests)" },
            ],
            [
              { de: "Bamboo Island", en: "Bamboo Island" },
              { de: "Kleine Insel mit weißem Sandstrand", en: "Small island with a white sand beach" },
              { de: "Ja, flaches Wasser zum Baden und Schnorcheln", en: "Yes, shallow water for swimming and snorkelling" },
              { de: "Mittagspause, Schatten unter den Bäumen im Inselinneren", en: "Lunch break, shade under the trees inland" },
            ],
          ],
        },
      },
      {
        id: "lunch-on-bamboo-island",
        h2: {
          de: "Pause auf Bamboo Island: so planen Sie das Essen",
          en: "Break on Bamboo Island: how to plan your food",
        },
        body: {
          de: [
            "Die Pause am Strand von Bamboo Island ist fester Teil der Tour, ein Mittagessen ist im Tourpreis aber nicht enthalten. Trinkwasser, Softdrinks und frisches Obst sind an Bord. Für den langen Tag bringen Sie am besten eigene Snacks oder ein Lunchpaket aus Ao Nang mit.",
          ],
          en: [
            "The break on Bamboo Island’s beach is a fixed part of the tour, but lunch is not included in the tour price. Drinking water, soft drinks and fresh fruit are on board. For the long day it is best to bring your own snacks or a packed lunch from Ao Nang.",
          ],
        },
        tip: {
          de: "Nehmen Sie die Mahlzeit mit in den Schatten unter den Bäumen und lassen Sie keinen Müll zurück. Die Insel gehört zum Nationalpark, alles, was Sie mitbringen, nehmen Sie wieder mit an Bord.",
          en: "Take your meal into the shade under the trees and leave no rubbish behind. The island belongs to the national park, and everything you bring goes back on board with you.",
        },
      },
      {
        id: "maya-bay-closed-bamboo-island",
        h2: {
          de: "Maya Bay geschlossen? Was das für Bamboo Island bedeutet",
          en: "Maya Bay closed? What that means for Bamboo Island",
        },
        body: {
          de: [
            "Maya Bay schließt jedes Jahr für rund zwei Monate während des Südwestmonsuns, zuletzt vom 1. August bis 30. September, mit Wiedereröffnung am 1. Oktober. Die genauen Daten legt die Nationalparkbehörde fest und kann sie ändern; prüfen Sie den Stand für Ihr Datum vor der Buchung. Unser Artikel zu den Öffnungs- und Schließzeiten von Maya Bay hält die Details zusammen.",
            "Eine geschlossene Maya Bay muss den Phi-Phi-Tag nicht wertlos machen. Pileh-Lagune, Viking Cave von außen und Bamboo Island bleiben lohnende Ziele, und die Bucht selbst lässt sich vom Wasser aus aus der Entfernung sehen. Bedenken Sie aber: In dieser Zeit ist auch die See öfter unruhiger. Bei Sturmwarnung verschieben wir kostenlos oder erstatten 100 %.",
            "Einige Inseln bzw. Nationalparks verlangen eine Eintrittsgebühr; sie ist nicht im Tourpreis enthalten und wird vor Ort bei den Rangern bezahlt. Den Hintergrund erklärt unser Artikel zu den Nationalpark-Gebühren in Krabi.",
          ],
          en: [
            "Maya Bay closes every year for about two months during the southwest monsoon, most recently from 1 August to 30 September, reopening on 1 October. The exact dates are set by the national park authority and can change; check the status for your date before booking. Our article on Maya Bay opening and closing dates keeps the details together.",
            "A closed Maya Bay does not have to make the Phi Phi day worthless. Pileh Lagoon, Viking Cave from outside and Bamboo Island remain worthwhile destinations, and the bay itself can be seen from the water at a distance. Bear in mind, though, that the sea is more often rough at this time. With a storm warning we reschedule free of charge or refund 100%.",
            "Some islands or national parks charge an entrance fee; it is not included in the tour price and is paid on site to the rangers. Our article on national park fees in Krabi explains the background.",
          ],
        },
      },
      {
        id: "tips-for-bamboo-island",
        h2: {
          de: "Praktische Tipps für Bamboo Island und den Phi-Phi-Tag",
          en: "Practical tips for Bamboo Island and the Phi Phi day",
        },
        body: {
          de: [
            "Ein Phi-Phi-Tag ist lang und beginnt früh. Mit ein paar Vorbereitungen genießen Sie den Strandstopp am Ende deutlich mehr:",
          ],
          en: [
            "A Phi Phi day is long and starts early. With a little preparation you enjoy the beach stop at the end much more:",
          ],
        },
        list: {
          de: [
            "Riffschonende Sonnencreme, Hut und UV-Shirt für Strand und Schnorcheln",
            "Wasserdichte Tasche für die Überfahrt und das Aussteigen im flachen Wasser",
            "Wasserschuhe, falls Sie über Steine oder Korallenschutt ins Wasser gehen",
            "Bargeld für mögliche Eintrittsgebühren vor Ort",
            "Wer schnell seekrank wird: leichtes Frühstück und ein Platz im vorderen Bereich mit Blick auf den Horizont",
            "Korallen nicht berühren und nicht auf ihnen stehen; Muscheln und Korallen bleiben im Park",
          ],
          en: [
            "Reef-safe sunscreen, a hat and a rash guard for beach and snorkelling",
            "A dry bag for the crossing and for getting off in shallow water",
            "Water shoes in case you enter the water over stones or coral rubble",
            "Cash for any entrance fees on site",
            "If you get seasick easily: a light breakfast and a seat looking at the horizon",
            "Do not touch or stand on coral; shells and coral stay in the park",
          ],
        },
        tip: {
          de: "Von oben zeigt sich der Kontrast zwischen den Felsen von Phi Phi Leh und dem hellen Strand von Bamboo Island am deutlichsten. Wer eine eigene Drohne mitbringt, spricht das vorab mit uns ab; wo Drohnen erlaubt sind, richtet sich nach den Regeln vor Ort.",
          en: "From above, the contrast between the cliffs of Phi Phi Leh and the bright beach of Bamboo Island shows most clearly. If you bring your own drone, please agree it with us in advance; where drones are allowed depends on the rules on site.",
        },
      },
    ],
    faq: [
      {
        q: {
          de: "Wie komme ich von Krabi nach Bamboo Island?",
          en: "How do I get from Krabi to Bamboo Island?",
        },
        a: {
          de: "Am einfachsten mit einer Bootstour, die dort anlegt. Unsere private Phi Phi Island Tour mit dem Katamaran läuft von 09:00 bis 17:00 Uhr ab Ao Nang & Krabi Town und verbindet Maya Bay, Pileh-Lagune, Viking Cave und Bamboo Island.",
          en: "Most easily with a boat tour that stops there. Our private Phi Phi Island Tour by catamaran runs from 9 am to 5 pm from Ao Nang & Krabi Town and combines Maya Bay, Pileh Lagoon, Viking Cave and Bamboo Island.",
        },
      },
      {
        q: {
          de: "Kann man auf Bamboo Island schwimmen und schnorcheln?",
          en: "Can you swim and snorkel at Bamboo Island?",
        },
        a: {
          de: "Ja. Der weiße Strand hat flaches Wasser zum Baden, und zum Schnorcheln eignen sich die Bereiche, an denen das flache Wasser in tieferes Riff übergeht. Schnorchel-Ausrüstung ist kostenlos, bitte bei der Buchung ankreuzen.",
          en: "Yes. The white beach has shallow water for swimming, and the areas where shallow water drops into deeper reef are good for snorkelling. Snorkel gear is free, please tick it when booking.",
        },
      },
      {
        q: {
          de: "Ist das Mittagessen auf Bamboo Island im Preis enthalten?",
          en: "Is lunch on Bamboo Island included in the price?",
        },
        a: {
          de: "Nein. Trinkwasser, Softdrinks und frisches Obst sind inklusive, ein Mittagessen nicht. Bringen Sie am besten eigene Snacks oder ein Lunchpaket mit.",
          en: "No. Drinking water, soft drinks and fresh fruit are included, lunch is not. It is best to bring your own snacks or a packed lunch.",
        },
      },
      {
        q: {
          de: "Was kostet eine private Tour nach Phi Phi, Maya Bay und Bamboo Island?",
          en: "What does a private Phi Phi, Maya Bay and Bamboo Island tour cost?",
        },
        a: {
          de: `Unsere Phi Phi Island Tour kostet ${tourPriceText("phi-phi", "de")} THB pro Boot für bis zu 12 Gäste, nicht pro Person, und läuft von 09:00 bis 17:00 Uhr. Eine mögliche Eintrittsgebühr wird vor Ort bei den Rangern bezahlt und ist nicht im Tourpreis enthalten.`,
          en: `Our Phi Phi Island Tour costs ${tourPriceText("phi-phi", "en")} THB per boat for up to 12 guests, not per person, and runs from 9 am to 5 pm. Any entrance fee is paid on site to the rangers and is not included in the tour price.`,
        },
      },
      {
        q: {
          de: "Kann ich Bamboo Island besuchen, wenn Maya Bay geschlossen ist?",
          en: "Can I visit Bamboo Island when Maya Bay is closed?",
        },
        a: {
          de: "Die Schließung betrifft Maya Bay; Pileh-Lagune, Viking Cave von außen und Bamboo Island gelten weiterhin als lohnende Ziele. Ob eine Fahrt an Ihrem Datum sinnvoll ist, hängt aber auch vom Seegang ab. Wir sagen Ihnen bei der Anfrage ehrlich, wie die Lage aussieht.",
          en: "The closure affects Maya Bay; Pileh Lagoon, Viking Cave from outside and Bamboo Island remain worthwhile destinations. Whether a trip makes sense on your date also depends on the sea state, though. We tell you honestly how things look when you enquire.",
        },
      },
    ],
    related: ["phi-phi-maya-bay-early-morning", "maya-bay-open-closed-dates", "phi-phi-don-vs-phi-phi-leh", "best-snorkeling-spots-krabi"],
    tourIds: ["phi-phi", "4-islands-phi-phi", "phi-phi-hong"],
    image: IMG.bamboo,
  },
];
