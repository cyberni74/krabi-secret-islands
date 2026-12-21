import type { TourPageContent } from "./tour-pages";

/**
 * Landing-page copy for the tours, part 2 (combo trips: two destinations in one full day, 09:00–17:00).
 * Same fact discipline as part 1: only TOURS (content.ts), the boat photos (BOAT_FACTS) and general place knowledge.
 */
export const TOUR_PAGES_B: Record<string, TourPageContent> = {
  "4-islands-hong": {
    title: { de: "4 Islands + Hong Island: Kombi-Tour Krabi", en: "4 Islands + Hong Island Combo Tour Krabi, Private Boat" },
    description: {
      de: "4 Islands und Hong Island an einem Tag: private Katamaran-Tour ab Ao Nang & Krabi Town mit Hong-Lagune, Tup-Sandbank, Koh Poda und Phra Nang. Bis 12 Gäste, pro Boot.",
      en: "4 Islands and Hong Island in one day: a private catamaran tour from Ao Nang & Krabi Town with Hong Lagoon, Tup sandbar, Koh Poda and Phra Nang. Up to 12 guests, per boat.",
    },
    h1: { de: "Kombi-Tour Krabi: 4 Islands und Hong Island an einem Tag", en: "Krabi Combo Tour: 4 Islands and Hong Island in One Day" },
    intro: {
      de: "Die 4 Islands und Hong Island sind die zwei beliebtesten Bootstouren ab Ao Nang & Krabi Town – normalerweise zwei getrennte Ausflüge. Mit dem privaten Katamaran verbinden Sie beide an einem Tag, weil das Boot nur nach Ihrem Plan fährt und nicht auf andere Gäste wartet.\n\nVormittags geht es nach Norden zur Lagune von Koh Hong mit ihren senkrechten Kalksteinwänden und weiter nach Koh Pakbia mit zwei kleinen Sandstränden. Am Nachmittag folgen die 4 Islands: die Tup-Sandbank, Chicken Island zum Schnorcheln, der weiße Strand von Koh Poda und zum Schluss Phra Nang Cave Beach. Wie lange wir an welchem Stopp bleiben, richten wir nach den Gezeiten des Tages – die Hong-Lagune ist bei Flut am schönsten, die Sandbank bei Ebbe. Sechs Stopps an einem Tag bedeuten etwas weniger Zeit pro Strand als bei den Einzeltouren; dafür sehen Sie die Highlights beider Touren ohne zweiten Ausflugstag.\n\nZwischen den Stopps sitzen Sie im Schatten des Hardtop-Dachs, der Katamaran liegt dank zwei Rümpfen ruhig im Wasser. Wasser, Softdrinks, frisches Obst, Schnorchelausrüstung und Schwimmwesten sind inklusive. Abfahrt 9 Uhr, zurück 17 Uhr.",
      en: "The 4 Islands and Hong Island are the two most popular boat trips from Ao Nang & Krabi Town – normally two separate outings. On a private catamaran you can do both in one day, because the boat follows only your plan and waits for no other guests.\n\nIn the morning we head north to Koh Hong's lagoon with its sheer limestone walls and on to Koh Pakbia with two small sandy beaches. The afternoon belongs to the 4 Islands: the Tup sandbar, Chicken Island for snorkelling, Koh Poda's white beach and finally Phra Nang Cave Beach. How long we stay at each stop depends on the day's tides – Hong Lagoon is best at high tide, the sandbar at low tide. Six stops in one day mean a little less time per beach than on the single trips; in return you see the highlights of both without a second day out.\n\nBetween stops you sit in the shade of the hardtop roof, and the catamaran sits calmly thanks to its two hulls. Water, soft drinks, fresh fruit, snorkel gear and life jackets are included. Departure 9 am, back 5 pm.",
    },
    audience: {
      de: "Für Reisende mit wenigen Tagen in Krabi, die die bekanntesten Inseln und die Hong-Lagune sehen möchten, und für Familien und Gruppen bis 12 Personen, die einen Ausflugstag statt zwei planen.",
      en: "For travellers with only a few days in Krabi who want to see the best-known islands and Hong Lagoon, and for families and groups of up to 12 who would rather plan one day out than two.",
    },
    faq: [
      {
        q: { de: "Ist die Kombi nicht zu viel für einen Tag?", en: "Isn't the combo too much for one day?" },
        a: {
          de: "Die Stopps liegen alle in der Bucht vor Ao Nang und Krabi, die Wege sind überschaubar. Sie haben etwas weniger Zeit pro Stopp als bei den Einzeltouren. Wer lieber lange an einem Strand bleibt, wählt die 4 Islands Tour oder die Hong Island Tour einzeln.",
          en: "All stops lie in the bay off Ao Nang and Krabi, so the distances are manageable. You have a little less time per stop than on the single trips. If you prefer long stays on one beach, choose the 4 Islands Tour or the Hong Island Tour on its own.",
        },
      },
      {
        q: { de: "In welcher Reihenfolge fahren wir?", en: "In which order do we go?" },
        a: {
          de: "Meist vormittags Hong, nachmittags die 4 Islands. Je nach Gezeiten tauschen wir: Die Hong-Lagune ist bei Flut am schönsten, die Tup-Sandbank bei Ebbe.",
          en: "Usually Hong in the morning and the 4 Islands in the afternoon. Depending on the tides we swap: Hong Lagoon is best at high tide, the Tup sandbar at low tide.",
        },
      },
      {
        q: { de: "Kann ich die Kombi bis zum Sonnenuntergang verlängern?", en: "Can I extend the combo until sunset?" },
        a: {
          de: "Ja, mit der Sunset-Verlängerung sind Sie um 19 statt um 17 Uhr zurück und erleben den Sonnenuntergang auf dem Meer. Den Aufpreis finden Sie in der Preisübersicht dieser Seite.",
          en: "Yes, with the sunset extension you are back at 7 pm instead of 5 pm and see the sunset at sea. The surcharge is shown in the price box on this page.",
        },
      },
    ],
    related: ["4-islands", "hong-island", "4-islands-phi-phi"],
    figure: {
      src: "/images/ao-nang-boat-tour-tup-sandbank-chicken-island-krabi-luftblick.webp",
      width: 1400,
      height: 788,
      alt: {
        de: "Tup-Sandbank mit Chicken Island im Hintergrund: weißer Sandstreifen durch türkises Wasser bei Krabi",
        en: "Tup sandbar with Chicken Island in the background: white sand strip through turquoise water near Krabi",
      },
      caption: {
        de: "Die Tup-Sandbank taucht bei Ebbe auf – deshalb planen wir die Kombi nach den Gezeiten.",
        en: "The Tup sandbar appears at low tide – which is why we plan the combo around the tides.",
      },
    },
  },

  "4-islands-phi-phi": {
    title: { de: "4 Islands + Phi Phi: Kombi-Tour ab Krabi", en: "4 Islands + Phi Phi Combo Tour from Krabi, Private Boat" },
    description: {
      de: "Phi Phi und die 4 Islands an einem Tag: private Katamaran-Tour ab Ao Nang & Krabi Town mit Maya Bay, Pileh-Lagune, Bamboo Island und Koh Poda. Bis 12 Gäste, pro Boot.",
      en: "Phi Phi and the 4 Islands in one day: private catamaran tour from Ao Nang & Krabi Town with Maya Bay, Pileh Lagoon, Bamboo Island and Koh Poda. Up to 12 guests, per boat.",
    },
    h1: { de: "Kombi-Tour ab Krabi: Phi Phi und 4 Islands an einem Tag", en: "Combo Tour from Krabi: Phi Phi and the 4 Islands in One Day" },
    intro: {
      de: "Phi Phi und die 4 Islands liegen auf einer Linie: Die Phi-Phi-Inseln weit draußen in der Andamanensee, die 4 Islands direkt vor Ao Nang. Mit dem privaten Katamaran verbinden Sie beides zu einem Tag – erst die lange Überfahrt am Morgen, dann die kurzen Badestopps auf dem Rückweg.\n\nAuf Phi Phi besuchen wir Maya Bay, schwimmen in der türkisen Pileh-Lagune und machen Strandpause auf Bamboo Island. In Maya Bay selbst ist Baden nicht erlaubt, und die Bucht wird in der Regel jedes Jahr für einige Wochen geschlossen; in dieser Zeit ersetzen wir sie durch andere Stopps rund um Phi Phi. Auf dem Weg zurück nach Ao Nang folgen Chicken Island zum Schnorcheln, Koh Poda mit seinem weißen Strand und Phra Nang Cave Beach. So sehen Sie die bekanntesten Strände der Region, ohne zwei Ausflugstage einzuplanen.\n\nFür die Strecke über offenes Meer ist der Katamaran gut geeignet: Zwei Rümpfe liegen ruhig im Wasser, das große Hardtop-Dach spendet Schatten. Abfahrt ist um 9 Uhr, zurück sind Sie um 17 Uhr – oder um 19 Uhr mit der Sunset-Verlängerung, dann mit Sonnenuntergang vor den Felsen von Phra Nang.",
      en: "Phi Phi and the 4 Islands lie on one line: the Phi Phi islands far out in the Andaman Sea, the 4 Islands right off Ao Nang. On a private catamaran you can join both into one day – the long crossing in the morning, then short swim stops on the way back.\n\nOn Phi Phi we visit Maya Bay, swim in turquoise Pileh Lagoon and take a beach break on Bamboo Island. Swimming is not allowed in Maya Bay itself, and the bay is usually closed for a few weeks each year; during that time we replace it with other stops around Phi Phi. On the way back to Ao Nang come Chicken Island for snorkelling, Koh Poda's white beach and Phra Nang Cave Beach. That way you see the region's best-known beaches without planning two days out.\n\nThe catamaran suits the run across open sea: two hulls sit calmly in the water and the large hardtop roof gives shade. Departure is at 9 am and you are back at 5 pm – or at 7 pm with the sunset extension, with the sunset in front of Phra Nang's cliffs.",
    },
    audience: {
      de: "Für Reisende, die Phi Phi und die Inseln vor Ao Nang sehen möchten, aber nur einen Tag auf dem Meer einplanen. Ideal für Freundesgruppen und Familien bis 12 Personen, die sich ein Boot teilen.",
      en: "For travellers who want to see Phi Phi and the islands off Ao Nang but only have one day at sea. Ideal for groups of friends and families of up to 12 sharing one boat.",
    },
    faq: [
      {
        q: { de: "Warum erst Phi Phi und dann die 4 Islands?", en: "Why Phi Phi first and then the 4 Islands?" },
        a: {
          de: "Die lange Überfahrt liegt so am Morgen, wenn das Meer oft ruhiger ist, und die kurzen Badestopps vor Ao Nang am Nachmittag. Je nach Wetter und Andrang können wir die Reihenfolge anpassen.",
          en: "That way the long crossing falls in the morning, when the sea is often calmer, and the short swim stops off Ao Nang in the afternoon. Depending on weather and crowds we can adjust the order.",
        },
      },
      {
        q: { de: "Fehlt bei dieser Kombi die Tup-Sandbank?", en: "Does this combo leave out the Tup sandbar?" },
        a: {
          de: "Ja, auf der Route stehen Chicken Island, Koh Poda und Phra Nang. Wer die Sandbank unbedingt sehen möchte, wählt die 4 Islands Tour oder die Kombi 4 Islands + Hong Island.",
          en: "Yes, the route includes Chicken Island, Koh Poda and Phra Nang. If the sandbar is a must for you, choose the 4 Islands Tour or the 4 Islands + Hong Island combo.",
        },
      },
      {
        q: { de: "Ist die Tour für Kinder geeignet?", en: "Is the tour suitable for children?" },
        a: {
          de: "Ja, wenn Ihre Kinder einen langen Tag auf dem Wasser mögen. Schwimmwesten sind an Bord, Schatten gibt das Hardtop-Dach. Bei kleinen Kindern ist eine der kürzeren Touren vor Ao Nang oft entspannter.",
          en: "Yes, if your children enjoy a long day on the water. Life jackets are on board and the hardtop roof gives shade. With small children, one of the shorter trips off Ao Nang is often more relaxed.",
        },
      },
    ],
    related: ["phi-phi", "4-islands", "phi-phi-hong"],
    figure: {
      src: "/images/ao-nang-boat-tour-karte-4-islands-krabi-poda-chicken-tup-phra-nang.webp",
      width: 1536,
      height: 1024,
      alt: {
        de: "Karte der 4 Islands bei Ao Nang, Krabi: Startpunkt Ao Nang oder Krabi Town, Chicken Island, Tup Island, Koh Poda und Phra Nang Beach/Railay mit Beispielroute und ungefähren Fahrzeiten",
        en: "Map of the 4 Islands near Ao Nang, Krabi: starting point Ao Nang or Krabi Town, Chicken Island, Tup Island, Koh Poda and Phra Nang Beach/Railay with an example route and approximate travel times",
      },
      caption: {
        de: "Die Inseln vor Ao Nang, die auf dem Rückweg von Phi Phi angefahren werden. Fahrzeiten sind ungefähre Richtwerte.",
        en: "The islands off Ao Nang visited on the way back from Phi Phi. Travel times are rough guides (map labels in German).",
      },
    },
  },

  "phi-phi-hong": {
    title: { de: "Phi Phi + Hong Island: private Kombi-Tour", en: "Phi Phi + Hong Island Combo Tour: Private Catamaran Krabi" },
    description: {
      de: "Phi Phi und Hong Island an einem Tag im privaten Katamaran ab Krabi: Maya Bay, Pileh-Lagune, Bamboo Island und Hong-Lagune. Bis 12 Gäste, Preis pro Boot.",
      en: "Phi Phi and Hong Island in one day on a private catamaran from Krabi: Maya Bay, Pileh Lagoon, Bamboo Island and Hong Lagoon. Up to 12 guests, price per boat.",
    },
    h1: { de: "Phi Phi und Hong Island: die große Kombi-Tour ab Krabi", en: "Phi Phi and Hong Island: the Grand Combo Tour from Krabi" },
    intro: {
      de: "Pileh-Lagune auf Phi Phi und die Lagune von Koh Hong: Die zwei bekanntesten Lagunen der Region liegen in entgegengesetzten Richtungen – Phi Phi im Süden, Hong im Norden von Ao Nang. Gruppentouren fahren deshalb nie beide an einem Tag. Mit dem privaten Katamaran geht das, wenn Sie Lust auf einen langen Tag auf dem Wasser haben.\n\nWir starten um 9 Uhr Richtung Phi Phi: Maya Bay, Schwimmen in der Pileh-Lagune und Strandpause auf Bamboo Island. In Maya Bay ist Baden nicht erlaubt, und die Bucht wird in der Regel jedes Jahr für einige Wochen geschlossen – dann fahren wir andere Stopps rund um Phi Phi an. Am Nachmittag geht es quer durch die Bucht nach Norden zur Hong-Lagune mit ihren senkrechten Kalksteinwänden und zum Baden an den Hong Beach. Wie weit man in die Lagune fahren kann, hängt vom Wasserstand ab.\n\nDas ist unsere Tour mit der meisten Strecke. Der Katamaran legt sie ruhig zurück, Sie sitzen im Schatten des Hardtop-Dachs, und dank zwei Rümpfen bleibt es an Bord stabil. Wasser, Softdrinks, frisches Obst, Schnorchelausrüstung und Schwimmwesten sind inklusive. Zurück sind Sie um 17 Uhr.",
      en: "Pileh Lagoon on Phi Phi and the lagoon of Koh Hong: the region's two best-known lagoons lie in opposite directions – Phi Phi to the south, Hong to the north of Ao Nang. Group tours therefore never visit both in one day. On a private catamaran you can, if you are up for a long day on the water.\n\nWe leave at 9 am for Phi Phi: Maya Bay, a swim in Pileh Lagoon and a beach break on Bamboo Island. Swimming is not allowed in Maya Bay, and the bay is usually closed for a few weeks each year – we then visit other stops around Phi Phi. In the afternoon we cross the bay northwards to Hong Lagoon with its sheer limestone walls and to Hong Beach for a swim. How far boats can go into the lagoon depends on the water level.\n\nThis is our trip with the most distance. The catamaran covers it calmly, you sit in the shade of the hardtop roof, and the two hulls keep things steady on board. Water, soft drinks, fresh fruit, snorkel gear and life jackets are included. You are back at 5 pm.",
    },
    audience: {
      de: "Für Lagunen-Fans und Reisende mit wenig Zeit, die Phi Phi und Hong Island unbedingt sehen möchten, und für Gruppen bis 12 Personen, bei denen sich der Preis pro Boot gut aufteilt. Sie sollten Freude an längeren Fahrten haben.",
      en: "For lagoon lovers and travellers short on time who want to see both Phi Phi and Hong Island, and for groups of up to 12 who split the per-boat price. You should enjoy longer rides.",
    },
    faq: [
      {
        q: { de: "Schafft man Phi Phi und Hong Island wirklich an einem Tag?", en: "Can you really do Phi Phi and Hong Island in one day?" },
        a: {
          de: "Ja, mit einem privaten Boot und einem Start um 9 Uhr. Die Fahrzeit ist allerdings länger als bei jeder anderen Tour, die Zeit an den einzelnen Stopps entsprechend kürzer.",
          en: "Yes, with a private boat and a 9 am start. The time spent travelling is longer than on any other trip, so the time at each stop is shorter.",
        },
      },
      {
        q: { de: "Welche Lagune ist schöner, Pileh oder Hong?", en: "Which lagoon is nicer, Pileh or Hong?" },
        a: {
          de: "Beide sind von hohen Kalksteinwänden umgeben. In der Pileh-Lagune auf Phi Phi wird geschwommen; die Hong-Lagune wirkt geschlossener und ist bei Flut am eindrucksvollsten. Bei dieser Tour müssen Sie sich nicht entscheiden.",
          en: "Both are ringed by tall limestone walls. Pileh Lagoon on Phi Phi is where you swim; Hong Lagoon feels more enclosed and is most impressive at high tide. On this trip you don't have to choose.",
        },
      },
      {
        q: { de: "Sind die Nationalparkgebühren im Preis enthalten?", en: "Are national park fees included in the price?" },
        a: {
          de: "Nein. Phi Phi und Koh Hong gehören zu verschiedenen Nationalparks; die Eintrittsgebühren werden jeweils vor Ort bezahlt. Die Höhe legen die Parks fest.",
          en: "No. Phi Phi and Koh Hong belong to different national parks, and the entrance fees are paid on site at each. The amounts are set by the parks.",
        },
      },
    ],
    related: ["phi-phi", "hong-island", "james-bond-hong"],
    figure: {
      src: "/images/private-catamaran-krabi-family.webp",
      width: 1672,
      height: 941,
      alt: {
        de: "Familie auf dem privaten Power-Katamaran vor Kalksteinfelsen bei Krabi: Kinder mit Schwimmwesten auf dem Vorschiff, Eltern auf der gepolsterten Bank",
        en: "Family on the private power catamaran in front of limestone cliffs near Krabi: children in life jackets on the bow, parents on the cushioned bench",
      },
      caption: {
        de: "Viel Platz an Bord: Vorschiff, Sitzbänke unter dem Hardtop-Dach und zwei Außenbordmotoren am Heck.",
        en: "Plenty of room on board: the bow deck, bench seats under the hardtop roof and twin outboards at the stern.",
      },
    },
  },

  "james-bond-hong": {
    title: { de: "James Bond Island Tour ab Krabi + Hong Island", en: "James Bond Island Tour from Krabi + Hong Island, Private" },
    description: {
      de: "James Bond Island Tour ab Krabi im privaten Katamaran: Phang-Nga-Bucht, Felsnadel Koh Tapu und Hong-Lagune an einem Tag. Bis 12 Gäste, Preis pro Boot.",
      en: "James Bond Island Tour from Krabi on a private catamaran: Phang Nga Bay, the Koh Tapu rock needle and Hong Lagoon in one day. Up to 12 guests, price per boat.",
    },
    h1: { de: "James Bond Island Tour ab Krabi: mit Hong Island, privat", en: "James Bond Island Tour from Krabi: with Hong Island, Private" },
    intro: {
      de: "James Bond Island ist eigentlich Khao Phing Kan, eine kleine Insel in der Phang-Nga-Bucht. Berühmt ist die schmale Felsnadel Koh Tapu direkt davor, die 1974 im Bond-Film „Der Mann mit dem goldenen Colt“ zu sehen war. Die meisten Ausflüge dorthin starten in Phuket oder Phang Nga – ab Krabi ist die Strecke länger, und genau dafür eignet sich ein privater Katamaran.\n\nWir starten um 9 Uhr und fahren nach Norden in die Phang-Nga-Bucht, vorbei an steilen Kalksteininseln, die wie Säulen aus dem flachen, grünlichen Wasser ragen. Auf Khao Phing Kan gehen Sie an Land und sehen Koh Tapu aus der Nähe; die Insel ist tagsüber gut besucht, die Aussicht lohnt sich trotzdem. Zum Schwimmen eignet sich das Wasser der Bucht weniger, deshalb geht es am Nachmittag zur Hong-Lagune mit ihren senkrechten Felswänden und zum Baden und Schnorcheln an den Hong Beach.\n\nUnterwegs sitzen Sie im Schatten des Hardtop-Dachs oder auf dem offenen Vorschiff, der Katamaran liegt mit zwei Rümpfen ruhig im Wasser. Inklusive sind Trinkwasser, Softdrinks, frisches Obst, Schnorchelausrüstung und Schwimmwesten. Zurück sind Sie um 17 Uhr, mit Sunset-Verlängerung um 19 Uhr.",
      en: "James Bond Island is really Khao Phing Kan, a small island in Phang Nga Bay. Its fame comes from the slender rock needle Koh Tapu just offshore, which appeared in the 1974 Bond film “The Man with the Golden Gun”. Most trips there start in Phuket or Phang Nga – from Krabi the route is longer, and that is exactly what a private catamaran is good for.\n\nWe leave at 9 am and head north into Phang Nga Bay, past steep limestone islands rising like pillars from the shallow, greenish water. On Khao Phing Kan you go ashore and see Koh Tapu up close; the island is busy during the day, but the view is worth it. The water in the bay is less suited to swimming, so in the afternoon we go to Hong Lagoon with its sheer rock walls and to Hong Beach for a swim and snorkel.\n\nOn the way you sit in the shade of the hardtop roof or out on the open bow deck, and the catamaran runs calmly on its two hulls. Drinking water, soft drinks, fresh fruit, snorkel gear and life jackets are included. You are back at 5 pm, or at 7 pm with the sunset extension.",
    },
    audience: {
      de: "Für Film-Fans, Fotografen und alle, die die Karstlandschaft der Phang-Nga-Bucht sehen möchten, ohne nach Phuket umzuziehen. Durch den Badestopp an Hong Island auch für Familien und Gruppen bis 12 Personen geeignet.",
      en: "For film fans, photographers and anyone who wants to see the karst scenery of Phang Nga Bay without moving to Phuket. Thanks to the swim stop at Hong Island it also suits families and groups of up to 12.",
    },
    faq: [
      {
        q: { de: "Kann man James Bond Island ab Krabi besuchen?", en: "Can you visit James Bond Island from Krabi?" },
        a: {
          de: "Ja. Die Strecke ab Ao Nang ist länger als ab Phuket, deshalb ist diese Tour eine Ganztagestour von 9 bis 17 Uhr und wird mit Hong Island kombiniert, das auf dem Weg liegt.",
          en: "Yes. The route from Ao Nang is longer than from Phuket, so this is a full-day trip from 9 am to 5 pm, combined with Hong Island, which lies on the way.",
        },
      },
      {
        q: { de: "Kann man an James Bond Island baden?", en: "Can you swim at James Bond Island?" },
        a: {
          de: "Das Wasser in der Phang-Nga-Bucht ist flach und eher trüb, zum Schwimmen eignet es sich wenig. Gebadet und geschnorchelt wird deshalb an Hong Island.",
          en: "The water in Phang Nga Bay is shallow and rather murky, so it is not great for swimming. That is why we swim and snorkel at Hong Island.",
        },
      },
      {
        q: { de: "Ist James Bond Island überlaufen?", en: "Is James Bond Island crowded?" },
        a: {
          de: "Tagsüber kommen viele Ausflugsboote, vor allem aus Phuket. Mit dem privaten Katamaran können wir den Zeitpunkt etwas verschieben und die Reihenfolge mit Hong Island tauschen, wenn es sinnvoll ist.",
          en: "During the day many tour boats arrive, mostly from Phuket. On a private catamaran we can shift the timing a little and swap the order with Hong Island when it makes sense.",
        },
      },
    ],
    related: ["hong-island", "phi-phi-hong", "4-islands-hong"],
    figure: {
      src: "/images/power-catamaran-krabi-limestone-cliff.webp",
      width: 1448,
      height: 1086,
      alt: {
        de: "Weißer Power-Katamaran mit Hardtop-Dach und schwarzer Bugreling vor einer bewachsenen Kalksteinwand in türkisem Wasser bei Krabi",
        en: "White power catamaran with hardtop roof and black bow railing in front of a jungle-covered limestone cliff in turquoise water near Krabi",
      },
      caption: {
        de: "Unser Katamaran: zwei Rümpfe, Hardtop-Dach und offenes Vorschiff.",
        en: "Our catamaran: two hulls, a hardtop roof and an open bow deck.",
      },
    },
  },
};
