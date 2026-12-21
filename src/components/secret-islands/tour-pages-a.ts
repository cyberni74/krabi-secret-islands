import type { TourPageContent } from "./tour-pages";

/**
 * Landing-page copy for the tours, part 1 (single-destination day trips + the sunset trip).
 * Facts come from TOURS (content.ts), the boat photos (BOAT_FACTS) and general, well-known place knowledge.
 * Never add prices, times, park-fee amounts or boat specs (hp, length, toilet, cabin) here – price, duration, stops and
 * inclusions are rendered from TOURS. Paragraphs in `intro` are separated by a blank line.
 */
export const TOUR_PAGES_A: Record<string, TourPageContent> = {
  "4-islands": {
    title: { de: "4 Islands Tour Krabi im privaten Katamaran", en: "4 Islands Catamaran from Ao Nang & Krabi Town" },
    description: {
      de: "4 Islands Tour privat ab Ao Nang & Krabi Town: Koh Poda, Chicken Island, Tup-Sandbank und Phra Nang im eigenen Katamaran. Bis 12 Gäste, Preis pro Boot, 9–17 Uhr.",
      en: "4 Islands Tour from Ao Nang & Krabi Town on your own catamaran: Koh Poda, Chicken Island, Tup sandbar and Phra Nang. Up to 12 guests, one price per boat, 9 am–5 pm.",
    },
    h1: { de: "4 Islands Tour: privat im Katamaran ab Ao Nang & Krabi\u00A0Town", en: "4 Islands Tour: Private Catamaran from Ao Nang & Krabi\u00A0Town" },
    intro: {
      de: "Die 4 Islands Tour ist der Klassiker vor Ao Nang: Koh Poda, Chicken Island, die Tup-Sandbank und der Strand von Phra Nang liegen nah beieinander, die Wege zwischen den Stopps sind kurz. Genau deshalb sind die vier Inseln tagsüber auch gut besucht. Mit dem privaten Katamaran ändert sich vor allem eines: Sie bestimmen, wie lange Sie bleiben und in welcher Reihenfolge wir fahren, statt einem Gruppenprogramm mit festen Zeiten zu folgen.\n\nWir starten um 9 Uhr. Am weißen Strand von Koh Poda wird gebadet, am Riff von Chicken Island geschnorchelt. Die Tup-Sandbank lohnt sich vor allem bei Ebbe, wenn ein Sandweg zwischen den Inseln aus dem Wasser auftaucht; deshalb planen wir die Route nach den Gezeiten des Tages. Zum Abschluss geht es zum Phra Nang Cave Beach mit seinen Kalksteinfelsen. Zwischen den Stopps sitzen Sie im Schatten des großen Hardtop-Dachs oder vorne auf dem offenen Vorschiff. Wasser, Softdrinks und frisches Obst sind an Bord, Schnorchelausrüstung und Schwimmwesten auch. Wer den Tag nicht um 17 Uhr beenden möchte, bucht die Sunset-Verlängerung bis 19 Uhr dazu.",
      en: "The 4 Islands Tour is the classic trip off Ao Nang: Koh Poda, Chicken Island, the Tup sandbar and Phra Nang beach sit close together, so the hops between stops are short. That is also why the four islands are busy during the day. A private catamaran changes one thing above all: you decide how long you stay and in which order we go, instead of following a group schedule with fixed times.\n\nWe leave at 9 am. You swim at Koh Poda's white beach and snorkel the reef at Chicken Island. The Tup sandbar is best at low tide, when a strip of sand rises between the islands, so we plan the route around the day's tides. We finish at Phra Nang Cave Beach and its limestone cliffs. Between stops you sit in the shade of the large hardtop roof or out on the open bow deck. Water, soft drinks and fresh fruit are on board, and so are snorkel gear and life jackets. If you would rather not end the day at 5 pm, add the sunset extension until 7 pm.",
    },
    audience: {
      de: "Für Erstbesucher in Krabi, Familien mit Kindern und Freundesgruppen bis 12 Personen, die die bekanntesten Inseln in Ruhe sehen möchten. Die kurzen Fahrstrecken machen die Tour auch für Gäste angenehm, die selten auf dem Meer sind.",
      en: "For first-time visitors to Krabi, families with children and groups of friends of up to 12 who want to see the best-known islands at an easy pace. The short distances also suit guests who rarely go to sea.",
    },
    faq: [
      {
        q: { de: "Welche Inseln besucht die 4 Islands Tour in Krabi?", en: "Which islands does the 4 Islands Tour in Krabi visit?" },
        a: {
          de: "Koh Poda, Chicken Island (Koh Kai), Koh Tup mit der Sandbank und den Phra Nang Cave Beach an der Railay-Halbinsel. Die Reihenfolge richten wir nach Gezeiten und Andrang des Tages.",
          en: "Koh Poda, Chicken Island (Koh Kai), Koh Tup with its sandbar and Phra Nang Cave Beach on the Railay peninsula. We set the order by the day's tides and crowds.",
        },
      },
      {
        q: { de: "Kann man immer über die Tup-Sandbank laufen?", en: "Can you always walk across the Tup sandbar?" },
        a: {
          de: "Nein, nur bei Ebbe. Bei Flut liegt die Sandbank unter Wasser. Wir planen den Stopp deshalb möglichst in die Zeit mit niedrigem Wasserstand; garantieren lässt sich das je nach Gezeitenkalender nicht an jedem Tag.",
          en: "No, only at low tide. At high tide the sandbar is under water, so we try to time the stop for low water; depending on the tide table that cannot be guaranteed every day.",
        },
      },
      {
        q: { de: "Ist die 4 Islands Tour für Kinder geeignet?", en: "Is the 4 Islands Tour suitable for children?" },
        a: {
          de: "Ja. Die Strecken sind kurz, der Katamaran liegt dank zwei Rümpfen ruhig im Wasser, und Schwimmwesten sind an Bord. Bitte geben Sie bei der Anfrage an, wenn Sie Westen in Kindergrößen brauchen.",
          en: "Yes. The distances are short, the catamaran sits steadily thanks to its two hulls, and life jackets are on board. Please mention in your request if you need children's sizes.",
        },
      },
      {
        q: { de: "Was ist der Unterschied zur 4 Islands Sunset Tour?", en: "How is it different from the 4 Islands Sunset Tour?" },
        a: {
          de: "Die Ganztagestour (9–17 Uhr) besucht alle vier Stopps mit viel Zeit zum Schnorcheln. Die Sunset Tour dauert drei Stunden am Abend, mit Badestopp an Koh Poda und dem Sonnenuntergang vor Phra Nang.",
          en: "The full-day trip (9 am–5 pm) visits all four stops with plenty of snorkelling time. The sunset trip lasts three hours in the evening, with a swim stop at Koh Poda and the sunset off Phra Nang.",
        },
      },
    ],
    related: ["4-islands-sunset", "4-islands-hong", "4-islands-phi-phi"],
    figure: {
      src: "/images/ao-nang-boat-tour-karte-4-islands-krabi-poda-chicken-tup-phra-nang.webp",
      width: 1536,
      height: 1024,
      alt: {
        de: "Karte der 4 Islands bei Ao Nang, Krabi: Startpunkt Ao Nang oder Krabi Town, Chicken Island, Tup Island, Koh Poda und Phra Nang Beach/Railay mit Beispielroute und ungefähren Fahrzeiten",
        en: "Map of the 4 Islands near Ao Nang, Krabi: starting point Ao Nang or Krabi Town, Chicken Island, Tup Island, Koh Poda and Phra Nang Beach/Railay with an example route and approximate travel times",
      },
      caption: {
        de: "Die 4 Islands bei Ao Nang mit Beispielroute. Fahrzeiten sind ungefähre Richtwerte, die Reihenfolge richtet sich nach Seegang und Gezeiten.",
        en: "The 4 Islands near Ao Nang with an example route. Travel times are rough guides, and the order depends on sea conditions and tides (map labels in German).",
      },
    },
  },

  "4-islands-sunset": {
    title: { de: "Sunset Tour Krabi: 4 Islands im Katamaran", en: "Sunset Tour Krabi: 4 Islands by Private Catamaran, 5–8 pm" },
    description: {
      de: "Sunset Tour Krabi im privaten Katamaran: 17–20 Uhr ab Ao Nang & Krabi Town, Badestopp an Koh Poda, Sonnenuntergang vor Phra Nang. Bis 12 Gäste, ein Preis pro Boot.",
      en: "Sunset Tour Krabi on a private catamaran: 5–8 pm from Ao Nang & Krabi Town, a swim at Koh Poda and the sunset off Phra Nang. Up to 12 guests, one price for the whole boat.",
    },
    h1: { de: "Sunset Tour Krabi: 4 Islands am Abend im privaten Katamaran", en: "Sunset Tour Krabi: the 4 Islands at Dusk by Private Catamaran" },
    intro: {
      de: "Am späten Nachmittag wird es vor Ao Nang ruhiger: Viele Tagesboote sind dann auf dem Rückweg, das Licht wird weich und die Kalksteinfelsen färben sich warm. Genau dann startet unsere Sunset Tour. Um 17 Uhr legen wir ab, nach drei Stunden sind Sie gegen 20 Uhr zurück, also nach Einbruch der Dunkelheit.\n\nDer erste Stopp ist Koh Poda zum Baden und Schnorcheln, solange es hell ist. Danach fahren wir an Chicken Island vorbei in die Phra-Nang-Bucht und erleben dort den Sonnenuntergang vor den Felsen. Die genaue Uhrzeit des Sonnenuntergangs hängt von der Jahreszeit ab, in Krabi liegt sie in der Regel zwischen 18 und 19 Uhr. Auf dem Katamaran haben Sie Platz: gepolsterte Sitzbänke unter dem Hardtop-Dach, eine Lounge mit Tisch im Heck und das offene Vorschiff für Fotos. Wasser, Softdrinks und frisches Obst sind inklusive, ebenso Schnorchelausrüstung und Schwimmwesten. Die Sunset Tour ist unsere kürzeste und günstigste Tour und passt gut auf den Anreisetag oder ans Ende einer Reise, wenn für einen ganzen Tag auf dem Meer keine Zeit mehr bleibt.",
      en: "Late in the afternoon things calm down off Ao Nang: many day boats are heading back, the light softens and the limestone cliffs turn warm. That is when our sunset tour sets off. We leave at 5 pm and you are back around 8 pm, after dark.\n\nThe first stop is Koh Poda for a swim and snorkel while it is still light. Then we pass Chicken Island into Phra Nang Bay and watch the sunset in front of the cliffs. The exact time of sunset depends on the season; in Krabi it is usually between 6 and 7 pm. On the catamaran you have room to spread out: cushioned bench seats under the hardtop roof, a lounge with a table at the stern and the open bow deck for photos. Water, soft drinks and fresh fruit are included, as are snorkel gear and life jackets. The sunset tour is our shortest and best-value trip and fits well on arrival day or at the end of a holiday, when there is no time left for a full day at sea.",
    },
    audience: {
      de: "Für Paare, Familien und Gruppen bis 12 Personen, die einen entspannten Abend auf dem Wasser möchten, ohne einen ganzen Tag einzuplanen. Auch eine gute Wahl für Geburtstage oder einen Jahrestag in kleiner Runde.",
      en: "For couples, families and groups of up to 12 who want a relaxed evening on the water without committing a full day. Also a good choice for a birthday or anniversary with your own people.",
    },
    faq: [
      {
        q: { de: "Wann ist der Sonnenuntergang in Krabi?", en: "What time is sunset in Krabi?" },
        a: {
          de: "Je nach Jahreszeit in der Regel zwischen 18 und 19 Uhr. Die Tour von 17 bis 20 Uhr deckt den Sonnenuntergang das ganze Jahr ab; bei dichter Bewölkung fällt er natürlich weniger farbig aus.",
          en: "Usually between 6 and 7 pm, depending on the season. The 5–8 pm tour covers sunset all year round; with heavy cloud it is naturally less colourful.",
        },
      },
      {
        q: { de: "Kann man bei der Sunset Tour baden?", en: "Can you swim on the sunset tour?" },
        a: {
          de: "Ja, der Badestopp an Koh Poda liegt am Anfang der Tour, solange es hell ist. Schnorchelausrüstung und Schwimmwesten sind an Bord.",
          en: "Yes, the swim stop at Koh Poda comes at the start of the tour while it is still light. Snorkel gear and life jackets are on board.",
        },
      },
      {
        q: { de: "Lohnt sich die Sunset Tour statt einer Ganztagestour?", en: "Is the sunset tour worth it instead of a full-day trip?" },
        a: {
          de: "Wenn Sie wenig Zeit haben, ja: Sie sehen Koh Poda, Chicken Island und Phra Nang im schönsten Licht. Für die Tup-Sandbank und mehr Zeit im Wasser ist die 4 Islands Tour am Tag besser – oder Sie buchen eine Ganztagestour mit Sunset-Verlängerung bis 19 Uhr.",
          en: "If you are short on time, yes: you see Koh Poda, Chicken Island and Phra Nang in the best light. For the Tup sandbar and more time in the water the daytime 4 Islands Tour is better – or book a full-day trip with the sunset extension until 7 pm.",
        },
      },
    ],
    related: ["4-islands", "4-islands-hong", "hong-island"],
    figure: {
      src: "/images/private-catamaran-krabi-lounge-fruit.webp",
      width: 1086,
      height: 1448,
      alt: {
        de: "Lounge im Heck des privaten Katamarans: Tisch mit Obstkorb, gepolsterte schwarze Sitzbänke unter dem Hardtop-Dach, dahinter Kalksteinfelsen bei Krabi",
        en: "Rear lounge of the private catamaran: a table with a fruit basket and cushioned black bench seats under the hardtop roof, limestone cliffs near Krabi behind",
      },
      caption: {
        de: "Die Lounge im Heck: Tisch, gepolsterte Bänke und Schatten unter dem Hardtop-Dach.",
        en: "The rear lounge: a table, cushioned benches and shade under the hardtop roof.",
      },
    },
  },

  "hong-island": {
    title: { de: "Hong Island Tour Krabi im privaten Katamaran", en: "Hong Island Catamaran from Ao Nang & Krabi Town" },
    description: {
      de: "Hong Island Tour ab Ao Nang & Krabi Town im privaten Katamaran: Lagune von Koh Hong, Hong Beach, Koh Lao Lading und Koh Pakbia. Bis 12 Gäste, Preis pro Boot, 9–17 Uhr.",
      en: "Hong Island Tour from Ao Nang & Krabi Town on a private catamaran: Koh Hong Lagoon, Hong Beach, Koh Lao Lading and Koh Pakbia. Up to 12 guests, price per boat, 9 am–5 pm.",
    },
    h1: { de: "Hong Island Tour: Lagune und Buchten privat ab Krabi", en: "Hong Island Tour: Lagoon and Bays Privately from Krabi" },
    intro: {
      de: "Koh Hong liegt nördlich von Ao Nang im Than Bok Khorani Nationalpark und ist vor allem für seine Lagune bekannt: ein Becken aus smaragdgrünem Wasser, rundum eingeschlossen von senkrechten, bewachsenen Kalksteinwänden. Wie weit man hineinfahren kann, hängt vom Wasserstand ab; bei Flut ist die Lagune am schönsten. Wir planen den Tag deshalb nach den Gezeiten.\n\nNach der Lagune geht es zum Hong Beach, einem geschützten Strand mit klarem Wasser zum Schwimmen und Schnorcheln. Weitere Stopps sind die kleine Bucht von Koh Lao Lading und Koh Pakbia mit ihren zwei Sandstränden. Die Hong Island Tour ist eine Ganztagestour von 9 bis 17 Uhr – genug Zeit, um an jedem Stopp zu bleiben, solange es Ihnen gefällt, und auf dem Rückweg im Schatten des Hardtop-Dachs zu entspannen. Der Katamaran fährt mit zwei Rümpfen ruhig und stabil, Platz ist für bis zu 12 Gäste. Inklusive sind Trinkwasser, Softdrinks, frisches Obst, Schnorchelausrüstung und Schwimmwesten; die Eintrittsgebühr des Nationalparks zahlen Sie vor Ort.",
      en: "Koh Hong lies north of Ao Nang in Than Bok Khorani National Park and is best known for its lagoon: a basin of emerald water enclosed on all sides by sheer, jungle-covered limestone walls. How far boats can go in depends on the water level; the lagoon is at its best at high tide, so we plan the day around the tides.\n\nAfter the lagoon we head to Hong Beach, a sheltered beach with clear water for swimming and snorkelling. Further stops are the small cove of Koh Lao Lading and Koh Pakbia with its two sandy beaches. The Hong Island Tour is a full-day trip from 9 am to 5 pm – enough time to stay at each stop as long as you like and to relax in the shade of the hardtop roof on the way back. With its two hulls the catamaran runs calmly and steadily, with room for up to 12 guests. Drinking water, soft drinks, fresh fruit, snorkel gear and life jackets are included; you pay the national park entrance fee on site.",
    },
    audience: {
      de: "Für alle, die Krabis Kalksteinlandschaft von ihrer spektakulärsten Seite sehen möchten, für Schnorchel-Einsteiger und Familien. Wer die 4 Islands schon kennt, findet hier die ruhigere, grünere Alternative.",
      en: "For anyone who wants to see Krabi's limestone scenery at its most dramatic, for beginner snorkellers and families. If you already know the 4 Islands, this is the quieter, greener alternative.",
    },
    faq: [
      {
        q: { de: "Kann man in die Hong-Lagune hineinfahren?", en: "Can you go inside the Hong Lagoon?" },
        a: {
          de: "Das hängt vom Wasserstand ab. Bei Flut ist die Lagune am besten erreichbar, bei sehr niedrigem Wasser nur eingeschränkt. Wir legen den Lagunen-Stopp deshalb nach dem Gezeitenkalender des Tages.",
          en: "That depends on the water level. The lagoon is easiest to reach at high tide and only partly accessible at very low water, so we time the lagoon stop by the day's tide table.",
        },
      },
      {
        q: { de: "Wie weit ist Hong Island von Ao Nang entfernt?", en: "How far is Hong Island from Ao Nang?" },
        a: {
          de: "Koh Hong liegt nördlich von Ao Nang in der Bucht vor der Küste der Provinz Krabi. Die Überfahrt ist deutlich kürzer als nach Phi Phi und führt durch eher geschütztes Wasser.",
          en: "Koh Hong lies north of Ao Nang in the bay off the coast of Krabi province. The crossing is much shorter than to Phi Phi and runs through fairly sheltered water.",
        },
      },
      {
        q: { de: "Ist der Nationalpark-Eintritt im Preis enthalten?", en: "Is the national park entrance fee included?" },
        a: {
          de: "Nein. Koh Hong gehört zum Than Bok Khorani Nationalpark; die Eintrittsgebühr wird vor Ort bezahlt. Die aktuelle Höhe legt der Nationalpark fest.",
          en: "No. Koh Hong belongs to Than Bok Khorani National Park and the entrance fee is paid on site. The current amount is set by the park.",
        },
      },
    ],
    related: ["4-islands-hong", "james-bond-hong", "phi-phi-hong"],
    figure: {
      src: "/images/koh-hong-island-private-tour.webp",
      width: 1080,
      height: 1312,
      alt: {
        de: "Luftaufnahme von Koh Hong bei Krabi: türkises Wasser, weißer Sandstrand und Kalksteinfelsen",
        en: "Aerial view of Koh Hong near Krabi: turquoise water, a white sand beach and limestone cliffs",
      },
      caption: {
        de: "Koh Hong von oben: Strand, flaches Wasser und die Kalksteinfelsen rund um die Lagune.",
        en: "Koh Hong from above: the beach, shallow water and the limestone cliffs around the lagoon.",
      },
    },
  },

  "phi-phi": {
    title: { de: "Phi Phi Tour ab Krabi im privaten Katamaran", en: "Phi Phi Tour from Krabi by Private Catamaran, up to 12" },
    description: {
      de: "Phi Phi Tour ab Ao Nang & Krabi Town im privaten Katamaran: Maya Bay, Pileh-Lagune, Viking Cave und Bamboo Island. Bis 12 Gäste, Preis pro Boot, 9–17 Uhr.",
      en: "Phi Phi Tour from Ao Nang & Krabi Town on a private catamaran: Maya Bay, Pileh Lagoon, Viking Cave and Bamboo Island. Up to 12 guests, price per boat, 9 am–5 pm.",
    },
    h1: { de: "Phi Phi Tour ab Krabi: Maya Bay und Pileh-Lagune privat", en: "Phi Phi Tour from Krabi: Maya Bay and Pileh Lagoon, Private" },
    intro: {
      de: "Die Phi-Phi-Inseln liegen südwestlich von Ao Nang in der offenen Andamanensee, die Überfahrt ist länger als zu den Inseln vor der Küste. Hier spielt der Katamaran seine Stärke aus: Zwei Rümpfe liegen ruhiger im Wasser als ein schmales Einrumpfboot, und unter dem großen Hardtop-Dach sitzen Sie unterwegs im Schatten.\n\nAuf Phi Phi Leh besuchen wir Maya Bay, die durch den Film „The Beach“ berühmt wurde. Seit der Wiedereröffnung gelten strenge Regeln: Boote ankern nicht mehr in der Bucht, der Strand wird in der Regel über einen Steg auf der Rückseite der Insel erreicht, und Baden ist dort nicht erlaubt. Außerdem wird Maya Bay in der Regel jedes Jahr für einige Wochen zur Erholung geschlossen. Zum Schwimmen fahren wir in die türkise Pileh-Lagune zwischen hohen Felswänden, vorbei an der Viking Cave, die man nur vom Boot aus sieht. Danach gibt es eine Strandpause auf Bamboo Island mit weißem Sand und flachem Wasser. Weil keine fremden Gäste an Bord sind, passen wir die Reihenfolge an den Andrang an. Abfahrt ist um 9 Uhr, zurück sind Sie um 17 Uhr – oder um 19 Uhr mit der Sunset-Verlängerung.",
      en: "The Phi Phi islands lie south-west of Ao Nang in the open Andaman Sea, and the crossing is longer than to the islands off the coast. This is where the catamaran shows its strength: two hulls sit more steadily in the water than a narrow monohull, and you travel in the shade of the large hardtop roof.\n\nOn Phi Phi Leh we visit Maya Bay, made famous by the film “The Beach”. Since it reopened, strict rules apply: boats no longer anchor in the bay, the beach is usually reached via a jetty on the back of the island, and swimming there is not allowed. Maya Bay is also usually closed for a few weeks each year to recover. For a swim we head into turquoise Pileh Lagoon between towering rock walls, passing Viking Cave, which can only be seen from the boat. Then comes a beach break on Bamboo Island with white sand and shallow water. With no other guests on board, we adapt the order to the crowds. Departure is at 9 am and you are back at 5 pm – or at 7 pm with the sunset extension.",
    },
    audience: {
      de: "Für alle, die Phi Phi ohne vollen Ausflugsdampfer oder Gruppen-Speedboot erleben möchten: Paare, Familien und Freundesgruppen bis 12 Personen. Wer leicht seekrank wird, profitiert von der ruhigen Lage des Katamarans.",
      en: "For anyone who wants to see Phi Phi without a packed ferry or group speedboat: couples, families and groups of friends of up to 12. If you are prone to seasickness, the catamaran's steadiness helps.",
    },
    faq: [
      {
        q: { de: "Kann man in Maya Bay baden?", en: "Can you swim at Maya Bay?" },
        a: {
          de: "Nein. Seit der Wiedereröffnung ist Baden in Maya Bay nicht erlaubt, Sie können den Strand aber besuchen. Zum Schwimmen fahren wir in die Pileh-Lagune und nach Bamboo Island.",
          en: "No. Since it reopened, swimming at Maya Bay is not allowed, but you can visit the beach. For swimming we go to Pileh Lagoon and Bamboo Island.",
        },
      },
      {
        q: { de: "Ist Maya Bay das ganze Jahr geöffnet?", en: "Is Maya Bay open all year?" },
        a: {
          de: "Nicht immer: Der Nationalpark schließt Maya Bay in der Regel jedes Jahr für einige Wochen, meist in der Regenzeit. Ist die Bucht geschlossen, fahren wir andere Stopps rund um Phi Phi an – das sagen wir Ihnen vor der Buchung.",
          en: "Not always: the national park usually closes Maya Bay for a few weeks each year, mostly in the rainy season. If it is closed, we visit other stops around Phi Phi – and we tell you before you book.",
        },
      },
      {
        q: { de: "Ist die Überfahrt nach Phi Phi ruppig?", en: "Is the crossing to Phi Phi rough?" },
        a: {
          de: "Das hängt vom Wetter ab. Der Weg führt über offenes Meer; der Katamaran liegt dank zwei Rümpfen ruhiger als viele Einrumpfboote. Bei zu starkem Seegang verschieben wir die Tour lieber.",
          en: "That depends on the weather. The route crosses open sea; thanks to its two hulls the catamaran is steadier than many monohulls. If the sea is too rough, we would rather move the trip.",
        },
      },
      {
        q: { de: "Kann ich Phi Phi mit den 4 Islands kombinieren?", en: "Can I combine Phi Phi with the 4 Islands?" },
        a: {
          de: "Ja, mit der Kombi 4 Islands + Phi Phi: vormittags Phi Phi, auf dem Rückweg Badestopps an Chicken Island, Koh Poda und Phra Nang.",
          en: "Yes, with the 4 Islands + Phi Phi combo: Phi Phi in the morning, then swim stops at Chicken Island, Koh Poda and Phra Nang on the way back.",
        },
      },
    ],
    related: ["4-islands-phi-phi", "phi-phi-hong", "koh-rok-koh-ha"],
    figure: {
      src: "/images/ao-nang-boat-tour-phi-phi-maya-bay-luftaufnahme-speedboote-krabi.webp",
      width: 1920,
      height: 1439,
      alt: {
        de: "Luftaufnahme der Maya Bay auf Koh Phi Phi Leh: türkises Wasser zwischen hohen Kalksteinfelsen mit vielen Ausflugsbooten",
        en: "Aerial view of Maya Bay on Koh Phi Phi Leh: turquoise water between tall limestone cliffs with many tour boats",
      },
      caption: {
        de: "Maya Bay ist tagsüber gut besucht – mit dem privaten Katamaran passen wir die Reihenfolge der Stopps dem Andrang an.",
        en: "Maya Bay is busy during the day – on a private catamaran we adapt the order of stops to the crowds.",
      },
    },
  },

  "koh-rok-koh-ha": {
    title: { de: "Koh Rok Tour + Koh Ha: Schnorcheln ab Krabi", en: "Koh Rok Tour + Koh Ha: Private Catamaran Snorkel Trip" },
    description: {
      de: "Koh Rok Tour mit Koh Ha im privaten Katamaran ab Krabi: klare Riffe im Mu Ko Lanta Nationalpark. Bis 12 Gäste, Preis pro Boot, nur 16. Nov. bis 15. Mai.",
      en: "Koh Rok Tour with Koh Ha on a private catamaran from Krabi: clear reefs in Mu Ko Lanta National Park. Up to 12 guests, price per boat, only 16 Nov to 15 May.",
    },
    h1: { de: "Koh Rok Tour mit Koh Ha: privater Schnorcheltag ab Krabi", en: "Koh Rok Tour with Koh Ha: a Private Snorkel Day from Krabi" },
    intro: {
      de: "Koh Rok und Koh Ha liegen weit draußen im Süden, im Mu Ko Lanta Nationalpark. Diese Entfernung ist der Grund, warum viele Taucher und Schnorchler das Wasser hier zu den klarsten der Region zählen: Weit weg von Flussmündungen und Hauptrouten sind die Riffe oft in sehr gutem Zustand.\n\nKoh Ha ist eine Gruppe kleiner, steiler Kalksteininseln, an deren Felswänden Korallen und Rifffische direkt unter der Oberfläche beginnen. Koh Rok besteht aus zwei Inseln, Koh Rok Nai und Koh Rok Nok, getrennt durch einen schmalen Kanal mit hellem Sand und Korallengärten. Mit etwas Glück sehen Sie beim Schnorcheln auch Meeresschildkröten – versprechen können wir das nicht. Es ist unsere weiteste Tour; der Katamaran mit zwei Rümpfen ist für die längere Strecke über offenes Meer gut geeignet, unterwegs sitzen Sie im Schatten des Hardtop-Dachs.\n\nWichtig für die Planung: Der Nationalpark ist in der Monsunzeit geschlossen. Die Koh Rok Tour fahren wir deshalb nur vom 16. November bis 15. Mai, und auch in der Saison kann starker Seegang eine Verschiebung nötig machen. Abfahrt ist um 9 Uhr, zurück sind Sie um 17 Uhr.",
      en: "Koh Rok and Koh Ha lie far out to the south, in Mu Ko Lanta National Park. That distance is why many divers and snorkellers count the water here among the clearest in the region: far from river mouths and main routes, the reefs are often in very good condition.\n\nKoh Ha is a group of small, steep limestone islands where corals and reef fish start right below the surface along the rock walls. Koh Rok consists of two islands, Koh Rok Nai and Koh Rok Nok, separated by a narrow channel with pale sand and coral gardens. With some luck you may also see sea turtles while snorkelling – we cannot promise it. This is our longest trip; the twin-hulled catamaran suits the longer run across open sea, and you travel in the shade of the hardtop roof.\n\nImportant for planning: the national park is closed during the monsoon. We therefore run the Koh Rok Tour only from 16 November to 15 May, and even in season rough seas can make a postponement necessary. Departure is at 9 am and you are back at 5 pm.",
    },
    audience: {
      de: "Für Schnorchel-Fans und alle, die einmal das klarste Wasser vor Krabi sehen möchten, und für Gruppen bis 12 Personen, die sich den Tag auf dem Meer teilen. Sie sollten sicher im Wasser sein und Freude an einer längeren Fahrt haben.",
      en: "For keen snorkellers and anyone who wants to see the clearest water off Krabi, and for groups of up to 12 sharing a day at sea. You should be comfortable in the water and happy with a longer ride.",
    },
    faq: [
      {
        q: { de: "Wann kann man die Koh Rok Tour machen?", en: "When can you do the Koh Rok Tour?" },
        a: {
          de: "Vom 16. November bis 15. Mai. Außerhalb dieser Zeit ist der Mu Ko Lanta Nationalpark wegen des Monsuns geschlossen. Auch in der Saison entscheidet das Wetter am Tourtag.",
          en: "From 16 November to 15 May. Outside that period Mu Ko Lanta National Park is closed for the monsoon. Even in season, the weather on the day decides.",
        },
      },
      {
        q: { de: "Sieht man bei Koh Rok Schildkröten?", en: "Do you see turtles at Koh Rok?" },
        a: {
          de: "Mit etwas Glück, ja – Schildkröten werden in der Gegend immer wieder gesichtet. Garantieren kann das niemand, es sind wilde Tiere. Bitte halten Sie Abstand und berühren Sie weder Tiere noch Korallen.",
          en: "With some luck, yes – turtles are seen in the area from time to time. Nobody can guarantee it, they are wild animals. Please keep your distance and touch neither animals nor coral.",
        },
      },
      {
        q: { de: "Muss ich gut schwimmen können?", en: "Do I need to be a strong swimmer?" },
        a: {
          de: "Sicher im Wasser sollten Sie sein. Schwimmwesten und Schnorchelausrüstung sind an Bord, und Sie entscheiden selbst, wie lange Sie im Wasser bleiben.",
          en: "You should be comfortable in the water. Life jackets and snorkel gear are on board, and you decide how long you stay in the water.",
        },
      },
    ],
    related: ["phi-phi", "4-islands-phi-phi", "hong-island"],
    figure: {
      src: "/images/ao-nang-boat-tour-schnorcheln-krabi-frau-korallenriff-karstfelsen.webp",
      width: 1152,
      height: 768,
      alt: {
        de: "Frau schnorchelt über einem Korallenriff vor Kalksteinfelsen in der Andamanensee",
        en: "Woman snorkelling over a coral reef in front of limestone cliffs in the Andaman Sea",
      },
    },
  },
};
