import { tourPriceText } from "./price-text";
import type { GuideArticleInput } from "./types";
import { IMG } from "../secret-islands/content";

/**
 * New guide articles (batch B): honeymoon & proposal, private sunset tour, seasickness tips.
 * Fact policy: prices only from TOURS / SUNSET_EXTENSION (content.ts); no third-party prices, no review quotes (REVIEWS_VERIFIED=false),
 * no medical claims (no active ingredients or doses), sunset times only as rough ranges, no sea-state thresholds.
 */
export const NEW_ARTICLES_B: GuideArticleInput[] = [
  /* ───────────────────────── Honeymoon & proposal ───────────────────────── */
  {
    slug: "krabi-honeymoon-proposal-private-boat",
    category: "insider",
    short: { de: "Flitterwochen & Antrag", en: "Honeymoon & proposal" },
    primaryKeyword: "Flitterwochen Krabi Bootstour",
    keywords: [
      "Flitterwochen Krabi Bootstour",
      "Heiratsantrag Krabi Boot",
      "romantische Bootstour Krabi",
      "Krabi Sunset Tour zu zweit",
      "Krabi Paare Tipps",
      "Krabi honeymoon private boat",
      "Krabi proposal ideas",
      "private sunset boat Krabi couples",
      "romantic boat trip Krabi",
      "Krabi couples boat tour",
    ],
    title: {
      de: "Flitterwochen Krabi: romantische Bootstour privat",
      en: "Krabi Honeymoon Boat Trip: Romantic Private Charter",
    },
    metaDescription: {
      de: "Flitterwochen oder Heiratsantrag in Krabi: Sunset Tour zu zweit, Antrag auf dem eigenen Katamaran, beste Reisezeit und Tipps – so planen Sie den Bootstag.",
      en: "Honeymoon or proposal in Krabi: a sunset tour for two, proposing on your own private catamaran, the best season and practical tips for a romantic day out.",
    },
    h1: {
      de: "Flitterwochen und Heiratsantrag in Krabi – Ihr privates Boot",
      en: "Honeymoon and proposal in Krabi – your own private boat",
    },
    intro: {
      de: "Krabi hat alles, was Flitterwochen besonders macht: Kalksteinfelsen, die im Abendlicht glühen, türkises Wasser und Sonnenuntergänge über der Andamanensee. Was oft fehlt, ist Ruhe. Auf einem Gruppenboot teilen Sie den schönsten Moment mit dreißig Fremden. Eine Flitterwochen-Bootstour in Krabi funktioniert deshalb am besten privat: ein Boot, nur Ihre Gäste, ein Preis pro Boot. Dieser Guide zeigt, welche unserer Touren zu Paaren passen, wie Sie einen Antrag an Bord organisatorisch vorbereiten und worauf Sie bei Kleidung, Wetter und Timing achten sollten.",
      en: "Krabi has everything that makes a honeymoon special: limestone cliffs glowing in the evening light, turquoise water and sunsets over the Andaman Sea. What is often missing is peace and quiet. On a group boat you share the most beautiful moment with thirty strangers. A honeymoon boat trip in Krabi therefore works best as a private charter: one boat, only your guests, one price per boat. This guide shows which of our tours suit couples, how to prepare a proposal on board from an organisational point of view, and what to consider regarding clothing, weather and timing.",
    },
    sections: [
      {
        h2: {
          de: "Warum ein privates Boot für die Flitterwochen in Krabi",
          en: "Why a private boat for a honeymoon in Krabi",
        },
        body: {
          de: [
            "Die meisten Bootstouren rund um Krabi sind für Gruppen gebaut: feste Abfahrt, feste Stopps, dreißig bis vierzig Gäste an Bord. Für Paare, die Zeit für sich suchen, ist das der falsche Ausgangspunkt. Auf einem privaten Boot ist niemand dabei, auf den Sie warten müssen, und niemand steht in Ihrem Foto.",
            "Wir fahren einen weißen Power-Katamaran mit viel Deckfläche zum Sitzen und Liegen. Zu zweit heißt das: jede Menge Platz, Schatten und eine ruhige Lage im Wasser, während das Boot vor den Felsen liegt.",
            "Sie müssen auch nicht zu zweit sein: Wer die Flitterwochen mit Trauzeugen, Eltern oder Freunden verbindet, kann bis zu 12 Personen mitnehmen. Der Preis gilt pro Boot, nicht pro Person.",
          ],
          en: [
            "Most boat tours around Krabi are built for groups: fixed departure time, fixed stops, thirty to forty guests on board. For couples looking for time to themselves, that is the wrong starting point. On a private boat there is no group anyone has to wait for, and nobody standing in your photo.",
            "We run a white power catamaran with plenty of deck space for sitting and lounging. For two people that means lots of room, shade and a steady ride while the boat lies off the cliffs.",
            "You do not have to be just two, either: if you combine the honeymoon with witnesses, parents or friends, you can bring up to 12 people. The price is per boat, not per person.",
          ],
        },
        tip: {
          de: "Nennen Sie bei der Buchung den Anlass, am besten mit Wunschtermin und Ausweichtermin. Dann können wir den Tag passend vorbereiten, statt am Pier zu improvisieren.",
          en: "Tell us the occasion when you book, ideally with a preferred date and a back-up date. Then we can prepare the day accordingly instead of improvising at the pier.",
        },
      },
      {
        h2: {
          de: "Die passenden Touren für Paare",
          en: "The right tours for couples",
        },
        body: {
          de: [
            "Für Paare bieten sich vor allem zwei Varianten an: der kurze Abend auf dem Wasser oder ein ganzer Inseltag mit Sonnenuntergang zum Abschluss. Alle Preise gelten pro Boot für bis zu 12 Gäste.",
          ],
          en: [
            "For couples two options stand out: a short evening on the water or a full island day with the sunset as its finale. All prices are per boat for up to 12 guests.",
          ],
        },
        list: {
          de: [
            `4 Islands Sunset Tour: ${tourPriceText("4-islands-sunset", "de")} THB pro Boot, 17:00–20:00; Badestopp bei Koh Poda, vorbei an Chicken Island, Sonnenuntergang vor den Felsen von Phra Nang`,
            `4 Islands Tour mit Sunset-Verlängerung: ${tourPriceText("4-islands", "de")} THB plus ${tourPriceText("sunset-extension", "de")} THB pro Boot, 09:00–19:00; Koh Poda, Chicken Island, Tup-Sandbank, Phra Nang und der Sonnenuntergang auf dem Wasser`,
            `Hong Island oder Phi Phi mit Sunset-Verlängerung: Lagunen am Tag, Sonnenuntergang auf der Rückfahrt (${tourPriceText("hong-island", "de")} bzw. ${tourPriceText("phi-phi", "de")} THB plus ${tourPriceText("sunset-extension", "de")} THB pro Boot)`,
          ],
          en: [
            `4 Islands Sunset Tour: ${tourPriceText("4-islands-sunset", "en")} THB per boat, 5 pm–8 pm; swim stop at Koh Poda, past Chicken Island, sunset in front of the Phra Nang cliffs`,
            `4 Islands Tour with sunset extension: ${tourPriceText("4-islands", "en")} THB plus ${tourPriceText("sunset-extension", "en")} THB per boat, 9 am–7 pm; Koh Poda, Chicken Island, the Tup sandbar, Phra Nang and the sunset on the water`,
            `Hong Island or Phi Phi with sunset extension: lagoons by day, sunset on the way back (${tourPriceText("hong-island", "en")} or ${tourPriceText("phi-phi", "en")} THB plus ${tourPriceText("sunset-extension", "en")} THB per boat)`,
          ],
        },
      },
      {
        h2: {
          de: "Heiratsantrag auf dem Boot: Timing und Ort",
          en: "Proposing on a boat: timing and place",
        },
        body: {
          de: [
            "Ja, ein Heiratsantrag auf einem privaten Boot in Krabi ist möglich. Entscheidend ist, den Moment so zu planen, dass er nicht vom Zufall abhängt: Wo liegt das Boot, wie fällt das Licht, wer hält die Kamera?",
            "Für viele Paare ist der ruhigste Moment des Tages der, in dem das Boot vor den Felsen von Phra Nang liegt, die Sonne tief über dem Meer steht und die Felswände warm werden. Auf dem breiten Deck eines Katamarans finden Sie dafür leicht einen Platz mit freiem Blick.",
            "Planen Sie den Antrag nicht auf die allerletzte Minute der Sonne. Ein tropischer Sonnenuntergang dauert nicht lange, und Wolken können die Sonnenscheibe verdecken, während das Licht davor und danach oft schöner ist. Ein Puffer von zwanzig bis dreißig Minuten vor Sonnenuntergang gibt Ihnen Spielraum. Dass die Sonne am Ende sichtbar ist, kann niemand garantieren.",
          ],
          en: [
            "Yes, a proposal on a private boat in Krabi is possible. What matters is planning the moment so it does not depend on chance: where is the boat, how does the light fall, who holds the camera?",
            "For many couples the calmest moment of the day is when the boat lies off the Phra Nang cliffs, the sun hangs low over the sea and the rock walls turn warm. On the wide deck of a catamaran it is easy to find a spot with a clear view.",
            "Do not schedule the proposal for the very last minute of the sun. A tropical sunset does not last long, and clouds can hide the sun disc while the light before and after is often prettier. A buffer of twenty to thirty minutes before sunset gives you room to manoeuvre. Nobody can guarantee that the sun will be visible in the end.",
          ],
        },
        tip: {
          de: "Sprechen Sie vorab ein Zeichen mit dem Kapitän ab. Dann weiß er, wann das Boot ruhig liegen soll – und Ihr Partner bemerkt nichts.",
          en: "Agree a signal with the captain in advance. Then he knows when the boat should lie still – and your partner notices nothing.",
        },
      },
      {
        h2: {
          de: "Ring, Crew und Absprachen: so organisieren Sie die Überraschung",
          en: "Ring, crew and arrangements: how to organise the surprise",
        },
        body: {
          de: [
            "Der größte Fehler beim Antrag auf dem Wasser ist ein Ring, der nicht sicher verstaut ist. Was an Deck liegt, kann rutschen; was in der Hosentasche steckt, kann beim Einsteigen oder Schwimmen verloren gehen. Tragen Sie die Schachtel in einer geschlossenen Tasche mit Reißverschluss.",
            "Eingecremte, nasse Hände sind rutschig. Wenn Sie den Ring nach dem Schwimmen übergeben, trocknen Sie vorher die Hände. Bereits getragene Ringe legen Sie vor dem Schwimmen ab und verstauen sie sicher.",
            "Blumen, Dekoration oder Essen bieten wir nicht an; was Sie selbst mitbringen möchten, sprechen Sie bitte vorab mit uns ab. An Bord gibt es Trinkwasser, Softdrinks und frisches Obst. Garantien für Wetter und Licht gibt es nicht – wohl aber ein Boot ohne fremde Gäste.",
          ],
          en: [
            "The biggest mistake with a proposal on the water is a ring that is not stored safely. On a boat, what lies on deck can slide; what sits in a trouser pocket can get lost while boarding or swimming. Carry the box in a closed bag with a zip.",
            "Sun-creamed, wet hands are slippery. If you hand over the ring after swimming, dry your hands first. Take off rings you already wear before swimming and stow them safely.",
            "We do not offer flowers, decoration or catering; if you want to bring something yourself, please agree it with us in advance. Drinking water, soft drinks and fresh fruit are on board. There are no guarantees for weather or light – but there is a boat without other guests.",
          ],
        },
        list: {
          de: [
            "Ring in einer geschlossenen Tasche, nicht lose in der Hosentasche",
            "Nur den Kapitän einweihen, nur das Nötige",
            "Zeitpunkt mit Puffer vor dem Sonnenuntergang wählen",
            "Rutschfeste Schuhe oder barfuß, keine glatten Sohlen",
            "Handy oder Kamera griffbereit, aber nicht am Wasser",
          ],
          en: [
            "Ring in a closed bag, not loose in a trouser pocket",
            "Brief only the captain, and only what is necessary",
            "Pick a time with a buffer before sunset",
            "Non-slip shoes or barefoot, no slick soles",
            "Phone or camera at hand, but not near the water",
          ],
        },
      },
      {
        h2: {
          de: "Beste Zeit für Flitterwochen in Krabi",
          en: "Best time for a honeymoon in Krabi",
        },
        body: {
          de: [
            "Die ruhigere Jahreszeit ist in der Regel die Trockenzeit von etwa November bis April. In dieser Zeit sind Meer und Himmel meist zuverlässiger, und Sunset-Touren profitieren davon. In den übrigen Monaten gibt es je nach Tag Schauer, Wind und rauere See. Das heißt nicht, dass nichts geht, aber der Plan braucht mehr Flexibilität. Mehr dazu in unserem Guide zur besten Reisezeit.",
            "Wann die Sonne in Ihrem Reisemonat untergeht, finden Sie in unserer Übersicht der Sonnenuntergangszeiten. Grob liegt der Sonnenuntergang in Krabi das ganze Jahr zwischen etwa 18 und 19 Uhr – die 4 Islands Sunset Tour von 17:00 bis 20:00 Uhr deckt das ab.",
          ],
          en: [
            "The calmer season is usually the dry season from about November to April. During that period sea and sky are generally more reliable, and sunset tours benefit from that. In the remaining months there are showers, wind and sometimes rougher water, depending on the day. That does not mean nothing works, but the plan needs more flexibility. More in our guide to the best time to visit Krabi.",
            "When the sun sets in your travel month is in our overview of sunset times. Roughly, sunset in Krabi falls between about 6 and 7 pm all year – the 4 Islands Sunset Tour from 5 pm to 8 pm covers that window.",
          ],
        },
      },
      {
        h2: {
          de: "Praktisches: Kleidung, Halt und Wetter-Plan B",
          en: "Practical: clothing, grip and a weather plan B",
        },
        body: {
          de: [
            "Auf dem Boot ist es abends oft windiger als gedacht. Wer im leichten Kleid oder Hemd startet, nimmt eine dünne Jacke oder ein Tuch mit. Nach Sonnenuntergang kann es auf dem Meer spürbar kühler wirken, besonders nach dem Baden. Ein trockenes Handtuch für die Rückfahrt ist eine gute Idee.",
            "Schuhe: Ein Bootsdeck ist mit Spritzwasser rutschig. Barfuß oder rutschfeste Sohlen sind sicherer als glatte Ledersohlen oder hohe Absätze. Kleidung, die trocken bleiben soll, gehört in eine Tasche.",
            "Plan B: Wolken nehmen einem Sonnenuntergang manchmal die Sonnenscheibe, aber nicht die Stimmung. Bei starkem Regen oder rauer See entscheidet die Crew nach Sicherheitslage, ob und wie gefahren wird. Nennen Sie deshalb am besten gleich einen Ausweichtag.",
          ],
          en: [
            "It is often windier on a boat in the evening than you think. If you start in a light dress or shirt, bring a thin jacket or a wrap. After sunset it can feel noticeably cooler at sea, especially after swimming. A dry towel for the ride back is a good idea.",
            "Shoes: a boat deck is slippery with spray. Barefoot or non-slip soles are safer than smooth leather soles or high heels. Clothes that should stay dry belong in a bag.",
            "Plan B: clouds sometimes take the sun disc out of a sunset, but not the mood. In heavy rain or rough water the crew decides based on the safety situation whether and how we go. That is why it is best to name a back-up day straight away.",
          ],
        },
      },
      {
        h2: {
          de: "Flitterwochen-Plan für Krabi: ein Boots-Highlight in drei Tagen",
          en: "Honeymoon itinerary in Krabi: one boat highlight in three days",
        },
        body: {
          de: [
            "Sie müssen nicht jeden Tag auf dem Wasser verbringen. Für Flitterwochen funktioniert oft ein Rhythmus aus Ankommen, Strand und einem Boots-Highlight.",
            "Tag 1: ankommen, Pool, Strand, früher Abend. Tag 2: das Boots-Highlight, etwa die 4 Islands Sunset Tour um 17:00 Uhr nach einem entspannten Tag. Tag 3: Ruhetag oder Landprogramm.",
            "Wer zwei Bootstage mag, ergänzt einen Ganztag, etwa die Hong Island Tour mit ihrer Lagune oder Phi Phi mit Maya Bay – auf Wunsch mit Sunset-Verlängerung bis 19:00 Uhr.",
          ],
          en: [
            "You do not have to spend every day on the water. For a honeymoon, a rhythm of arrival, beach and one boat highlight often works well.",
            "Day 1: arrive, pool, beach and an early evening. Day 2: the boat highlight, for example the 4 Islands Sunset Tour at 5 pm after a relaxed day. Day 3: rest day or a land programme.",
            "If you like the idea of two boat days, add a full day such as the Hong Island Tour with its lagoon or Phi Phi with Maya Bay – optionally with the sunset extension until 7 pm.",
          ],
        },
      },
    ],
    faq: [
      {
        q: { de: "Wo kann man in Krabi einen Heiratsantrag machen?", en: "Where can you propose in Krabi?" },
        a: {
          de: "Beliebt sind Orte mit ruhiger Kulisse und gutem Licht: Strände wie Phra Nang oder Railay zum Sonnenuntergang, Inselbuchten und ein privates Boot ohne fremde Gäste. Wer Ruhe und kein Publikum möchte, ist auf dem Wasser meist besser aufgehoben als an einem vollen Aussichtspunkt.",
          en: "Popular places combine a calm setting with good light: beaches such as Phra Nang or Railay at sunset, island bays and a private boat without other guests. If you want peace and no audience, the water is usually a better choice than a crowded viewpoint.",
        },
      },
      {
        q: { de: "Kann ich auf einem privaten Boot in Krabi einen Antrag machen?", en: "Can I propose on a private boat in Krabi?" },
        a: {
          de: `Ja. Besonders gut passt die 4 Islands Sunset Tour (17:00–20:00 Uhr, ${tourPriceText("4-islands-sunset", "de")} THB pro Boot) mit dem Sonnenuntergang vor Phra Nang. Teilen Sie uns den Anlass vorab mit; Garantien für Wetter und Sonne gibt es nicht, aber ein Boot ohne fremde Gäste.`,
          en: `Yes. The 4 Islands Sunset Tour (5 pm–8 pm, ${tourPriceText("4-islands-sunset", "en")} THB per boat) with the sunset off Phra Nang suits it especially well. Tell us the occasion in advance; there are no guarantees for weather and sunshine, but you get a boat without other guests.`,
        },
      },
      {
        q: { de: "Welche Tour ist für Paare in Krabi am romantischsten?", en: "What is the most romantic boat tour in Krabi for couples?" },
        a: {
          de: "Das ist Geschmackssache. Für einen kurzen Abend ist die 4 Islands Sunset Tour ideal. Wer tagsüber schwimmen und schnorcheln und den Sonnenuntergang trotzdem auf dem Wasser erleben möchte, bucht eine Ganztagestour mit Sunset-Verlängerung bis 19:00 Uhr.",
          en: "That is a matter of taste. For a short evening the 4 Islands Sunset Tour is ideal. If you want to swim and snorkel during the day and still see the sunset on the water, book a full-day trip with the sunset extension until 7 pm.",
        },
      },
      {
        q: { de: "Wann ist die beste Zeit für Flitterwochen in Krabi?", en: "When is the best time for a honeymoon in Krabi?" },
        a: {
          de: "Meist die Trockenzeit von etwa November bis April, mit zuverlässigerem Wetter und ruhigerer See. Außerhalb dieser Monate ist eine Reise möglich, braucht aber mehr Flexibilität bei den Terminen.",
          en: "Usually the dry season from about November to April, with more reliable weather and calmer seas. Outside those months travel is possible but needs more flexibility with dates.",
        },
      },
      {
        q: { de: "Gibt es Dinner oder Champagner an Bord?", en: "Is there dinner or champagne on board?" },
        a: {
          de: "Nein, Dinner, Champagner und Dekoration bieten wir nicht an. Enthalten sind Trinkwasser, Softdrinks und frisches Obst. Wer etwas Eigenes mitbringen möchte, spricht das bitte vorab mit uns ab.",
          en: "No, we do not offer dinner, champagne or decoration. Drinking water, soft drinks and fresh fruit are included. If you would like to bring something of your own, please agree it with us in advance.",
        },
      },
    ],
    related: [
      "krabi-sunset-boat-tour-private",
      "krabi-sunset-time-by-month",
      "railay-phra-nang-cave",
      "best-time-to-visit-krabi",
    ],
    tourIds: ["4-islands-sunset", "4-islands"],
    image: IMG.sunset,
  },
  /* ───────────────────────── Private sunset tour ───────────────────────── */
  {
    slug: "krabi-sunset-boat-tour-private",
    category: "insider",
    short: { de: "Sunset-Tour privat", en: "Private sunset tour" },
    primaryKeyword: "Sunset Tour Krabi privat",
    keywords: [
      "Sunset Tour Krabi privat",
      "Sonnenuntergang Krabi Boot",
      "Sunset Cruise Krabi",
      "Ao Nang Sonnenuntergang Boot",
      "Krabi Sunset Katamaran",
      "Sonnenuntergang Railay Phra Nang",
      "Krabi Abendtour privat",
      "Krabi sunset boat tour private",
      "Krabi sunset cruise",
      "Ao Nang sunset boat tour",
      "best sunset spot Krabi",
      "Krabi private sunset catamaran",
    ],
    title: {
      de: "Sunset-Tour Krabi: privat mit dem Katamaran",
      en: "Krabi Sunset Boat Tour: Private Catamaran Guide",
    },
    metaDescription: {
      de: `Sonnenuntergang vom Wasser: beste Zeiten, Spots und Ablauf einer privaten Sunset-Tour ab Ao Nang & Krabi Town – 4 Islands Sunset Tour von 17 bis 20 Uhr ab ${tourPriceText("4-islands-sunset", "de")} THB.`,
      en: `Watch the sunset from the water: best times, spots and schedule of a private sunset tour from Ao Nang & Krabi Town – the 4 Islands Sunset Tour, 5–8 pm, from ${tourPriceText("4-islands-sunset", "en")} THB.`,
    },
    h1: {
      de: "Sunset-Tour in Krabi: der Sonnenuntergang vom privaten Katamaran",
      en: "Krabi sunset boat tour: the sunset from a private catamaran",
    },
    intro: {
      de: "Krabi liegt an der Andamanensee, und wer abends aufs Meer blickt, schaut nach Westen – genau dorthin, wo die Sonne untergeht. Vom Strand aus ist das schön, vom Wasser aus ist es etwas anderes: Sie sehen die Kalksteinfelsen als Silhouetten, das Licht färbt Wasser und Wolken, und niemand steht zwischen Ihnen und dem Horizont. Eine private Sunset-Tour in Krabi ab Ao Nang & Krabi Town bringt Sie genau dorthin, mit eigenem Katamaran für bis zu 12 Gäste und ohne fremde Mitfahrer. Dieser Guide erklärt die besten Spots, unsere beiden Sunset-Optionen mit Zeiten und Preisen, wie Gezeiten und Jahreszeit den Abend beeinflussen und wie Sie auch bei Wolken einen guten Abend haben.",
      en: "Krabi sits on the Andaman Sea, and when you look out over the water in the evening you look west – exactly where the sun goes down. From the beach that is lovely; from the water it is something else: you see the limestone cliffs as silhouettes, the light colours water and clouds, and nobody stands between you and the horizon. A private sunset boat tour in Krabi from Ao Nang & Krabi Town takes you right there, on your own catamaran for up to 12 guests and with no strangers on board. This guide explains the best spots, our two sunset options with times and prices, how tides and season shape the evening, and how to have a good evening even with clouds.",
    },
    sections: [
      {
        h2: {
          de: "Warum der Sonnenuntergang vom Wasser anders ist",
          en: "Why a sunset from the water is different",
        },
        body: {
          de: [
            "Krabis Küste blickt nach Westen auf die Andamanensee. Das bedeutet: Der Tag endet hier mit einem freien Blick auf den Horizont, oft mit Inseln davor. Vom Strand sehen Sie ein Stück Meer. Vom Boot sehen Sie das Ganze – die Felsen, die sich dunkel vor dem Himmel abzeichnen, das Wasser, das von Gold zu Rosa zu Blaugrau wechselt, und je nach Standort die Silhouetten von Inseln, die tagsüber nur Kulisse sind.",
            "Hinzu kommt Ruhe. Strände wie Ao Nang oder Railay West sind am Abend gut besucht, an manchen Tagen sehr. Auf dem Boot sind Sie vom Trubel getrennt, weil Sie ein Stück hinausfahren und dort ankern, wo die Sicht stimmt und das Wasser ruhig liegt. Der Kapitän entscheidet vor Ort nach Wind, Licht und Gezeiten, wo das ist.",
            "Und ein Punkt, der oft vergessen wird: Auf einer Sunset-Tour sehen Sie nicht nur den Moment des Untergangs, sondern die ganze Stunde davor und danach. Das weiche Licht am späten Nachmittag und das Nachglühen nach der Sonne sind oft schöner als die Sonnenscheibe selbst.",
          ],
          en: [
            "Krabi’s coast faces west over the Andaman Sea. That means the day ends here with a free view of the horizon, often with islands in front of it. From the beach you see a slice of sea. From a boat you see the whole picture – the cliffs standing dark against the sky, the water shifting from gold to pink to blue-grey and, depending on where you are, the silhouettes of islands that are only scenery by day.",
            "Then there is quiet. Beaches such as Ao Nang or Railay West are well visited in the evening, on some days very busy. On the boat you are separated from the bustle because you go a little way out and anchor where the view is right and the water lies calm. The captain decides on site according to wind, light and tides where that is.",
            "And a point that is often forgotten: on a sunset tour you do not only see the moment of sunset, but the entire hour before and after. The soft light in the late afternoon and the afterglow once the sun has gone are often more beautiful than the sun disc itself.",
          ],
        },
        tip: {
          de: "Planen Sie nicht nur den Sonnenuntergang, sondern das Zeitfenster davor und danach. Wer eine halbe Stunde früher ankert, sieht den Farbwechsel von Anfang an und muss nicht hetzen.",
          en: "Plan not only the sunset itself but the window before and after. If you anchor half an hour earlier, you see the colour change from the start and do not have to rush.",
        },
      },
      {
        h2: {
          de: "Beste Spots für den Sonnenuntergang rund um Ao Nang",
          en: "Best sunset spots around Ao Nang",
        },
        body: {
          de: [
            "Es gibt keinen einen besten Platz, denn der Sonnenuntergang wandert im Jahresverlauf ein Stück am Horizont und die Gezeiten verändern, wo ein Boot gut liegt. Es gibt aber ein paar Orte, die sich in der Region bewährt haben.",
            "Ao Nang: der Strand selbst, mit Blick aufs Wasser und den Inseln davor. Gut zu erreichen, aber an schönen Abenden voll. Railay West und Phra Nang: Die Felsen von Phra Nang stehen im Abendlicht besonders eindrucksvoll, und die Bucht ist der Ort, vor dem wir bei der Sunset-Tour in der Regel ankern. Koh Poda: Die flache Insel mit ihren Stränden ist ein beliebter Stopp am späten Nachmittag, bevor es in Richtung Phra Nang zum Sonnenuntergang geht. Wie gut die Sicht an einem Abend ist, hängt von Wetter und Wind ab.",
            "Mehr zu den einzelnen Orten finden Sie in unseren Guides zu Phra Nang und Koh Poda. Wer ohnehin Fotos plant, findet im Guide zu Fotospots weitere Hinweise zum Licht.",
          ],
          en: [
            "There is no single best place, because over the year the sunset moves along the horizon and the tides change where a boat sits well. But a few places have proven themselves in the region.",
            "Ao Nang: the beach itself, with a view over the water and the islands in front. Easy to reach but busy on nice evenings. Railay West and Phra Nang: the Phra Nang cliffs look especially impressive in evening light, and the bay is where we usually anchor on the sunset tour. Koh Poda: the flat island with its beaches is a popular stop in the late afternoon before heading towards Phra Nang for the sunset. How good the view is on a given evening depends on weather and wind.",
            "You can read more about the individual places in our guides to Phra Nang and Koh Poda. If you plan photos anyway, our photo spots guide has further notes on the light.",
          ],
        },
        list: {
          de: [
            "Phra Nang Bay: Kalksteinfelsen im Abendlicht, Sunset-Spot unserer 4 Islands Sunset Tour",
            "Koh Poda: Badestopp am späten Nachmittag, bevor es zum Sonnenuntergang geht",
            "Ao Nang Bay: guter Blick zurück zur Küste, wenn die Lichter angehen",
          ],
          en: [
            "Phra Nang Bay: limestone cliffs in evening light, the sunset spot of our 4 Islands Sunset Tour",
            "Koh Poda: swim stop in the late afternoon before the sunset",
            "Ao Nang Bay: good view back to the coast when the lights come on",
          ],
        },
      },
      {
        h2: {
          de: "Zeiten, Preise und Ablauf: unsere zwei Sunset-Optionen",
          en: "Times, prices and schedule: our two sunset options",
        },
        body: {
          de: [
            "Wir bieten zwei Möglichkeiten, den Sonnenuntergang auf dem Wasser zu erleben. Beide sind privat und gelten pro Boot für bis zu 12 Gäste.",
            "Die 4 Islands Sunset Tour startet um 17:00 Uhr, wenn die Gruppenboote zurück sind: ein Badestopp bei Koh Poda, vorbei an Chicken Island und den Sonnenuntergang vor den Felsen von Phra Nang. Um 20:00 Uhr sind Sie zurück in Ao Nang. Alternativ verlängern Sie eine Ganztagestour (09:00–17:00 Uhr) bis 19:00 Uhr und erleben den Sonnenuntergang zum Abschluss eines Inseltags.",
            "Der genaue Ablauf richtet sich nach Wetter, Wind und Gezeiten.",
          ],
          en: [
            "We offer two ways to see the sunset on the water. Both are private and priced per boat for up to 12 guests.",
            "The 4 Islands Sunset Tour leaves at 5 pm, when the group boats are back: a swim stop at Koh Poda, past Chicken Island and the sunset in front of the Phra Nang cliffs. You are back in Ao Nang at 8 pm. Alternatively, extend a full-day trip (9 am–5 pm) until 7 pm and see the sunset as the finale of an island day.",
            "The exact schedule depends on weather, wind and tides.",
          ],
        },
        list: {
          de: [
            `4 Islands Sunset Tour: ${tourPriceText("4-islands-sunset", "de")} THB pro Boot, 17:00–20:00; Koh Poda, Chicken Island, Phra Nang Bay`,
            `Sunset-Verlängerung einer Ganztagestour: ${tourPriceText("sunset-extension", "de")} THB pro Boot zusätzlich, Rückkehr 19:00 statt 17:00`,
            `Beispiel: 4 Islands Tour (${tourPriceText("4-islands", "de")} THB) mit Verlängerung, 09:00–19:00`,
          ],
          en: [
            `4 Islands Sunset Tour: ${tourPriceText("4-islands-sunset", "en")} THB per boat, 5 pm–8 pm; Koh Poda, Chicken Island, Phra Nang Bay`,
            `Sunset extension of a full-day trip: an extra ${tourPriceText("sunset-extension", "en")} THB per boat, back at 7 pm instead of 5 pm`,
            `Example: 4 Islands Tour (${tourPriceText("4-islands", "en")} THB) with the extension, 9 am–7 pm`,
          ],
        },
      },
      {
        h2: {
          de: "Wann geht die Sonne in Krabi unter? Saison und Gezeiten",
          en: "What time is sunset in Krabi? Season and tides",
        },
        body: {
          de: [
            "Krabi liegt nahe am Äquator, deshalb schwankt die Tageslänge im Jahresverlauf nur wenig. Als grobe Orientierung geht die Sonne ganzjährig etwa zwischen 18 und 19 Uhr unter. Im Winterhalbjahr ist es eher früher, in den Sommermonaten eher später. Die Dämmerung ist in den Tropen kurz: Nach dem Untergang wird es innerhalb von etwa einer halben Stunde dunkel. Wenn Sie es genau wissen wollen, prüfen Sie den Tag Ihrer Tour in einer Sonnenzeiten-App oder auf einer Wetterseite.",
            "Die Gezeiten spielen eine Rolle, weil sie Bademöglichkeiten und Ankerplätze beeinflussen. Die Tup-Sandbank im Rahmen der 4-Islands-Tour zeigt sich bei Ebbe, bei Flut ist sie überspült. Auch die Bucht vor Phra Nang verändert sich: Wie nah ein Boot an den Strand kommt, hängt vom Wasserstand ab. Wir planen Reihenfolge und Zeiten deshalb nach der Tide des Tages. Wie Gezeiten funktionieren, steht in unserem Gezeiten-Guide.",
            "Praktisch: Nennen Sie uns bei der Buchung einen Wunschtag und einen Ausweichtag. Dann können wir den Tag wählen, an dem Gezeiten und Wetter am besten zusammenpassen.",
          ],
          en: [
            "Krabi is close to the equator, so day length varies only a little over the year. As a rough guide the sun sets year-round between about 6 and 7 pm. In the winter half-year it tends to be earlier, in the summer months later. Twilight is short in the tropics: after sunset it gets dark within about half an hour. If you want to know exactly, check the day of your tour in a sun-times app or a weather site.",
            "Tides play a role because they affect swim options and anchoring spots. The Tup sandbar on the 4-Islands tour shows itself at low tide and is covered at high tide. The bay in front of Phra Nang changes too: how close a boat gets to the beach depends on the water level. We therefore plan order and timing according to the tide of the day. How tides work is explained in our tides guide.",
            "Practical: give us a preferred day and a back-up day when booking. Then we can choose the day on which tides and weather fit together best.",
          ],
        },
        tip: {
          de: "Prüfen Sie am Tag vorher Wetter und Gezeiten. Wer bei Niedrigwasser an der Tup-Sandbank sein möchte, wählt eher die Ganztagestour mit Sunset-Verlängerung als die kurze Abendtour.",
          en: "Check weather and tides the day before. If you want to walk the Tup sandbar at low water, the full-day trip with the sunset extension is a better fit than the short evening tour.",
        },
      },
      {
        h2: {
          de: "Kurze Sunset Tour oder Ganztag mit Verlängerung?",
          en: "Short sunset tour or a full day with the extension?",
        },
        body: {
          de: [
            "Die kurze 4 Islands Sunset Tour passt zum Anreisetag, zu Paaren und zu allen, die tagsüber etwas anderes vorhaben. Sie ist die günstigste Art, den Katamaran zu erleben.",
            "Die Ganztagestour mit Verlängerung lohnt sich, wenn Sie Schnorcheln, Strände und Lagunen mit dem Sonnenuntergang verbinden möchten – etwa die 4 Islands mit Tup-Sandbank oder die Hong-Lagune. Dann sind Sie zehn Stunden auf dem Wasser; mit Kindern sollten Sie Pausen fest einplanen.",
          ],
          en: [
            "The short 4 Islands Sunset Tour suits arrival day, couples and anyone with other plans during the day. It is the most affordable way to experience the catamaran.",
            "The full-day trip with the extension is worth it if you want to combine snorkelling, beaches and lagoons with the sunset – for example the 4 Islands with the Tup sandbar, or Hong Lagoon. You are then ten hours on the water; with children, build in fixed breaks.",
          ],
        },
      },
      {
        h2: {
          de: "Gruppen-Sunset-Cruise oder privat: ein ehrlicher Vergleich",
          en: "Group sunset cruise or private: an honest comparison",
        },
        body: {
          de: [
            "Gruppen-Sunset-Cruises gibt es in vielen Formen. Je nach Anbieter sind es größere Boote mit Buffet, feste Routen und einem Fahrplan, der sich an alle richtet. Das ist günstiger pro Kopf und für manche genau richtig. Wir behaupten nicht, dass jede Gruppentour schlecht ist; wir sagen nur, was bei einem privaten Boot anders ist.",
            "Auf einem Gruppenboot teilen Sie den Sonnenuntergang mit vielen Fremden. Bei uns sind es höchstens 12 Gäste, die Sie selbst mitbringen. Sie stimmen mit dem Kapitän ab, wie lange Sie an einem Platz bleiben. In unseren Vergleichstabellen sprechen wir bei Gruppen-Speedbooten von 30 bis 40 Fremden an Bord, starrem Zeitplan und überfüllten Buchten zur Hauptzeit; das ist unsere Beobachtung und kein Urteil über einzelne Anbieter.",
            "Dafür kostet ein privates Boot mehr in der Summe. Der Preis gilt aber pro Boot, nicht pro Person. Bei einer Gruppe von sechs bis zwölf Personen relativiert sich der Unterschied oft deutlich. Wer zu zweit fährt und den Abend für sich sucht, bekommt Ruhe, Platz und einen Zeitplan, der sich nach dem Licht richtet.",
          ],
          en: [
            "Group sunset cruises come in many forms. Depending on the operator they are larger boats with a buffet, fixed routes and a schedule aimed at everyone. That is cheaper per head and exactly right for some. We do not claim that every group tour is bad; we only say what is different on a private boat.",
            "On a group boat you share the sunset with many strangers. With us it is no more than 12 guests, whom you bring yourself. You agree with the captain how long you stay in one spot. In our comparison tables we describe group speedboats as having 30 to 40 strangers on board, a rigid schedule and crowded bays at peak time; that is our observation and not a judgement of individual operators.",
            "On the other hand a private boat costs more in total. But the price is per boat, not per person. With a group of six to twelve people the difference often shrinks considerably. If you travel as a couple and want the evening to yourselves, you get quiet, space and a schedule that follows the light.",
          ],
        },
      },
      {
        h2: {
          de: "Wetter, Wolken und Plan B: wann der Sonnenuntergang ausfällt",
          en: "Weather, clouds and plan B: when the sunset does not show",
        },
        body: {
          de: [
            "Eine Sunset-Tour hängt vom Wetter ab, und das sollte man ehrlich sagen. Wolken am Horizont können die Sonnenscheibe verdecken, Regenschauer können einen Abend verändern, und bei rauem Wasser oder starkem Wind entscheidet die Crew nach Sicherheitslage, ob und wohin gefahren wird. Eine Garantie für einen sichtbaren Sonnenuntergang gibt es nicht.",
            "Gleichzeitig sind Wolken nicht automatisch schlecht: Locker verteilte Wolken am Horizont sorgen oft für die intensivsten Farben, und das Licht nach dem Untergang färbt den Himmel häufig kräftiger als der eigentliche Moment. Wer nur auf die Sonnenscheibe fixiert ist, übersieht das.",
            "Plan B: Nennen Sie uns bei der Buchung einen Ausweichtag. Wie wir Termine bei schlechtem Wetter verschieben, klären wir mit Ihnen vor der Buchung, damit Sie keine Überraschung erleben. Wichtig ist uns, dass Sie die Fahrt erst dann antreten, wenn sie sicher und angenehm ist.",
          ],
          en: [
            "A sunset tour depends on the weather, and that should be said honestly. Clouds on the horizon can hide the sun disc, showers can change an evening, and in rough water or strong wind the crew decides based on the safety situation whether and where to go. There is no guarantee of a visible sunset.",
            "At the same time clouds are not automatically bad: loosely scattered clouds on the horizon often produce the most intense colours, and the light after sunset often tints the sky more strongly than the moment itself. Anyone fixated only on the sun disc misses that.",
            "Plan B: name a back-up day when booking. How we move dates in bad weather we clarify with you before booking so there are no surprises. What matters to us is that you set off only when the trip is safe and pleasant.",
          ],
        },
      },
      {
        h2: {
          de: "Fotografieren: goldene und blaue Stunde",
          en: "Photography: golden hour and blue hour",
        },
        body: {
          de: [
            "Das beste Licht für Fotos liegt nicht im Augenblick des Untergangs, sondern etwa in der Stunde davor (goldene Stunde) und kurz danach (blaue Stunde). Gegenlicht gibt Silhouetten, seitliches Licht färbt Felsen und Haut warm. Wenn Sie ein Foto mit den Karstfelsen und dem Boot wollen, ist die Zeit vor dem Sonnenuntergang besser als die Minute, in der die Sonne im Meer verschwindet.",
            "Auf dem breiten Deck eines Katamarans finden Sie leicht einen Platz mit freiem Blick nach Westen. Wer eine eigene Drohne mitbringen möchte, spricht das vorab mit uns ab: Drohnen sind in Thailand registrierungspflichtig, und in Nationalparks können zusätzliche Regeln gelten.",
            "Telefone und Kameras gehören bei Fahrt in eine wasserdichte Tasche, weil Gischt bis weit ins Boot gelangen kann. Mehr zu Fotospots und Licht in unserem Fotospot-Guide.",
          ],
          en: [
            "The best light for photos is not at the instant of sunset but roughly in the hour before (golden hour) and shortly after (blue hour). Backlight gives silhouettes, side light tints rocks and skin warm. If you want a photo with the karst cliffs and the boat, the time before sunset is better than the minute the sun disappears into the sea.",
            "On the wide deck of a catamaran it is easy to find a spot with a clear view to the west. If you want to bring your own drone, please agree it with us in advance: drones must be registered in Thailand, and additional rules can apply in national parks.",
            "Phones and cameras belong in a waterproof bag while the boat is moving, because spray can reach well into the boat. More about photo spots and light in our photo spots guide.",
          ],
        },
      },
      {
        h2: {
          de: "Was Sie für den Abend mitnehmen sollten",
          en: "What to bring for the evening",
        },
        body: {
          de: [
            "Eine Sunset-Tour ist kein langer Ausflug, aber ein paar Dinge machen den Abend angenehmer. Dazu gehören eine leichte Jacke oder ein Tuch, weil der Fahrtwind abends kühler wirken kann, Badekleidung, falls Sie am späten Nachmittag baden, ein Handtuch für die Rückfahrt und Sonnenschutz für die erste Hälfte des Nachmittags. Schnorchelausrüstung und Schwimmwesten sind bei uns an Bord und im Preis enthalten.",
            "An Bord gibt es Trinkwasser, Softdrinks und frisches Obst. Ein Abendessen ist nicht enthalten – planen Sie es nach der Rückkehr um 20:00 Uhr in Ao Nang ein.",
            "Und: Kommen Sie entspannt an. Der Plan ist einfach – raus aufs Wasser, ankern, schauen. Mehr braucht ein guter Sonnenuntergang nicht.",
          ],
          en: [
            "A sunset tour is not a long outing, but a few things make the evening more pleasant. They include a light jacket or wrap because the wind of the ride can feel cooler in the evening, swimwear if you swim in the late afternoon, a towel for the ride back and sun protection for the first half of the afternoon. Snorkel gear and life jackets are on board and included in the price.",
            "Drinking water, soft drinks and fresh fruit are on board. Dinner is not included – plan it in Ao Nang after you are back at 8 pm.",
            "And arrive relaxed. The plan is simple – out on the water, anchor, watch. A good sunset needs nothing more.",
          ],
        },
      },
    ],
    faq: [
      {
        q: {
          de: "Wo sieht man in Krabi den schönsten Sonnenuntergang?",
          en: "Where is the best sunset in Krabi?",
        },
        a: {
          de: "Beliebt sind Ao Nang, Railay West und die Bucht vor Phra Nang mit ihren Kalksteinfelsen. Vom Wasser aus sehen Sie die Felsen als Silhouetten und sind vom Strandtrubel getrennt. Welcher Platz am besten ist, hängt von Jahreszeit, Wolken und Gezeiten ab.",
          en: "Popular choices are Ao Nang, Railay West and the bay in front of Phra Nang with its limestone cliffs. From the water you see the cliffs as silhouettes and are separated from the beach bustle. Which spot is best depends on season, clouds and tides.",
        },
      },
      {
        q: {
          de: "Wann geht die Sonne in Krabi unter?",
          en: "What time is sunset in Krabi?",
        },
        a: {
          de: "Grob zwischen 18 und 19 Uhr; im Winterhalbjahr eher früher, in den Sommermonaten eher später. Die genaue Zeit für Ihren Tag finden Sie in einer Sonnenzeiten-App. Nach dem Untergang wird es in den Tropen schnell dunkel.",
          en: "Roughly between 6 and 7 pm; in the winter half-year more towards the earlier end, in the summer months later. You will find the exact time for your day in a sun-times app. After sunset it gets dark quickly in the tropics.",
        },
      },
      {
        q: {
          de: "Lohnt sich eine Sunset-Bootstour in Krabi?",
          en: "Is a sunset boat tour in Krabi worth it?",
        },
        a: {
          de: "Wenn Ihnen Ruhe, Platz und ein eigener Zeitplan wichtig sind, ja. Auf einem privaten Boot sehen Sie die Felsen und das Licht ohne Gedränge. Wer ein günstigeres Gruppenformat bevorzugt, kann das tun; es ist ein anderes Erlebnis.",
          en: "If quiet, space and your own schedule matter to you, yes. On a private boat you see the cliffs and the light without crowds. If you prefer a cheaper group format, you can do that; it is a different experience.",
        },
      },
      {
        q: {
          de: "Was kostet eine private Sunset-Tour in Krabi?",
          en: "How much does a private sunset boat tour in Krabi cost?",
        },
        a: {
          de: `Die 4 Islands Sunset Tour kostet ${tourPriceText("4-islands-sunset", "de")} THB pro Boot für bis zu 12 Gäste. Die Sunset-Verlängerung einer Ganztagestour bis 19:00 Uhr kostet ${tourPriceText("sunset-extension", "de")} THB pro Boot zusätzlich zum Tourpreis.`,
          en: `The 4 Islands Sunset Tour costs ${tourPriceText("4-islands-sunset", "en")} THB per boat for up to 12 guests. The sunset extension of a full-day trip until 7 pm costs ${tourPriceText("sunset-extension", "en")} THB per boat on top of the tour price.`,
        },
      },
      {
        q: {
          de: "Wie lange dauert eine Sunset-Tour ab Ao Nang & Krabi Town?",
          en: "How long is a sunset tour from Ao Nang & Krabi Town?",
        },
        a: {
          de: "Die 4 Islands Sunset Tour dauert drei Stunden, von 17:00 bis 20:00 Uhr. Wer den ganzen Tag auf dem Wasser verbringen möchte, bucht eine Ganztagestour (09:00–17:00 Uhr) mit Sunset-Verlängerung bis 19:00 Uhr.",
          en: "The 4 Islands Sunset Tour takes three hours, from 5 pm to 8 pm. If you want to spend the whole day on the water, book a full-day trip (9 am–5 pm) with the sunset extension until 7 pm.",
        },
      },
    ],
    related: [
      "koh-poda-guide",
      "railay-phra-nang-cave",
      "krabi-sunset-time-by-month",
      "krabi-tides-guide",
    ],
    tourIds: ["4-islands-sunset", "4-islands"],
    image: IMG.sunsetCat,
  },
  /* ───────────────────────── Seasickness tips ───────────────────────── */
  {
    slug: "krabi-boat-seasickness-tips",
    category: "insider",
    short: { de: "Seekrank-Tipps", en: "Seasickness tips" },
    primaryKeyword: "Seekrank Bootstour Krabi",
    keywords: [
      "Seekrank Bootstour Krabi",
      "Seekrankheit Speedboot Thailand",
      "Seekrank Phi Phi Tour",
      "was hilft gegen Seekrankheit Bootstour",
      "Katamaran Seekrankheit",
      "Seekrankheit Kinder Bootstour",
      "seasick Krabi boat tour",
      "Krabi speedboat motion sickness",
      "catamaran seasickness Krabi",
      "seasickness kids boat trip Thailand",
      "will I get seasick on a Krabi island tour",
    ],
    title: {
      de: "Seekrank in Krabi? Tipps für die Bootstour",
      en: "Seasick on a Krabi Boat Tour? Practical Tips",
    },
    metaDescription: {
      de: "Seekrank auf der Bootstour in Krabi? Bester Sitzplatz, Timing, Essen und Ausrüstung – plus warum ein ruhiges, privates Boot den Unterschied macht.",
      en: "Seasick on a boat tour in Krabi? Best seat, timing, food and gear – plus how a private boat with your own pace, route and timing can make the ride easier.",
    },
    h1: {
      de: "Seekrank auf der Bootstour in Krabi? So bleibt der Tag entspannt",
      en: "Seasick on a Krabi boat tour? How to keep the day relaxed",
    },
    intro: {
      de: "Fast jeder, der eine Bootstour in Krabi plant, stellt sich irgendwann dieselbe Frage: Werde ich seekrank? Die ehrliche Antwort lautet: Das lässt sich nicht für jeden vorhersagen. Manche Menschen spüren auf dem Wasser nie etwas, andere werden schon bei leichtem Seegang blass. Entscheidend sind Seegang, Gewöhnung, Tagesform und ein paar Dinge, die Sie beeinflussen können. Dieser Guide bündelt die gängigen, vorsichtig formulierten Tipps für Speedboot-Touren rund um Krabi: was Sie vor der Fahrt essen und lassen sollten, wo Sie am besten sitzen, wie Sie Route und Uhrzeit wählen, was Sie über Medikamente wissen sollten und warum ein privates Boot mit eigenem Tempo helfen kann. Er ersetzt keine ärztliche Beratung und verspricht keine Heilung – er soll Ihnen helfen, den Tag gut vorzubereiten.",
      en: "Almost everyone planning a boat tour in Krabi asks the same question at some point: will I get seasick? The honest answer is that it cannot be predicted for everyone. Some people never feel anything on the water, others turn pale at even a light swell. What counts is sea state, getting used to it, how you feel on the day and a few things you can influence. This guide gathers the common, carefully worded tips for speedboat tours around Krabi: what to eat and avoid before the ride, where to sit, how to choose route and time, what you should know about medication and why a private boat with its own pace can help. It does not replace medical advice and promises no cure – it is meant to help you prepare the day well.",
    },
    sections: [
      {
        h2: {
          de: "Wann Seekrankheit wahrscheinlicher ist",
          en: "When seasickness is more likely",
        },
        body: {
          de: [
            "Seekrankheit entsteht, vereinfacht gesagt, wenn Augen und Gleichgewichtsorgan widersprüchliche Signale an das Gehirn senden: Das Auge sieht ein ruhiges Boot, das Ohr spürt Bewegung. Das ist keine Schwäche, sondern eine normale Reaktion. Manche reagieren stärker, manche kaum, und die Tagesform spielt mit.",
            "Wahrscheinlicher wird es bei Wellengang, bei längeren Überfahrten, bei Müdigkeit, Hunger oder zu schwerem Essen und bei Blick auf ein Handy oder Buch. Auch die Saison spielt hinein: In der trockeneren Jahreshälfte, in der Regel von etwa November bis April, ist das Meer meist ruhiger; in den übrigen Monaten sind Wind und Wellen je nach Tag stärker. Das sind Erfahrungswerte, keine Garantie, und das Wetter kann sich von Tag zu Tag ändern.",
            "Zur Bootsgröße lässt sich nichts Pauschales sagen. Wie stark ein Boot schaukelt, hängt von Rumpf, Gewicht, Fahrweise und Wellenrichtung ab. Grundsätzlich liegt ein Katamaran mit zwei Rümpfen breiter im Wasser und rollt in der Regel weniger als ein schmales Boot. Unser Boot ist ein solcher Power-Katamaran, und der Kapitän passt das Tempo an Seegang und Gäste an – ganz ohne Bewegung ist aber kein Boot.",
          ],
          en: [
            "Seasickness occurs, in simple terms, when eyes and balance organ send contradictory signals to the brain: the eye sees a steady boat, the ear feels movement. It is not a weakness but a normal reaction. Some react strongly, some barely, and how you feel on the day plays a part.",
            "It becomes more likely with swell, on longer crossings, when tired, hungry or after a heavy meal, and when looking at a phone or book. Season plays in, too: in the drier half of the year, usually from about November to April, the sea is mostly calmer; in the other months wind and waves are stronger depending on the day. These are rules of thumb, not guarantees, and weather can change from day to day.",
            "Nothing general can be said about boat size. How much a boat rocks depends on hull, weight, handling and wave direction. As a rule, a catamaran with two hulls sits wider in the water and usually rolls less than a narrow boat. Our boat is such a power catamaran, and the captain adapts the pace to sea state and guests – but no boat is completely still.",
          ],
        },
      },
      {
        h2: {
          de: "Vor der Tour: Frühstück, Alkohol und Schlaf",
          en: "Before the tour: breakfast, alcohol and sleep",
        },
        body: {
          de: [
            "Die Vorbereitung beginnt am Abend davor. Viele Menschen werden eher seekrank, wenn sie wenig geschlafen oder am Vorabend viel Alkohol getrunken haben. Ein ruhiger Abend und ausreichend Schlaf sind eine einfache, oft unterschätzte Maßnahme. Das gilt besonders, wenn Sie am Morgen früh starten.",
            "Am Morgen selbst: nicht nüchtern fahren, aber auch nicht schwer essen. Ein leichtes Frühstück mit etwas Brot, Reis oder Obst ist für viele besser als ein üppiges, fettiges Buffet oder gar nichts. Trinken Sie ausreichend Wasser. Starken Kaffee, Alkohol und sehr fettiges Essen meiden viele vor einer Bootsfahrt; wie gut Sie das vertragen, ist individuell.",
            "Auch Gerüche zählen: starker Parfümgeruch, Sonnencreme-Dämpfe und Abgase können empfindlichen Menschen aufstoßen. Cremen Sie sich am besten schon im Hotel ein, nicht erst eng gedrängt im Boot.",
          ],
          en: [
            "Preparation starts the evening before. Many people are more likely to get seasick if they have slept little or drunk a lot the evening before. A calm evening and enough sleep are a simple, often underrated measure. This is especially true if you start early in the morning.",
            "On the morning itself: do not travel on an empty stomach, but do not eat heavily either. A light breakfast with some bread, rice or fruit is better for many than a rich, greasy buffet or nothing at all. Drink enough water. Strong coffee, alcohol and very fatty food are things many avoid before a boat ride; how well you tolerate them is individual.",
            "Smells matter too: strong perfume, sunscreen fumes and exhaust can bother sensitive people. Ideally apply sunscreen at the hotel, not crowded together in the boat.",
          ],
        },
        list: {
          de: [
            "Am Vorabend wenig Alkohol, ausreichend Schlaf",
            "Leichtes Frühstück statt nüchtern oder schwer",
            "Genug Wasser trinken, aber nicht auf einmal",
            "Sonnencreme vor der Abfahrt auftragen",
            "Kein langes Lesen oder Scrollen am Handy während der Fahrt",
          ],
          en: [
            "Little alcohol the evening before, enough sleep",
            "Light breakfast instead of empty or heavy",
            "Drink enough water, but not all at once",
            "Apply sunscreen before departure",
            "No long reading or scrolling on the phone while underway",
          ],
        },
      },
      {
        h2: {
          de: "Sitzplatz und Blick: Wo Sie bei Seekrankheit am besten sitzen",
          en: "Seat and view: where to sit if you get seasick",
        },
        body: {
          de: [
            "Der Sitzplatz macht einen Unterschied. Auf einem Boot bewegt sich der vordere Teil bei Wellen meist am stärksten, der mittlere Bereich am wenigsten. Wer empfindlich ist, setzt sich deshalb eher mittig und möglichst tief, nicht ganz vorn. Auf dem Katamaran gibt es viel Deckfläche; sagen Sie der Crew, wenn Sie einen bestimmten Platz bevorzugen.",
            "Genauso wichtig ist der Blick. Fixieren Sie den Horizont oder einen weit entfernten Punkt, statt auf die Bootswand, ein Display oder das aufgewühlte Wasser direkt neben dem Rumpf zu starren. Das hilft vielen, weil Auge und Gleichgewichtssinn dann wieder besser zusammenpassen. Ob es bei Ihnen wirkt, ist individuell.",
            "Frische Luft ist für viele hilfreich. Schatten gibt das Dach, doch wer sich flau fühlt, sitzt oft besser dort, wo Fahrtwind spürbar ist, als in einer geschlossenen Ecke. Auch ein kalter Lappen im Nacken oder ein Schluck Wasser kann angenehm sein.",
          ],
          en: [
            "Where you sit makes a difference. On a boat the front part usually moves most in waves, the middle least. If you are sensitive, sit more in the middle and as low as possible, not right at the front. Our catamaran has plenty of deck space; tell the crew if you prefer a particular spot.",
            "The view is just as important. Fix on the horizon or a distant point instead of staring at the boat wall, a display or the churned water right beside the hull. That helps many people because eyes and balance sense then fit together better again. Whether it works for you is individual.",
            "Fresh air helps many people. The roof gives shade, but if you feel queasy you often sit better where the wind of the ride is noticeable than in a closed corner. A cool cloth on the neck or a sip of water can also feel pleasant.",
          ],
        },
        tip: {
          de: "Sagen Sie es früh. Wer schon am Pier merkt, dass er empfindlich ist, sollte das der Crew sagen, bevor die Fahrt beginnt. Dann können wir Tempo, Sitzplatz und Pausen darauf abstimmen.",
          en: "Say so early. If you already notice at the pier that you are sensitive, tell the crew before the ride starts. Then we can adapt pace, seat and breaks.",
        },
      },
      {
        h2: {
          de: "Mittel gegen Seekrankheit: nur allgemeine Hinweise",
          en: "Remedies for seasickness: general notes only",
        },
        body: {
          de: [
            "Es gibt rezeptfreie und rezeptpflichtige Mittel gegen Reisekrankheit. Welches für Sie geeignet ist, kann Ihnen eine Apotheke oder Ihr Arzt sagen, auch in Thailand: Apotheken sind in Ao Nang in der Regel leicht zu finden, und das Personal kann beraten. Wir geben hier bewusst weder Wirkstoffe noch Dosierungen an, denn das gehört in ärztliche Hände.",
            "Allgemein gilt: Manche Präparate müssen vor der Abfahrt eingenommen werden, nicht erst, wenn es einem schlecht geht; lesen Sie die Packungsbeilage. Manche können Nebenwirkungen wie Müdigkeit haben, und nicht jedes passt zu jeder Person. Bei Schwangerschaft, Vorerkrankungen, regelmäßiger Medikamenteneinnahme und bei Kindern sollten Sie ärztlichen Rat einholen, bevor Sie etwas einnehmen.",
            "Probieren Sie nichts erstmals am Tag der Bootstour aus, wenn Sie es vermeiden können. Und bedenken Sie: Kein Mittel ersetzt die anderen Maßnahmen – ruhiger Vorabend, leichtes Frühstück, guter Sitzplatz und Horizont im Blick.",
          ],
          en: [
            "There are over-the-counter and prescription remedies for motion sickness. Which one suits you is something a pharmacy or your doctor can tell you, even in Thailand: pharmacies are usually easy to find in Ao Nang and the staff can advise. We deliberately give neither active ingredients nor doses here, because that belongs in medical hands.",
            "In general: some products must be taken before departure, not only once you feel unwell; read the package leaflet. Some can have side effects such as drowsiness, and not every product suits every person. In case of pregnancy, existing conditions, regular medication and with children, seek medical advice before taking anything.",
            "If you can avoid it, do not try anything for the first time on the day of the boat tour. And remember: no remedy replaces the other measures – a calm evening before, a light breakfast, a good seat and the horizon in view.",
          ],
        },
      },
      {
        h2: {
          de: "Route und Timing: früh starten, kurze Überfahrten, geschützte Buchten",
          en: "Route and timing: start early, short crossings, sheltered bays",
        },
        body: {
          de: [
            "Wer empfindlich ist, kann viel über die Planung gewinnen. In vielen Küstenregionen ist das Meer am Morgen oft ruhiger als am Nachmittag, wenn der Wind auffrischt; auch rund um Krabi ist früh am Morgen meist die angenehmste Zeit. Das ist eine Faustregel, kein Versprechen, denn jeder Tag ist anders.",
            "Eine Route mit kurzen Überfahrten und geschützten Buchten ist leichter zu vertragen als eine lange Fahrt über offenes Wasser. Strecken wie die nahe Küste rund um Railay, Phra Nang und Koh Poda liegen näher am Land als manche Ziele weiter draußen. Sagen Sie uns vorab, dass Seekrankheit ein Thema ist; dann empfehlen wir Ihnen eine Tour mit kürzeren Etappen und der Kapitän legt mehr Badestopps ein.",
            `Wer unsicher ist, startet mit einer kurzen Tour. Die 4 Islands Sunset Tour dauert drei Stunden (17:00–20:00 Uhr) und kostet ${tourPriceText("4-islands-sunset", "de")} THB pro Boot für bis zu 12 Gäste; sie bleibt in Küstennähe bei Koh Poda, Chicken Island und Phra Nang. So sehen Sie, wie Sie auf dem Wasser reagieren, bevor Sie einen längeren Tag buchen.`,
          ],
          en: [
            "If you are sensitive, planning can gain you a lot. In many coastal regions the sea is often calmer in the morning than in the afternoon when the wind freshens; around Krabi, too, early in the morning is usually the most pleasant time. That is a rule of thumb, not a promise, because every day is different.",
            "A route with short crossings and sheltered bays is easier to tolerate than a long ride over open water. Stretches such as the nearby coast around Railay, Phra Nang and Koh Poda are closer to land than some destinations further out. Tell us in advance that seasickness is an issue; then we recommend a tour with shorter legs and the captain adds more swim stops.",
            `If you are unsure, start with a short trip. The 4 Islands Sunset Tour lasts three hours (5 pm–8 pm) and costs ${tourPriceText("4-islands-sunset", "en")} THB per boat for up to 12 guests; it stays close to the coast at Koh Poda, Chicken Island and Phra Nang. That way you see how you react on the water before you book a longer day.`,
          ],
        },
      },
      {
        h2: {
          de: "Warum ein privates Boot helfen kann",
          en: "Why a private boat can help",
        },
        body: {
          de: [
            "Ein privates Boot ersetzt keine Medizin, aber es verändert ein paar Dinge, die bei Seekrankheit zählen. Sie bestimmen mit, wie schnell wir fahren, wann wir Pause machen und wo wir ankern. Wer sich flau fühlt, kann sagen: Wir halten kurz an. Das ist auf einem vollen Gruppenboot mit festem Zeitplan kaum möglich.",
            "Hinzu kommt der Platz. Bei höchstens 12 Gästen aus Ihrer eigenen Gruppe müssen Sie nicht zwischen dreißig Fremden sitzen, Sie haben freie Sicht zum Horizont, und niemand drängt Sie auf einen Platz, den Sie nicht wollen. Das Dach sorgt für Schatten, das offene Deck für frische Luft. Das sind Bedingungen, die vielen Gästen entgegenkommen; garantieren können wir sie als Mittel gegen Seekrankheit nicht.",
            "Auch die Route ist flexibel. Wir können bei rauem Wasser eher eine geschütztere Bucht wählen oder ein Ziel verschieben, statt starr nach Fahrplan zu fahren. Welche Entscheidung sicher und angenehm ist, trifft die Crew vor Ort.",
          ],
          en: [
            "A private boat does not replace medicine, but it changes a few things that matter with seasickness. You help decide how fast we go, when we take a break and where we anchor. If you feel queasy you can say: let’s stop for a moment. That is hardly possible on a full group boat with a fixed schedule.",
            "Then there is space. With no more than 12 guests from your own group you do not have to sit between thirty strangers, you have a free view of the horizon, and nobody pushes you into a seat you do not want. The roof gives shade, the open deck fresh air. These are conditions that suit many guests; we cannot guarantee them as a remedy for seasickness.",
            "The route is flexible too. In rough water we can choose a more sheltered bay or move a destination instead of sticking rigidly to a timetable. Which decision is safe and pleasant is made by the crew on site.",
          ],
        },
        tip: {
          de: "Nennen Sie uns bei der Buchung, wer im Boot empfindlich ist. Das kostet nichts und hilft uns, Route und Tempo passend zu planen.",
          en: "Tell us when booking who on board is sensitive. It costs nothing and helps us plan route and pace accordingly.",
        },
      },
      {
        h2: {
          de: "Kinder und Senioren: Seekrankheit bei der Familie",
          en: "Children and seniors: seasickness in the family",
        },
        body: {
          de: [
            "Kinder reagieren sehr unterschiedlich: manche sind vollkommen unempfindlich, andere werden schnell unruhig oder müde. Wichtig sind Pausen, leichtes Essen, Wasser und Ablenkung mit Blick nach draußen statt aufs Tablet. Medikamente für Kinder gehören immer in ärztliche oder apothekerliche Beratung; geben Sie nichts auf eigene Faust.",
            `Für Familien passt die 4 Islands Tour gut: kurze Fahrten zu Koh Poda, Chicken Island, der Tup-Sandbank und Phra Nang, flache Buchten, 09:00–17:00 Uhr, ${tourPriceText("4-islands", "de")} THB pro Boot für bis zu 12 Gäste. Schwimmwesten und Schnorchelausrüstung sind an Bord und im Preis enthalten, und Pausen stimmen Sie mit dem Kapitän ab. Mehr zum Thema Familien im Guide zu Krabi mit Kindern.`,
            "Auch ältere Gäste profitieren von Ruhe und Planung: feste Griffe beim Einsteigen, ein stabiler Sitzplatz, Pausen auf Wunsch. Wer Gleichgewichtsprobleme oder Vorerkrankungen hat, sollte vorab ärztlichen Rat einholen. Sagen Sie uns, worauf wir achten sollen; wir passen Tempo und Ablauf an.",
          ],
          en: [
            "Children react very differently: some are completely unaffected, others quickly become restless or tired. What matters are breaks, light food, water and distraction with a view outside instead of a tablet. Medication for children always belongs in medical or pharmacist advice; do not give anything on your own.",
            `For families the 4 Islands Tour works well: short rides to Koh Poda, Chicken Island, the Tup sandbar and Phra Nang, shallow bays, 9 am–5 pm, ${tourPriceText("4-islands", "en")} THB per boat for up to 12 guests. Life jackets and snorkel gear are on board and included, and you agree breaks with the captain. More about families in our guide to Krabi with kids.`,
            "Older guests also benefit from calm and planning: firm handholds when boarding, a stable seat, breaks on request. If you have balance problems or existing conditions, seek medical advice in advance. Tell us what we should pay attention to; we adapt pace and schedule.",
          ],
        },
      },
      {
        h2: {
          de: "Was tun, wenn es Ihnen schlecht wird",
          en: "What to do if you start feeling sick",
        },
        body: {
          de: [
            "Wenn Sie merken, dass Ihnen übel wird, sagen Sie es sofort. Je früher wir es wissen, desto leichter ist es, etwas zu ändern. Wir können das Tempo drosseln, an einer geschützten Stelle stoppen oder im Windschatten eine kurze Pause machen. Ein Stopp zum Baden hilft manchen Gästen ebenfalls.",
            "Frische Luft, Blick zum Horizont, kleine Schlucke Wasser und eine ruhige Position sind die üblichen ersten Schritte. Vermeiden Sie in diesem Moment Lesen, Telefonieren und Blick aufs Handy. Wer sich übergeben muss, tut das am besten an der Seite im Windschatten, nicht gegen den Wind, und mit der Crew an der Seite.",
            "Nach einer kurzen Pause geht es vielen besser. Reden Sie dann mit uns, ob Sie das Programm verkürzen oder die Route ändern möchten. Wir wollen, dass Sie den Tag genießen und nicht durchstehen.",
          ],
          en: [
            "If you notice nausea setting in, say so immediately. The earlier we know, the easier it is to change something. We can slow down, stop in a sheltered spot or take a short break in the lee. A swim stop also helps some guests.",
            "Fresh air, eyes on the horizon, small sips of water and a calm position are the usual first steps. At that moment avoid reading, phoning and looking at your phone. If you have to vomit, it is best done at the side in the lee, not into the wind, with the crew beside you.",
            "After a short break many people feel better. Then talk to us about whether you want to shorten the programme or change the route. We want you to enjoy the day, not endure it.",
          ],
        },
      },
      {
        h2: {
          de: "Longtail oder Speedboot: Was ist bei Seekrankheit besser?",
          en: "Longtail or speedboat: which is better for seasickness?",
        },
        body: {
          de: [
            "Das lässt sich nicht pauschal beantworten. Beide Bootstypen bewegen sich im Wellengang, nur auf unterschiedliche Art. Ein langsameres Boot braucht länger für dieselbe Strecke, ein schnelleres ist rascher am Ziel; beide reagieren auf Wellen unterschiedlich. Was Ihnen besser bekommt, kann nur Ihr Körper beantworten.",
            "Entscheidend sind meist andere Faktoren: Seegang, Strecke, Sitzplatz und Gruppengröße. In unserem Vergleich Longtail oder Speedboot gehen wir ausführlicher darauf ein, was die Bootstypen unterscheidet. Für empfindliche Gäste ist oft wichtiger, dass die Strecke kurz, das Wetter ruhig und der Zeitplan flexibel ist, als der Bootstyp allein.",
            "Wenn Sie unsicher sind, besprechen Sie Ihre Situation mit uns vor der Buchung. Wir sagen Ihnen ehrlich, welche Tour und welche Route wir für Sie sinnvoll finden, und ob wir bei Ihrem Wunschtermin eher zu einem anderen Tag raten.",
          ],
          en: [
            "That cannot be answered in general. Both boat types move in swell, just in different ways. A slower boat needs longer for the same distance, a faster one reaches the destination sooner; both react to waves differently. What suits you better only your body can say.",
            "Other factors usually decide: sea state, distance, seat and group size. In our comparison of longtail and speedboat we go into more detail about what distinguishes the boat types. For sensitive guests it is often more important that the distance is short, the weather calm and the schedule flexible than the boat type alone.",
            "If you are unsure, discuss your situation with us before booking. We will tell you honestly which tour and route we find sensible for you, and whether for your desired date we would rather suggest another day.",
          ],
        },
      },
    ],
    faq: [
      {
        q: {
          de: "Wird man auf einer Speedboot-Tour in Krabi seekrank?",
          en: "Will I get seasick on a speedboat tour in Krabi?",
        },
        a: {
          de: "Das kann niemand für Sie vorhersagen. Es hängt von Seegang, Tagesform und Ihrer persönlichen Empfindlichkeit ab. Viele Gäste spüren nichts, andere sind empfindlich. Mit leichtem Frühstück, gutem Sitzplatz, Horizontblick und früher Abfahrt lässt sich das Risiko für viele senken.",
          en: "Nobody can predict that for you. It depends on sea state, how you feel on the day and your personal sensitivity. Many guests feel nothing, others are sensitive. With a light breakfast, a good seat, eyes on the horizon and an early start the risk can be lowered for many.",
        },
      },
      {
        q: {
          de: "Wo sitzt man am besten bei Seekrankheit?",
          en: "Where is the best place to sit on a boat if I get seasick?",
        },
        a: {
          de: "Meist mittig und möglichst tief, weil der vordere Bootsbereich Wellen am stärksten spürt. Sitzen Sie dort, wo Sie frische Luft bekommen und den Horizont sehen. Sagen Sie der Crew, welchen Platz Sie bevorzugen.",
          en: "Usually in the middle and as low as possible, because the front of the boat feels waves most. Sit where you get fresh air and can see the horizon. Tell the crew which seat you prefer.",
        },
      },
      {
        q: {
          de: "Was hilft gegen Seekrankheit auf der Bootstour?",
          en: "What helps against seasickness on a boat trip?",
        },
        a: {
          de: "Häufig genannt werden ausreichend Schlaf, ein leichtes Frühstück, wenig Alkohol am Vorabend, Blick zum Horizont und frische Luft. Zu Medikamenten fragen Sie bitte Ihre Apotheke oder Ihren Arzt; wir geben keine Dosierungen oder Wirkstoffe an.",
          en: "Commonly mentioned are enough sleep, a light breakfast, little alcohol the evening before, eyes on the horizon and fresh air. For medication please ask your pharmacy or doctor; we give no doses or active ingredients.",
        },
      },
      {
        q: {
          de: "Ist Longtail besser gegen Seekrankheit als Speedboot?",
          en: "Is a longtail better than a speedboat for seasickness?",
        },
        a: {
          de: "Das lässt sich nicht pauschal sagen. Beide Typen bewegen sich im Seegang, nur unterschiedlich. Oft zählen Strecke, Wetter, Sitzplatz und Gruppengröße mehr als der Bootstyp. Besprechen Sie Ihre Situation vorab mit uns.",
          en: "That cannot be said in general. Both types move in swell, just differently. Distance, weather, seat and group size often matter more than the boat type. Discuss your situation with us beforehand.",
        },
      },
      {
        q: {
          de: "Kann ich mit Kindern Inselhopping in Krabi machen, wenn sie leicht seekrank werden?",
          en: "Can I go island hopping in Krabi with kids if they get seasick?",
        },
        a: {
          de: "Ja, mit Planung: kurze Strecken, flache Buchten, Pausen, leichtes Essen und Platz mit frischer Luft. Die 4 Islands Tour mit kurzen Etappen passt dafür gut. Medikamente für Kinder bitte nur nach ärztlicher oder apothekerlicher Beratung.",
          en: "Yes, with planning: short stretches, shallow bays, breaks, light food and a seat with fresh air. The 4 Islands Tour with its short legs suits that well. Please give medication to children only after medical or pharmacist advice.",
        },
      },
    ],
    related: [
      "longtail-vs-speedboat-krabi",
      "krabi-with-kids",
      "boat-day-packing-list-etiquette",
      "best-time-to-visit-krabi",
    ],
    tourIds: ["4-islands"],
    image: IMG.boat,
  },
];
