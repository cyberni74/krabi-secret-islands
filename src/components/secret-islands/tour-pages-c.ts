import type { TourPageContent } from "./tour-pages";

/**
 * Landing-page copy for the tours, part 3 (private fishing trips, max. 8 guests, 8 gear sets).
 * Same fact discipline as parts 1 and 2: price, times, depth zone, inclusions and the gear note are rendered from TOURS /
 * FISHING_GEAR_NOTE (content.ts). No catch promises, species or fishing methods are claimed here.
 */
export const TOUR_PAGES_C: Record<string, TourPageContent> = {
  "fishing-4-islands": {
    title: { de: "Angeltour Krabi: 4-Islands-Zone, privat", en: "Fishing Trip Krabi: 4 Islands Zone, Private Boat" },
    description: {
      de: "Private Angeltour ab Ao Nang & Krabi Town in der 4-Islands-Zone, 15–25 m Tiefe: 08:00–17:00 Uhr, bis 8 Gäste, mit oder ohne Schnorcheln. Ein Preis pro Boot.",
      en: "Private fishing trip from Ao Nang & Krabi Town in the 4 Islands zone, 15–25 m deep: 8 am–5 pm, up to 8 guests, with or without snorkelling. One price per boat.",
    },
    h1: { de: "Angeltour Krabi: 4-Islands-Zone im privaten Katamaran", en: "Fishing Trip Krabi: the 4 Islands Zone on a Private Catamaran" },
    intro: {
      de: "Die Angelzone der 4 Islands liegt vor Ao Nang in 15–25 m Wassertiefe und ist der leichteste Einstieg ins Angeln auf der Andamanensee. Sie fahren mit dem privaten Katamaran, bis zu 8 Gäste, ohne fremde Gruppe, und bestimmen mit dem Kapitän, wie der Tag verläuft.\n\nWir starten um 08:00 Uhr und sind um 17:00 Uhr zurück. Bei der Buchung wählen Sie per Klick: Angeln + Schnorcheln oder nur Angeln. Wer zwischendurch ins Wasser möchte, nimmt die erste Variante; wer den ganzen Tag angeln will, die zweite. Ausrüstung für alle 8 Gäste ist an Bord, ebenso Wasser, Softdrinks und frisches Obst. Optional verlängern Sie bis 19:00 Uhr.",
      en: "The 4 Islands fishing zone lies off Ao Nang in 15–25 m of water and is the easiest way into fishing on the Andaman Sea. You travel on the private catamaran with up to 8 guests, no other group on board, and you decide with the captain how the day goes.\n\nWe leave at 8 am and are back at 5 pm. When booking you choose with one click: fishing + snorkelling, or fishing only. Pick the first if you want to get in the water between sessions, the second if you want to fish all day. Gear for all 8 guests is on board, and so are water, soft drinks and fresh fruit. Optionally, extend the day until 7 pm.",
    },
    audience: {
      de: "Für Familien, Freunde und Angelanfänger bis 8 Personen, die privat und ohne weite Anfahrt angeln möchten – auch wenn nicht alle in der Gruppe angeln.",
      en: "For families, friends and first-time anglers of up to 8 who want to fish privately without a long ride out – also when not everyone in the group wants to fish.",
    },
    faq: [
      {
        q: { de: "Kann ich auch nur schnorcheln statt angeln?", en: "Can I just snorkel instead of fishing?" },
        a: {
          de: "Diese Tour ist eine Angeltour. Wer vor allem schnorcheln möchte, ist mit der 4 Islands Tour besser bedient. Bei der Angeltour wählen Sie zwischen Angeln + Schnorcheln und nur Angeln.",
          en: "This is a fishing trip. If snorkelling is your main goal, the 4 Islands Tour is the better fit. On the fishing trip you choose between fishing + snorkelling and fishing only.",
        },
      },
      {
        q: { de: "Wie viele Gäste passen auf die Angeltour?", en: "How many guests can join the fishing trip?" },
        a: {
          de: "Maximal 8 Gäste, weil 8 Ausrüstungssets an Bord sind. Der Preis gilt pro Boot, nicht pro Person.",
          en: "Up to 8 guests, because there are 8 gear sets on board. The price is per boat, not per person.",
        },
      },
    ],
    related: ["fishing-phi-phi", "fishing-offshore-60-85", "4-islands"],
  },

  "fishing-phi-phi": {
    title: { de: "Angeltour Krabi: Phi-Phi-Zone, privat", en: "Fishing Trip Krabi: Phi Phi Zone, Private Boat" },
    description: {
      de: "Private Angeltour ab Ao Nang & Krabi Town in der Phi-Phi-Zone, 25–45 m Tiefe: 08:00–17:00 Uhr, bis 8 Gäste, mit oder ohne Schnorcheln. Ein Preis pro Boot.",
      en: "Private fishing trip from Ao Nang & Krabi Town in the Phi Phi zone, 25–45 m deep: 8 am–5 pm, up to 8 guests, with or without snorkelling. One price per boat.",
    },
    h1: { de: "Angeltour Krabi: Phi-Phi-Zone im privaten Katamaran", en: "Fishing Trip Krabi: the Phi Phi Zone on a Private Catamaran" },
    intro: {
      de: "Die Phi-Phi-Zone liegt weiter draußen als die 4 Islands, in 25–45 m Wassertiefe. Sie fahren mit dem privaten Katamaran, bis zu 8 Gäste, ohne fremde Gruppe, und angeln dort, wo das Wasser tiefer ist als in Küstennähe.\n\nWir starten um 08:00 Uhr und sind um 17:00 Uhr zurück. Bei der Buchung wählen Sie per Klick: Angeln + Schnorcheln oder nur Angeln. Ausrüstung für alle 8 Gäste, Wasser, Softdrinks und frisches Obst sind an Bord. Wer länger auf dem Wasser bleiben möchte, bucht die Sunset-Verlängerung bis 19:00 Uhr dazu. Der Kapitän richtet die Route nach Seegang und Wetter des Tages.",
      en: "The Phi Phi zone lies further out than the 4 Islands, in 25–45 m of water. You travel on the private catamaran with up to 8 guests, no other group on board, and fish where the water is deeper than close to the coast.\n\nWe leave at 8 am and are back at 5 pm. When booking you choose with one click: fishing + snorkelling, or fishing only. Gear for all 8 guests, water, soft drinks and fresh fruit are on board. If you want more time on the water, add the sunset extension until 7 pm. The captain sets the route by the day's sea state and weather.",
    },
    audience: {
      de: "Für Angelfreunde bis 8 Personen, die tieferes Wasser als in der 4-Islands-Zone suchen, aber noch keinen Offshore-Tag von zwölf Stunden möchten.",
      en: "For anglers in groups of up to 8 who want deeper water than the 4 Islands zone but not yet a twelve-hour offshore day.",
    },
    faq: [
      {
        q: { de: "Was unterscheidet die Phi-Phi-Zone von der 4-Islands-Zone?", en: "How does the Phi Phi zone differ from the 4 Islands zone?" },
        a: {
          de: "Die Wassertiefe: 25–45 m statt 15–25 m. Zeiten (08:00–17:00 Uhr), Gästezahl (max. 8) und die Wahl zwischen Angeln + Schnorcheln und nur Angeln sind gleich.",
          en: "The water depth: 25–45 m instead of 15–25 m. Times (8 am–5 pm), guest limit (max. 8) and the choice between fishing + snorkelling and fishing only are the same.",
        },
      },
      {
        q: { de: "Kann ich die Tour bis 19:00 Uhr verlängern?", en: "Can I extend the trip until 7 pm?" },
        a: {
          de: "Ja, die Sunset-Verlängerung ist bei der 4-Islands- und der Phi-Phi-Zone buchbar. Sie wird bei der Buchung per Klick ausgewählt.",
          en: "Yes, the sunset extension can be booked for the 4 Islands and Phi Phi zones. You pick it with one click when booking.",
        },
      },
    ],
    related: ["fishing-4-islands", "fishing-offshore-60-85", "phi-phi"],
  },

  "fishing-offshore-60-85": {
    title: { de: "Offshore-Angeln Krabi: 60–85 m, privat", en: "Offshore Fishing Krabi: 60–85 m, Private Boat" },
    description: {
      de: "Private Offshore-Angeltour ab Ao Nang & Krabi Town in 60–85 m Tiefe: 06:00–18:00 Uhr, bis 8 Gäste, nur Angeln. Ein Preis pro Boot, Ausrüstung für 8 Gäste.",
      en: "Private offshore fishing trip from Ao Nang & Krabi Town in 60–85 m of water: 6 am–6 pm, up to 8 guests, fishing only. One price per boat, gear for 8 guests.",
    },
    h1: { de: "Offshore-Angeln Krabi: 60–85 m Tiefe im privaten Katamaran", en: "Offshore Fishing Krabi: 60–85 m Deep on a Private Catamaran" },
    intro: {
      de: "Auf dieser Tour fahren wir weit hinaus auf die Andamanensee, in 60–85 m Wassertiefe. Es ist ein langer Tag nur zum Angeln: Abfahrt um 06:00 Uhr, Rückkehr um 18:00 Uhr, bis zu 8 Gäste auf dem privaten Katamaran.\n\nAusrüstung für alle 8 Gäste ist an Bord, ebenso Wasser, Softdrinks und frisches Obst und Schwimmwesten. Schnorcheln gehört nicht zum Programm. Die Route und die genauen Angelplätze legt der Kapitän nach Wetter und Seegang des Tages fest; bei schwerer See kann eine Tour verschoben werden. Eine Sunset-Verlängerung gibt es bei den Offshore-Touren nicht, weil der Tag ohnehin bis 18:00 Uhr dauert.",
      en: "On this trip we head far out onto the Andaman Sea, into 60–85 m of water. It is a long day for fishing only: leave at 6 am, back at 6 pm, up to 8 guests on the private catamaran.\n\nGear for all 8 guests is on board, and so are water, soft drinks, fresh fruit and life jackets. Snorkelling is not part of the programme. The captain sets the route and the exact fishing spots by the day's weather and sea state; in heavy seas a trip can be moved. There is no sunset extension on the offshore trips because the day already runs until 6 pm.",
    },
    audience: {
      de: "Für erfahrene Angler und Gruppen bis 8 Personen, die einen ganzen Tag draußen auf dem offenen Meer verbringen möchten.",
      en: "For experienced anglers and groups of up to 8 who want a whole day out on the open sea.",
    },
    faq: [
      {
        q: { de: "Gibt es bei den Offshore-Touren Schnorcheln?", en: "Is there snorkelling on the offshore trips?" },
        a: {
          de: "Nein. Die Offshore-Touren sind reine Angeltouren. Schnorcheln gibt es nur bei den Touren in der 4-Islands- und Phi-Phi-Zone.",
          en: "No. The offshore trips are fishing only. Snorkelling is offered only on the 4 Islands and Phi Phi zone trips.",
        },
      },
      {
        q: { de: "Wie lange dauert der Tag?", en: "How long is the day?" },
        a: {
          de: "Zwölf Stunden: Abfahrt 06:00 Uhr, Rückkehr 18:00 Uhr.",
          en: "Twelve hours: departure at 6 am, back at 6 pm.",
        },
      },
    ],
    related: ["fishing-offshore-100-180", "fishing-phi-phi", "fishing-4-islands"],
  },

  "fishing-offshore-100-180": {
    title: { de: "Offshore-Angeln Krabi: 100–180 m, privat", en: "Offshore Fishing Krabi: 100–180 m, Private Boat" },
    description: {
      de: "Private Tiefsee-Angeltour ab Ao Nang & Krabi Town in 100–180 m Tiefe: 06:00–18:00 Uhr, bis 8 Gäste, nur Angeln. Ein Preis pro Boot, Ausrüstung für 8 Gäste.",
      en: "Private deep-water fishing trip from Ao Nang & Krabi Town in 100–180 m of water: 6 am–6 pm, up to 8 guests, fishing only. One price per boat, gear for 8 guests.",
    },
    h1: { de: "Offshore-Angeln Krabi: 100–180 m Tiefe im privaten Katamaran", en: "Offshore Fishing Krabi: 100–180 m Deep on a Private Catamaran" },
    intro: {
      de: "Die tiefste Variante unserer Angeltouren führt in 100–180 m Wassertiefe, noch weiter hinaus als die 60–85-m-Tour. Es ist ein langer Tag nur zum Angeln: Abfahrt um 06:00 Uhr, Rückkehr um 18:00 Uhr, bis zu 8 Gäste auf dem privaten Katamaran.\n\nAusrüstung für alle 8 Gäste ist an Bord, ebenso Wasser, Softdrinks, frisches Obst und Schwimmwesten. Schnorcheln gehört nicht zum Programm. Der Kapitän entscheidet nach Wetter und Seegang über Route und Angelplätze; bei schwerer See kann eine Tour verschoben werden. Eine Sunset-Verlängerung gibt es hier nicht, weil der Tag ohnehin bis 18:00 Uhr dauert.",
      en: "The deepest of our fishing trips goes into 100–180 m of water, even further out than the 60–85 m trip. It is a long day for fishing only: leave at 6 am, back at 6 pm, up to 8 guests on the private catamaran.\n\nGear for all 8 guests is on board, and so are water, soft drinks, fresh fruit and life jackets. Snorkelling is not part of the programme. The captain decides route and fishing spots by the day's weather and sea state; in heavy seas a trip can be moved. There is no sunset extension here because the day already runs until 6 pm.",
    },
    audience: {
      de: "Für erfahrene Angler und Gruppen bis 8 Personen, die das tiefste Wasser unserer Touren suchen und einen langen Tag einplanen.",
      en: "For experienced anglers and groups of up to 8 who want the deepest water we fish and are happy to plan a long day.",
    },
    faq: [
      {
        q: { de: "Was ist der Unterschied zur Offshore-Tour mit 60–85 m?", en: "How is it different from the 60–85 m offshore trip?" },
        a: {
          de: "Die Wassertiefe (100–180 m statt 60–85 m). Zeiten (06:00–18:00 Uhr), Gästezahl (max. 8) und Ausrüstung sind gleich.",
          en: "The water depth (100–180 m instead of 60–85 m). Times (6 am–6 pm), guest limit (max. 8) and gear are the same.",
        },
      },
      {
        q: { de: "Was passiert bei schlechtem Wetter?", en: "What happens in bad weather?" },
        a: {
          de: "Der Kapitän entscheidet nach Wetter und Seegang. Bei schwerer See kann die Tour verschoben werden; wir stimmen das mit Ihnen ab.",
          en: "The captain decides by weather and sea state. In heavy seas the trip can be moved; we agree this with you.",
        },
      },
    ],
    related: ["fishing-offshore-60-85", "fishing-phi-phi", "fishing-4-islands"],
  },
};
