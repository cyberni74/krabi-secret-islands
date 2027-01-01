import { tourPriceText } from "./price-text";
import type { GuideArticleInput } from "./types";

/**
 * Film & TV locations around Krabi, Phang Nga Bay, Phi Phi and Khao Lak.
 * Fact policy: only widely documented facts; uncertain details are phrased carefully or left out.
 * No film stills, no quotes, no plot spoilers. Images are own AI-generated place scenes (no film material).
 */
export const MOVIE_ARTICLES: GuideArticleInput[] = [
  {
    slug: "krabi-movie-locations-james-bond-the-beach",
    category: "insider",
    short: { de: "Film-Drehorte", en: "Movie locations" },
    primaryKeyword: "Filme gedreht in Krabi",
    keywords: [
      "Filme gedreht in Krabi",
      "Drehorte Krabi",
      "James Bond Island Film",
      "The Beach Drehort",
      "Maya Bay The Beach",
      "Phang Nga Bay movie locations",
      "movies filmed in Krabi",
      "Krabi film locations",
      "Der Mann mit dem goldenen Colt Drehort",
      "Mann mit dem goldenen Colt Drehort",
      "Krabi Filmkulisse",
      "The Beach Drehort Maya Bay",
      "Man with the Golden Gun island",
      "Krabi movie locations tour"
    ],
    title: {
      de: "Filme in Krabi gedreht: James Bond, The Beach & mehr",
      en: "Movies Filmed in Krabi: James Bond, The Beach & More",
    },
    metaDescription: {
      de: "Welche Filme wurden in Krabi und der Phang Nga Bucht gedreht? James Bond Island, Maya Bay (The Beach) und mehr – Drehorte, Regeln und Routen per Boot ab Ao Nang.",
      en: "Which movies were filmed in Krabi and Phang Nga Bay? James Bond Island, Maya Bay (The Beach) and more – locations, park rules and boat routes from Ao Nang.",
    },
    h1: {
      de: "Filme in Krabi gedreht: Die Drehorte von James Bond, The Beach & Co. per Boot entdecken",
      en: "Movies filmed in Krabi: visiting the James Bond and The Beach locations by boat",
    },
    intro: {
      de: "Kaum eine Küste der Welt hat so viele Leinwand-Momente geliefert wie die Andamanensee rund um Krabi und die Phang Nga Bucht. Filme gedreht in Krabi und der Nachbarschaft – das sind Der Mann mit dem goldenen Colt, The Beach, Der Morgen stirbt nie und neuere Produktionen. Die Drehorte selbst sind keine Kulissen, sondern echte Orte, die Sie heute besuchen können: Felsnadeln, Kalksteinwände, Lagunen und Stelzendörfer. Dieser Guide ordnet ein, was wo gedreht wurde, was Sie dort heute sehen, welche Regeln gelten und wie Sie die Drehorte mit einem privaten Katamaran entspannter erleben.",
      en: "Few coastlines have given the big screen as many memorable backdrops as the Andaman Sea around Krabi and Phang Nga Bay. Movies filmed in Krabi and its neighbourhood include The Man with the Golden Gun, The Beach, Tomorrow Never Dies and several newer productions. The locations are not sets but real places you can visit today: rock needles, limestone walls, lagoons and stilt villages. This guide sorts out what was filmed where, what you can see there now, which rules apply and how to experience the locations more relaxed on a private catamaran.",
    },
    sections: [
      {
        h2: {
          de: "Welche Filme wurden in Krabi und der Phang Nga Bucht gedreht?",
          en: "Which movies were filmed in Krabi and Phang Nga Bay?",
        },
        body: {
          de: [
            "Die kurze Antwort: mehrere, und zwar mit sehr unterschiedlichem Hintergrund. Manche Orte wurden durch einen einzigen Film weltberühmt, andere dienten als Ersatz für Schauplätze in anderen Ländern, wieder andere sind Drehorte neuerer Großproduktionen. Wichtig ist eine saubere Trennung: Krabi und die Phi-Phi-Inseln gehören zur Provinz Krabi, die Phang Nga Bucht mit James Bond Island und Khao Lak zur Nachbarprovinz Phang Nga.",
            "Die folgende Übersicht nennt nur Produktionen, deren Drehorte in der Region gut dokumentiert sind. Wo die Quellenlage dünn oder widersprüchlich ist, steht das ausdrücklich dabei – lieber eine Angabe weniger als eine falsche.",
            "Alle Orte in diesem Artikel sind echte, öffentlich zugängliche Landschaften. Wir beschreiben sie aus Sicht eines Bootsausflugs und zeigen keine Filmszenen; die Bilder in diesem Artikel sind eigene Ortsdarstellungen und keine Standbilder aus Filmen.",
          ],
          en: [
            "The short answer: several, and with very different backgrounds. Some places became world famous through a single film, others stood in for locations in other countries, and still others are settings of recent big productions. It helps to keep the geography straight: Krabi and the Phi Phi islands belong to Krabi province, while Phang Nga Bay with James Bond Island and Khao Lak belong to the neighbouring province of Phang Nga.",
            "The overview below lists only productions whose locations in the region are well documented. Where the sources are thin or contradictory, we say so explicitly – better one claim fewer than one wrong claim.",
            "All places in this article are real, publicly accessible landscapes. We describe them from the point of view of a boat trip and do not show film scenes; the pictures in this article are our own depictions of the places, not stills from any film.",
          ],
        },
        list: {
          de: [
            "Der Mann mit dem goldenen Colt (1974): Khao Phing Kan und Koh Tapu in der Phang Nga Bucht – heute James Bond Island",
            "Der Morgen stirbt nie (1997): Phang Nga Bucht, die im Film für die Ha-Long-Bucht in Vietnam einsprang",
            "The Beach (2000): Maya Bay auf Koh Phi Phi Leh in der Provinz Krabi",
            "The Impossible (2012): Khao Lak in der Provinz Phang Nga – ein Film über die Tsunami-Katastrophe von 2004",
            "Neuere Produktionen: unter anderem Jurassic World: Rebirth (2025) und die Serie Alien: Earth (2025) mit Drehs in Südthailand",
          ],
          en: [
            "The Man with the Golden Gun (1974): Khao Phing Kan and Koh Tapu in Phang Nga Bay – today’s James Bond Island",
            "Tomorrow Never Dies (1997): Phang Nga Bay, which stood in for Ha Long Bay in Vietnam",
            "The Beach (2000): Maya Bay on Koh Phi Phi Leh in Krabi province",
            "The Impossible (2012): Khao Lak in Phang Nga province – a film about the 2004 tsunami disaster",
            "Newer productions: among others Jurassic World: Rebirth (2025) and the series Alien: Earth (2025), with shoots in southern Thailand",
          ],
        },
        tip: {
          de: "Filmorte sind selten die ruhigsten Orte – gerade deshalb lohnt sich der Zeitpunkt. Wer die Drehorte früh am Morgen oder am späten Nachmittag besucht, sieht dieselben Felsen und Buchten mit einem Bruchteil der Besucher.",
          en: "Film locations are rarely the quietest places – which is exactly why timing matters. If you visit them early in the morning or in the late afternoon, you see the same rocks and bays with a fraction of the visitors.",
        },
      },
      {
        h2: {
          de: "Der Mann mit dem goldenen Colt (1974): James Bond Island",
          en: "The Man with the Golden Gun (1974): James Bond Island",
        },
        body: {
          de: [
            "Der neunte Bond-Film, 1974 unter der Regie von Guy Hamilton mit Roger Moore als 007 und Christopher Lee als Gegenspieler Scaramanga, machte aus einer kaum bekannten Felsengruppe einen Welt-Hotspot. Gedreht wurde unter anderem in Hongkong und in Südthailand; die Außenaufnahmen am Versteck des Gegenspielers entstanden an Khao Phing Kan und Koh Tapu in der Phang Nga Bucht. Seither nennen Reisende den Ort James Bond Island, und der Name ist so hartnäckig, dass er auf Schildern, in Reiseführern und auf Bootsfahrplänen steht.",
            "Zur Zeit der Dreharbeiten war die Gegend nach allem, was berichtet wird, noch kein Touristenziel; die Infrastruktur war minimal. Das ist heute kaum vorstellbar, denn der kleine Strand von Khao Phing Kan zählt zu den meistbesuchten Haltepunkten der Region.",
            "Was Sie heute sehen: Khao Phing Kan ist ein Paar aneinanderlehnender Felsen – der Name wird meist als „sich aneinander lehnende Berge“ übersetzt. Davor steht im Wasser Koh Tapu, die schlanke Felsnadel, die oben breiter ist als unten. Sie ist nach gängigen Angaben rund 20 Meter hoch und liegt etwa 40 Meter vom Ufer entfernt. Beide gehören zum Ao Phang Nga Nationalpark.",
            "Wichtig für Ihre Planung: An die Felsnadel selbst darf man mit dem Boot nicht nah heranfahren, zum Schutz des Felsens. Auf der Hauptinsel gibt es einen kurzen Strandabschnitt, Souvenirstände und Aussichtswege; je nach Tag und Tageszeit kann es dort sehr voll sein.",
          ],
          en: [
            "The ninth Bond film, directed by Guy Hamilton in 1974 with Roger Moore as 007 and Christopher Lee as the villain Scaramanga, turned a barely known group of rocks into a world hotspot. Shooting took place in Hong Kong and southern Thailand, among other places; the exterior shots at the villain’s hideout were made at Khao Phing Kan and Koh Tapu in Phang Nga Bay. Ever since, travellers have called the place James Bond Island, and the name is so persistent that it appears on signs, in guidebooks and on boat itineraries.",
            "From everything that is reported, the area was not yet a tourist destination at the time of filming; infrastructure was minimal. Hard to imagine today, because the small beach at Khao Phing Kan is one of the most visited stops in the region.",
            "What you see today: Khao Phing Kan is a pair of rocks leaning against each other – the name is usually translated as “mountains leaning on each other”. In front of it stands Koh Tapu in the water, the slender rock needle that is wider at the top than at the bottom. According to commonly given figures it is around 20 metres tall and roughly 40 metres from the shore. Both belong to Ao Phang Nga National Park.",
            "Important for your planning: to protect the needle itself, boats may not approach it. On the main island there is a short beach, souvenir stalls and viewing paths; depending on the day and time it can be very crowded there.",
          ],
        },
        list: {
          de: [
            "Lage: Phang Nga Bucht, Ao Phang Nga Nationalpark",
            "Anreise: per Boot; ein Tagesausflug ab Ao Nang ist gut machbar",
            "Beste Zeit: früh am Morgen oder später Nachmittag – mittags ist es am vollsten",
            "Regel: Koh Tapu nicht anfahren, Abstand halten",
            "Eintritt: Nationalparkgebühr, in der Regel pro Person; Ob und in welcher Höhe an Ihrem Ziel eine Eintrittsgebühr anfällt, erfahren Sie bei der Buchung.",
          ],
          en: [
            "Location: Phang Nga Bay, Ao Phang Nga National Park",
            "Getting there: by boat; a day trip from Ao Nang is quite doable",
            "Best time: early in the morning or late afternoon – midday is busiest",
            "Rule: do not approach Koh Tapu, keep your distance",
            "Entry: national park fee, usually per person; Whether and how much of an entrance fee applies at your destination, you will learn when booking.",
          ],
        },
        tip: {
          de: "Das stimmungsvollste Foto von Koh Tapu entsteht oft nicht am Hauptstrand, sondern vom Wasser aus mit etwas Abstand und den Karstfelsen der Bucht im Hintergrund. Ausführlicher beschreibt das unser Guide zu James Bond Island.",
          en: "The most atmospheric photo of Koh Tapu is often not taken from the main beach but from the water at a distance, with the bay’s karst towers behind it. Our James Bond Island guide covers this in more detail.",
        },
      },
      {
        h2: {
          de: "Der Morgen stirbt nie (1997): Phang Nga Bucht als Ersatz für Vietnam",
          en: "Tomorrow Never Dies (1997): Phang Nga Bay standing in for Vietnam",
        },
        body: {
          de: [
            "Mit Pierce Brosnan als Bond kehrte die Reihe 1997 nach Südthailand zurück, in dem Film unter der Regie von Roger Spottiswoode. Interessant daran: Die Handlung spielt unter anderem an der Ha-Long-Bucht in Vietnam. Gedreht wurde dort jedoch nicht – nach verbreiteten Berichten gab es Probleme mit den Drehgenehmigungen –, stattdessen sprang die Phang Nga Bucht ein. Die Karstlandschaft der beiden Buchten ähnelt sich tatsächlich verblüffend: Kalksteintürme, die steil aus grünem Wasser ragen.",
            "Welche Felsen im Detail für den Film genutzt wurden, ist in den Quellen weniger eindeutig dokumentiert als bei dem Film von 1974. Wir nennen deshalb bewusst keine einzelne Insel, sondern verweisen auf die Bucht als Ganzes. Für Besucher ist das ohnehin die bessere Lehre: Der Reiz der Phang Nga Bucht liegt nicht in einem einzigen Fotostopp, sondern in der Landschaft zwischen den Stopps.",
            "Für Ihren Ausflug bedeutet das: Wer die Bucht mit dem Boot durchquert, erlebt genau diese Kulisse – die Felsen wachsen aus dem Wasser, Mangroven säumen die Kanäle, und bei Morgennebel wirkt die Szenerie fast unwirklich.",
          ],
          en: [
            "With Pierce Brosnan as Bond, the series returned to southern Thailand in 1997, in the film directed by Roger Spottiswoode. The interesting part: the story is set, among other places, at Ha Long Bay in Vietnam. It was not shot there, though – according to widespread reports there were problems with filming permits – and Phang Nga Bay stepped in instead. The karst landscapes of the two bays really are strikingly similar: limestone towers rising steeply from green water.",
            "Which rocks exactly were used for the film is less clearly documented in the sources than for the 1974 film. We therefore deliberately name no single island but refer to the bay as a whole. For visitors that is the better lesson anyway: the appeal of Phang Nga Bay lies not in one photo stop but in the landscape between the stops.",
            "For your trip this means: crossing the bay by boat gives you exactly this backdrop – the rocks grow out of the water, mangroves line the channels, and in morning mist the scenery looks almost unreal.",
          ],
        },
      },
      {
        h2: {
          de: "The Beach (2000): Maya Bay auf Koh Phi Phi Leh",
          en: "The Beach (2000): Maya Bay on Koh Phi Phi Leh",
        },
        body: {
          de: [
            "The Beach ist die Verfilmung des Romans von Alex Garland (1996) unter der Regie von Danny Boyle, mit Leonardo DiCaprio in der Hauptrolle. Der Film kam im Jahr 2000 in die Kinos. Gedreht wurde unter anderem an der Maya Bay auf Koh Phi Phi Leh, der unbewohnten kleineren Insel der Phi-Phi-Gruppe in der Provinz Krabi. Wer den Film kennt, weiß, dass die Geschichte von einem versteckten Paradies handelt – und die Ironie ist, dass der reale Drehort danach alles andere als versteckt blieb.",
            "Maya Bay ist eine kleine, fast kreisrunde Bucht, die von hohen Kalksteinwänden auf drei Seiten umschlossen wird. Genau diese Form macht den Reiz aus: Das Wasser ist geschützt, das Licht fällt wie in einen Amphitheater-Rahmen, und die Bucht wirkt wie ein eigener, abgeschlossener Raum.",
            "Nach dem Film wurde die Bucht zu einem der berühmtesten Strände der Welt. Mehr dazu, was das für die Natur bedeutete und wie sie sich seit der Schließung erholt, lesen Sie im nächsten Abschnitt.",
          ],
          en: [
            "The Beach is the film adaptation of Alex Garland’s 1996 novel, directed by Danny Boyle and starring Leonardo DiCaprio. It reached cinemas in 2000. It was filmed, among other places, at Maya Bay on Koh Phi Phi Leh, the smaller uninhabited island of the Phi Phi group in Krabi province. Anyone who knows the film knows that the story is about a hidden paradise – and the irony is that the real location stayed anything but hidden afterwards.",
            "Maya Bay is a small, almost circular bay enclosed by tall limestone walls on three sides. That shape is exactly what gives it its charm: the water is sheltered, the light falls as if into an amphitheatre, and the bay feels like a separate, self-contained room.",
            "After the film the bay became one of the most famous beaches in the world. What that meant for nature and how the bay has recovered since its closure is covered in the next section.",
          ],
        },
        list: {
          de: [
            "Lage: Koh Phi Phi Leh, Provinz Krabi; Teil der Phi-Phi-Inselgruppe",
            "Anreise: nur per Boot – ab Ao Nang in einem Tagesausflug machbar",
            "Wichtig: Boote legen nicht mehr in der Bucht an, sondern an einem Steg auf der Rückseite der Insel",
            "Ergänzende Stopps: Pileh-Lagune, Viking Cave, Bamboo Island",
          ],
          en: [
            "Location: Koh Phi Phi Leh, Krabi province; part of the Phi Phi island group",
            "Getting there: by boat only – a day trip from Ao Nang is doable",
            "Important: boats no longer dock in the bay itself but at a jetty on the back of the island",
            "Add-on stops: Pileh Lagoon, Viking Cave, Bamboo Island",
          ],
        },
      },
      {
        h2: {
          de: "Die Maya Bay nach dem Film: Umbau, Klage und Erholung",
          en: "Maya Bay after the film: alterations, lawsuit and recovery",
        },
        body: {
          de: [
            "Zu einer ehrlichen Geschichte über The Beach gehört die Kontroverse. Berichten zufolge ließ die Produktion die Bucht für den Dreh umgestalten: Es wurden Sanddünen verändert, Kokospalmen gepflanzt und Pflanzen entfernt, um den Strand breiter und „paradiesischer“ wirken zu lassen. Umweltschützer kritisierten, dass damit natürliche Barrieren verschwanden und der Strand anfälliger für Erosion wurde.",
            "Daraus wurde ein langer Rechtsstreit. Ende der 1990er Jahre klagten lokale Umweltschützer und Vertreter der Provinz Krabi; verklagt wurden nicht nur die Filmgesellschaft, sondern auch thailändische Behörden. Nach Medienberichten bestätigten die Gerichte in den folgenden Jahren die Vorwürfe teilweise, und im September 2022 – mehr als zwei Jahrzehnte nach dem Dreh – entschied Thailands Oberster Gerichtshof laut Berichten, dass die beteiligte Produktionsfirma eine zuvor vereinbarte Summe von 10 Millionen Baht für die Wiederherstellung zahlen soll. Weitere Details der Verfahren sind in den Quellen unterschiedlich dargestellt; für diesen Artikel genügt der Kern: Die Folgen des Drehs beschäftigten Gerichte sehr lange.",
            "Parallel litt die Bucht unter dem Erfolg. Zeitweise kamen nach Berichten täglich mehrere tausend Besucher, Boote ankerten auf dem Riff und beschädigten Korallen. Im Juni 2018 wurde Maya Bay zunächst für einige Monate geschlossen; im Oktober 2018 verlängerte die Nationalparkbehörde die Schließung auf unbestimmte Zeit, weil die Schäden größer waren als gedacht. In dieser Zeit wurden Korallenfragmente gerettet und neu angepflanzt, und schon Ende 2018 meldeten Beobachter Schwarzspitzen-Riffhaie in der Bucht – ein Zeichen, dass sich das Ökosystem erholte.",
            "Am 1. Januar 2022 öffnete die Bucht wieder, mit klaren Regeln: Boote dürfen nicht mehr in die Bucht, Schwimmen in der Bucht ist nicht erlaubt (damit Korallen und Haie Ruhe haben), der Aufenthalt ist zeitlich begrenzt und die Besucherzahl wird begrenzt. Zusätzlich bleibt Maya Bay jedes Jahr für rund zwei Monate geschlossen; zuletzt war das für 2026 der Zeitraum vom 1. August bis 30. September. Die genauen Regeln und Daten legt die Nationalparkbehörde fest und ändert sie gelegentlich – bitte vor Ihrer Reise aktuell prüfen.",
          ],
          en: [
            "An honest story about The Beach includes the controversy. According to reports, the production had the bay reshaped for filming: sand dunes were altered, coconut palms were planted and vegetation was removed to make the beach wider and more “paradise-like”. Conservationists criticised that natural barriers disappeared and the beach became more prone to erosion.",
            "This turned into a long legal dispute. In the late 1990s local conservationists and representatives of Krabi province went to court; the defendants included not only the film company but also Thai authorities. According to media reports the courts partly confirmed the allegations over the following years, and in September 2022 – more than two decades after the shoot – Thailand’s Supreme Court reportedly ruled that the production company involved should pay a previously agreed sum of 10 million baht towards restoration. Further details of the proceedings are presented differently in different sources; for this article the core is enough: the consequences of the shoot occupied the courts for a very long time.",
            "At the same time the bay suffered from its own success. At times, according to reports, several thousand visitors came per day, and boats anchored on the reef and damaged coral. In June 2018 Maya Bay was first closed for a few months; in October 2018 the national park authority extended the closure indefinitely because the damage was greater than expected. During that time coral fragments were rescued and replanted, and as early as the end of 2018 observers reported blacktip reef sharks in the bay – a sign that the ecosystem was recovering.",
            "On 1 January 2022 the bay reopened with clear rules: boats may no longer enter the bay, swimming in the bay is not allowed (to give coral and sharks peace), the length of stay is limited and visitor numbers are capped. In addition, Maya Bay stays closed for around two months every year; most recently, for 2026, that was 1 August to 30 September. The exact rules and dates are set by the national park authority and occasionally changed – please check the current status before you travel.",
          ],
        },
        tip: {
          de: "Auch wenn Maya Bay geschlossen ist, lohnt sich ein Phi-Phi-Tag: Pileh-Lagune, Viking Cave und Bamboo Island liegen in der Nähe, und die Bucht selbst lässt sich vom Wasser aus aus der Ferne betrachten. Ob und wo Baden erlaubt ist, hängt von den aktuellen Parkregeln ab – Ihr Kapitän kennt den Stand des Tages.",
          en: "Even when Maya Bay is closed, a Phi Phi day is worthwhile: Pileh Lagoon, Viking Cave and Bamboo Island are nearby, and the bay itself can be seen from the water at a distance. Whether and where swimming is allowed depends on the current park rules – your captain knows the status of the day.",
        },
      },
      {
        h2: {
          de: "The Impossible (2012): Khao Lak – mit Respekt besucht",
          en: "The Impossible (2012): Khao Lak – visited with respect",
        },
        body: {
          de: [
            "The Impossible ist kein Abenteuerfilm, sondern ein Drama über die Tsunami-Katastrophe vom 26. Dezember 2004. Regie führte der Spanier J. A. Bayona, in den Hauptrollen spielen Naomi Watts, Ewan McGregor und Tom Holland. Der Film erzählt die wahre Geschichte einer spanischen Familie, die den Tsunami in Thailand überlebte. Gedreht wurde nach übereinstimmenden Berichten hauptsächlich in Khao Lak in der Provinz Phang Nga, darunter an dem Hotel, in dem die reale Familie damals wohnte, sowie in einem Krankenhaus in der Gegend; die Dreharbeiten fanden zwischen Ende 2010 und Anfang 2011 statt. Einige Quellen nennen zusätzlich Phuket und Krabi. Die aufwendigen Wasseraufnahmen entstanden laut Berichten in einem Wassertank in Spanien.",
            "Dieser Abschnitt hat einen anderen Ton als die übrigen, und das mit Absicht. Der Tsunami hat im Dezember 2004 an der Andamanenküste Thailands, auch in Khao Lak, Krabi und auf den Phi-Phi-Inseln, unermessliches Leid verursacht. Für viele Menschen vor Ort ist das keine Filmkulisse, sondern Erinnerung. Die Gegend hat sich seither wieder aufgebaut; Gedenkstätten erinnern an die Opfer.",
            "Khao Lak liegt nördlich von Phuket und ist von Krabi aus eine Landreise, keine Bootsfahrt. Unsere Touren fahren dort nicht hin. Wenn Sie Khao Lak besuchen, tun Sie es als Reisende, nicht als Filmtouristen: Fragen Sie nicht nach „Drehorten“, sondern besuchen Sie die Gedenkstätten ruhig und respektvoll, fotografieren Sie keine Menschen ohne Erlaubnis und kleiden Sie sich entsprechend.",
          ],
          en: [
            "The Impossible is not an adventure film but a drama about the tsunami disaster of 26 December 2004. It was directed by the Spaniard J. A. Bayona and stars Naomi Watts, Ewan McGregor and Tom Holland. The film tells the true story of a Spanish family who survived the tsunami in Thailand. According to consistent reports it was filmed mainly in Khao Lak in Phang Nga province, including at the hotel where the real family was staying at the time and at a hospital in the area; shooting took place between late 2010 and early 2011. Some sources additionally name Phuket and Krabi. The elaborate water scenes were reportedly shot in a water tank in Spain.",
            "This section has a different tone from the others, on purpose. In December 2004 the tsunami caused immeasurable suffering on Thailand’s Andaman coast, including Khao Lak, Krabi and the Phi Phi islands. For many people there this is not a film set but a memory. The area has been rebuilt since; memorials commemorate the victims.",
            "Khao Lak lies north of Phuket and from Krabi it is an overland trip, not a boat ride. Our tours do not go there. If you visit Khao Lak, do it as a traveller, not as a film tourist: do not ask about “locations”, visit the memorials quietly and respectfully, do not photograph people without permission and dress accordingly.",
          ],
        },
      },
      {
        h2: {
          de: "Neuere Produktionen: Jurassic World, Alien: Earth und Hotelkulissen",
          en: "Newer productions: Jurassic World, Alien: Earth and hotel sets",
        },
        body: {
          de: [
            "Südthailand ist bei internationalen Produktionen weiter beliebt. Nach Berichten der thailändischen Tourismusbehörde und von Medien wurden für Jurassic World: Rebirth (2025, Regie Gareth Edwards) Szenen in Südthailand gedreht, darunter in der Provinz Krabi (genannt werden etwa Railay Beach und der Wasserfall Huai To im Khao Phanom Bencha Nationalpark), in der Phang Nga Bucht und in Trang. Für die Serie Alien: Earth (2025) werden in Berichten ebenfalls Orte in Krabi und Phang Nga genannt, darunter Railay und bekannte Felsformationen; was davon im Bild genau zu sehen ist, geben die Berichte jedoch unterschiedlich an.",
            "Auch The Hangover Part II (2011) hat eine Verbindung nach Krabi: Dort soll nach Berichten ein Luxushotel als Kulisse gedient haben. Das ist eine Hotel-, keine Bootsgeschichte – und deshalb für Ihren Bootsausflug nicht relevant.",
            "Warum wir diese Titel nur kurz erwähnen: Bei neueren Produktionen ändern sich Angaben schnell, und viele Berichte stammen aus Tourismuswerbung. Wir zählen daher nur, was mehrfach genannt wird, und lassen offen, welche Szene wo entstand. Unsere Touren folgen festen Routen; welcher Drehort auf welcher Tour liegt, sehen Sie in den Routenvorschlägen unten.",
          ],
          en: [
            "Southern Thailand remains popular with international productions. According to reports from the Thai tourism authority and the media, scenes for Jurassic World: Rebirth (2025, directed by Gareth Edwards) were shot in southern Thailand, including in Krabi province (Railay Beach and the Huai To waterfall in Khao Phanom Bencha National Park are mentioned), in Phang Nga Bay and in Trang. For the series Alien: Earth (2025), reports likewise name places in Krabi and Phang Nga, including Railay and well-known rock formations; what exactly appears on screen, however, is stated differently in different reports.",
            "The Hangover Part II (2011) also has a link to Krabi: according to reports a luxury hotel served as a set there. That is a hotel story, not a boat story – and therefore not relevant to your boat trip.",
            "Why we mention these titles only briefly: for newer productions the details change quickly, and many reports come from tourism marketing. We therefore count only what is mentioned repeatedly and leave open which scene was shot where. Our tours follow fixed routes; which location lies on which tour is shown in the route suggestions below.",
          ],
        },
      },
      {
        h2: {
          de: "Drehorte per Boot besuchen: Routenvorschlag",
          en: "Visiting the locations by boat: route suggestions",
        },
        body: {
          de: [
            "Die beiden großen Film-Landschaften liegen in entgegengesetzten Richtungen: Phang Nga Bucht im Norden und Osten, Phi Phi im Süden. Beides an einem Tag zu kombinieren, ist unrealistisch und würde den Reiz nehmen. Besser sind zwei getrennte Tage – oder Sie wählen einen davon und kombinieren ihn mit der Hong-Lagune. Die Vorschläge unten sind Orientierungen, keine festen Fahrpläne; Wetter, Gezeiten und Besucherandrang bestimmen am Ende die Reihenfolge.",
            `Route A – Phang Nga Bucht (Bond-Landschaft): Unsere Kombi James Bond Island + Hong Island startet um 09:00 Uhr in Ao Nang oder Krabi Town, führt durch die Kalksteinlandschaft der Phang Nga Bucht zur Felsnadel Koh Tapu vor Khao Phing Kan und danach zum Schwimmen und Schnorcheln in die Hong-Lagune. Zurück sind Sie um 17:00 Uhr; der Preis liegt bei ${tourPriceText("james-bond-hong", "de")} THB pro Boot für bis zu 12 Gäste. Das Stelzendorf Koh Panyee ist kein fester Stopp dieser Route.`,
            `Route B – Phi Phi (The-Beach-Landschaft): Unsere Phi Phi Island Tour mit dem privaten Katamaran läuft von 09:00 bis 17:00 Uhr und führt zu Maya Bay, in die Pileh-Lagune, vorbei an der Viking Cave und zur Strandpause nach Bamboo Island (${tourPriceText("phi-phi", "de")} THB pro Boot, bis zu 12 Gäste). Weil der Kapitän die Reihenfolge der Stopps an den Andrang des Tages anpassen kann, umgehen Sie die vollsten Zeitfenster oft besser als mit einem Gruppenboot.`,
            "Route C – zwei Tage, zwei Filmwelten: Wer eine Woche in Ao Nang bleibt, kann Phang Nga und Phi Phi auf zwei Tage verteilen. Legen Sie Phi Phi auf die ruhigere Wochenzeit und planen Sie einen Reservepuffer für Wetter ein.",
          ],
          en: [
            "The two big movie landscapes lie in opposite directions: Phang Nga Bay to the north and east, Phi Phi to the south. Combining both in one day is unrealistic and would take away the charm. Two separate days are better – or you pick one and combine it with Hong Lagoon. The suggestions below are guidelines, not fixed timetables; weather, tides and crowds decide the final order.",
            `Route A – Phang Nga Bay (the Bond landscape): Our James Bond Island + Hong Island combo leaves Ao Nang or Krabi Town at 9 am, crosses the limestone landscape of Phang Nga Bay to the Koh Tapu needle off Khao Phing Kan and then heads to Hong Lagoon for a swim and snorkel. You are back at 5 pm; the price is ${tourPriceText("james-bond-hong", "en")} THB per boat for up to 12 guests. The stilt village of Koh Panyee is not a fixed stop on this route.`,
            `Route B – Phi Phi (the Beach landscape): Our Phi Phi Island Tour by private catamaran runs from 9 am to 5 pm and takes you to Maya Bay, into Pileh Lagoon, past Viking Cave and to Bamboo Island for a beach break (${tourPriceText("phi-phi", "en")} THB per boat, up to 12 guests). Because the captain can adapt the order of the stops to the day’s crowds, you often avoid the busiest windows better than on a group boat.`,
            "Route C – two days, two movie worlds: if you stay a week in Ao Nang you can spread Phang Nga and Phi Phi over two days. Put Phi Phi on a quieter day of the week and plan a weather buffer.",
          ],
        },
        list: {
          de: [
            "Phang Nga Bucht: Khao Phing Kan & Koh Tapu, Kalksteinlandschaft, auf unserer Kombi danach die Hong-Lagune",
            "Phi Phi Leh: Maya Bay (Steg auf der Rückseite), Pileh-Lagune, Viking Cave",
            "Timing und Reihenfolge der Stopps sind der wichtigste Hebel gegen Menschenmassen",
            "Schnorchelausrüstung und Schwimmwesten sind bei uns im Preis enthalten",
          ],
          en: [
            "Phang Nga Bay: Khao Phing Kan & Koh Tapu, the limestone landscape, then Hong Lagoon on our combo",
            "Phi Phi Leh: Maya Bay (jetty on the back side), Pileh Lagoon, Viking Cave",
            "Timing and the order of stops are the most important lever against crowds",
            "Snorkel gear and life jackets are included in our price",
          ],
        },
      },
      {
        h2: { de: "Beste Zeit & Gezeiten", en: "Best time & tides" },
        body: {
          de: [
            "Die ruhigere Jahreszeit mit meist glatterer See ist in der Regel die Trockenzeit etwa von November bis April. In der Regenzeit sind Ausflüge wetterabhängig; bei rauer See fällt manche Fahrt aus oder wird umgeplant. Die Phang Nga Bucht ist durch die vielen Inseln im Allgemeinen geschützter als die offene See zu den Phi-Phi-Inseln – das kann die Wahl des Ziels beeinflussen. Genaueres finden Sie in unserem Guide zur besten Reisezeit.",
            "Die Gezeiten spielen vor allem in der Phang Nga Bucht eine Rolle. Manche Lagunen und Durchfahrten, etwa bei Koh Roi, sind nur in einem bestimmten Wasserstand gut erreichbar; bei Hochwasser kommen Sie bequem hinein, bei niedrigem Wasser kann es flach werden. Unser Tide-Guide erklärt Ebbe und Flut an der Küste von Krabi im Detail.",
            "Die Tageszeit ist wichtiger als die Jahreszeit. Egal ob Phi Phi oder James Bond Island: Der frühe Vormittag und der späte Nachmittag sind weich im Licht und leer an Menschen. Mittags ist es am vollsten und das Licht am härtesten.",
          ],
          en: [
            "The calmer season with usually smoother seas is, as a rule, the dry season from about November to April. In the rainy season trips depend on the weather; in rough seas some trips are cancelled or rescheduled. Phang Nga Bay, thanks to its many islands, is generally more sheltered than the open water towards the Phi Phi islands – that can influence the choice of destination. You will find more in our guide to the best time to visit.",
            "Tides matter mostly in Phang Nga Bay. Some lagoons and passages, for example at Koh Roi, are only easily accessible at a certain water level; at high tide you get in comfortably, at low tide it can get shallow. Our tide guide explains ebb and flood on Krabi’s coast in detail.",
            "Time of day matters more than season. Whether Phi Phi or James Bond Island: early morning and late afternoon are soft in light and empty of people. Midday is busiest and the light is harshest.",
          ],
        },
        tip: {
          de: "Fragen Sie bei der Anfrage nach den Gezeiten Ihres Wunschtages. Innerhalb der Tour passt der Kapitän die Reihenfolge der Stopps daran an: Lagunen bei passendem Wasserstand, Fotostopps bei gutem Licht.",
          en: "When you enquire, ask about the tides on your preferred day. Within the tour the captain adapts the order of stops to them: lagoons at the right water level, photo stops in good light.",
        },
      },
      {
        h2: { de: "Foto-Tipps ohne Menschenmassen", en: "Photo tips without the crowds" },
        body: {
          de: [
            "Filmorte sind Fotoorte – und genau deshalb stehen dort viele Menschen im Bild. Mit diesen Handgriffen werden Ihre Aufnahmen ruhiger und persönlicher.",
          ],
          en: [
            "Film locations are photo locations – which is exactly why many people end up in the frame. With these habits your pictures become calmer and more personal.",
          ],
        },
        list: {
          de: [
            "Früh starten: Das weiche Morgenlicht und die leeren Strände sind der größte Unterschied.",
            "Vom Wasser aus fotografieren: Koh Tapu wirkt mit etwas Abstand, vom Boot aus, oft am schönsten und ohne Menschen im Bild.",
            "Mit dem Wetter spielen: Morgennebel und dramatische Wolken über den Karstfelsen geben Bildern Tiefe.",
            "Hochformat und Querformat: Felsnadeln leben im Hochformat, Buchten wie Maya Bay im Querformat.",
            "Menschen als Maßstab, nicht als Hauptmotiv: Eine einzelne Person am Strand gibt Größe; Menschenmengen nicht.",
            "Drohne: In Nationalparks gelten Regeln, Drohnenflüge sind nicht überall erlaubt. Klären Sie das vorher – Details in unserem Guide zu Foto- und Drohnen-Spots.",
          ],
          en: [
            "Start early: soft morning light and empty beaches make the biggest difference.",
            "Shoot from the water: Koh Tapu often looks best from a distance on the boat, without people in the frame.",
            "Play with the weather: morning mist and dramatic clouds over the karst towers give pictures depth.",
            "Portrait and landscape: rock needles come alive in portrait, bays like Maya Bay in landscape.",
            "People as scale, not as the main subject: one person on a beach gives size; crowds do not.",
            "Drone: rules apply in national parks and drone flights are not allowed everywhere. Clarify this beforehand – details in our guide to photo and drone spots.",
          ],
        },
        tip: {
          de: "Planen Sie für Fotos bewusst Zeit ein. Mit einem privaten Boot warten Sie nicht auf eine Gruppe, sondern bleiben, bis das Licht stimmt.",
          en: "Deliberately plan time for photos. With a private boat you do not wait for a group; you stay until the light is right.",
        },
      },
      {
        h2: {
          de: "Respekt vor Natur & Einheimischen (Nationalpark-Regeln)",
          en: "Respect for nature & locals (national park rules)",
        },
        body: {
          de: [
            "Die berühmten Drehorte liegen in geschützten Gebieten: James Bond Island im Ao Phang Nga Nationalpark, Maya Bay im Phi-Phi-Gebiet mit eigenen Regeln. Die Gebühren und Regeln legt die Nationalparkbehörde fest und sie ändern sich gelegentlich. Ob und in welcher Höhe an Ihrem Ziel eine Eintrittsgebühr anfällt, erfahren Sie bei der Buchung.",
            "Aus Sicht des Naturschutzes ist die Lehre aus Maya Bay einfach: Sensible Orte brauchen Pausen. Wenn eine Bucht geschlossen ist oder Baden verboten ist, hat das einen Grund. Halten Sie sich daran, auch wenn Sie dann „nur“ vom Boot aus schauen.",
          ],
          en: [
            "The famous locations lie in protected areas: James Bond Island in Ao Phang Nga National Park, Maya Bay in the Phi Phi area with its own rules. Fees and rules are set by the national park authority and change from time to time. Whether and how much of an entrance fee applies at your destination, you will learn when booking.",
            "From a conservation point of view, the lesson of Maya Bay is simple: sensitive places need breaks. If a bay is closed or swimming is prohibited, there is a reason. Stick to it, even if that means you “only” look from the boat.",
          ],
        },
        list: {
          de: [
            "Nichts mitnehmen, nichts zurücklassen: keine Muscheln, keine Korallen, kein Müll.",
            "Keine Tiere füttern, Riffhaie und Fische nicht berühren.",
            "Riffschonende Sonnencreme verwenden und nicht auf Korallen stehen.",
            "Abstand zu Koh Tapu und anderen geschützten Felsen halten.",
            "In Dörfern wie Koh Panyee respektvoll kleiden, besonders in der Nähe der Moschee, und vor Porträts fragen.",
            "Lärm vermeiden: Wo viele Menschen leben oder Tiere brüten, ist Ruhe ein Teil der Erfahrung.",
          ],
          en: [
            "Take nothing, leave nothing: no shells, no coral, no rubbish.",
            "Do not feed animals and do not touch reef sharks or fish.",
            "Use reef-safe sunscreen and do not stand on coral.",
            "Keep your distance from Koh Tapu and other protected rocks.",
            "Dress respectfully in villages such as Koh Panyee, especially near the mosque, and ask before taking portraits.",
            "Avoid noise: where many people live or animals breed, quiet is part of the experience.",
          ],
        },
      },
      {
        h2: {
          de: "So passen unsere Touren zu den Drehorten",
          en: "How our tours fit the film locations",
        },
        body: {
          de: [
            "Wir sind ein privater Katamaran-Charter ab Ao Nang & Krabi Town für bis zu 12 Gäste, mit einem Preis pro Boot. Das hilft bei Drehorten besonders: Sie teilen das Boot mit niemandem und stimmen Tempo und Aufenthaltsdauer an den Stopps mit dem Kapitän ab. Schnorcheln, Schwimmen und Entspannen sind Teil der Touren; Schnorchelausrüstung, Schwimmwesten, Wasser, Softdrinks und Obst sind enthalten.",
            `Wer die Phi-Phi-Landschaft von The Beach sehen möchte, ist mit der Phi Phi Island Tour (${tourPriceText("phi-phi", "de")} THB pro Boot) gut aufgehoben. Wer die Bond-Landschaft der Phang Nga Bucht erleben möchte, bucht die Kombi James Bond Island + Hong Island (${tourPriceText("james-bond-hong", "de")} THB pro Boot). Beide sind Ganztagestouren von 09:00 bis 17:00 Uhr, auf Wunsch mit Sunset-Verlängerung bis 19:00 Uhr.`,
            "Eine ehrliche Anmerkung: Wir versprechen keine Filmszenen und keine Garantie auf leere Strände. Berühmte Orte bleiben berühmt. Aber mit guter Planung und einem privaten Boot sehen Sie sie anders als die meisten Besucher.",
          ],
          en: [
            "We are a private catamaran charter from Ao Nang & Krabi Town for up to 12 guests, priced per boat. That helps especially at film locations: you share the boat with no one and agree the pace and time at each stop with the captain. Snorkelling, swimming and relaxing are part of the tours; snorkel gear, life jackets, water, soft drinks and fruit are included.",
            `If you want to see the Phi Phi landscape of The Beach, the Phi Phi Island Tour (${tourPriceText("phi-phi", "en")} THB per boat) is a good fit. If you want to experience the Bond landscape of Phang Nga Bay, book the James Bond Island + Hong Island combo (${tourPriceText("james-bond-hong", "en")} THB per boat). Both are full-day trips from 9 am to 5 pm, optionally extended to 7 pm for the sunset.`,
            "One honest note: we do not promise film scenes or a guarantee of empty beaches. Famous places stay famous. But with good planning and a private boat you will see them differently from most visitors.",
          ],
        },
      },
    ],
    faq: [
      {
        q: { de: "Welche Filme wurden in Krabi gedreht?", en: "Which movies were filmed in Krabi?" },
        a: {
          de: "In der Provinz Krabi wurde vor allem The Beach (2000) gedreht, an der Maya Bay auf Koh Phi Phi Leh. In der benachbarten Phang Nga Bucht entstanden Der Mann mit dem goldenen Colt (1974) und Der Morgen stirbt nie (1997). Neuere Produktionen wie Jurassic World: Rebirth und die Serie Alien: Earth sollen laut Berichten ebenfalls in der Region gedreht haben.",
          en: "In Krabi province, The Beach (2000) was filmed above all, at Maya Bay on Koh Phi Phi Leh. In neighbouring Phang Nga Bay, The Man with the Golden Gun (1974) and Tomorrow Never Dies (1997) were shot. Newer productions such as Jurassic World: Rebirth and the series Alien: Earth are also reported to have filmed in the region.",
        },
      },
      {
        q: { de: "Wo wurde The Beach gedreht?", en: "Where was The Beach filmed?" },
        a: {
          de: "Der Film wurde unter anderem an der Maya Bay auf Koh Phi Phi Leh gedreht, einer unbewohnten Insel der Phi-Phi-Gruppe in der Provinz Krabi. Sie erreichen die Bucht nur per Boot, zum Beispiel ab Ao Nang.",
          en: "The film was shot, among other places, at Maya Bay on Koh Phi Phi Leh, an uninhabited island of the Phi Phi group in Krabi province. You can only reach the bay by boat, for example from Ao Nang.",
        },
      },
      {
        q: { de: "Darf man in die Maya Bay?", en: "Can you visit Maya Bay?" },
        a: {
          de: "Ja, die Bucht ist seit dem 1. Januar 2022 wieder für Besucher geöffnet, aber mit Regeln: Boote legen an einem Steg auf der Rückseite der Insel an, Schwimmen in der Bucht ist nicht erlaubt, der Aufenthalt ist begrenzt, und die Bucht ist jedes Jahr für rund zwei Monate geschlossen (zuletzt 1. August bis 30. September). Regeln und Termine können sich ändern, bitte aktuell prüfen.",
          en: "Yes, the bay has been open to visitors again since 1 January 2022, but with rules: boats dock at a jetty on the back of the island, swimming in the bay is not allowed, the length of stay is limited, and the bay closes for around two months every year (most recently 1 August to 30 September). Rules and dates can change, so please check the current status.",
        },
      },
      {
        q: { de: "Kann man auf James Bond Island aussteigen?", en: "Can you get off the boat at James Bond Island?" },
        a: {
          de: "Ja, an Khao Phing Kan gibt es einen kleinen Strand, an dem Boote anlegen und Besucher aussteigen. Die berühmte Felsnadel Koh Tapu liegt jedoch vor dem Ufer im Wasser; ihr darf man sich mit dem Boot nicht nähern. Sie sehen sie vom Strand und vom Wasser aus. Es wird in der Regel eine Nationalparkgebühr erhoben.",
          en: "Yes, at Khao Phing Kan there is a small beach where boats land and visitors get off. The famous rock needle of Koh Tapu, however, stands in the water off the shore; boats may not approach it. You see it from the beach and from the water. A national park fee is usually charged.",
        },
      },
      {
        q: { de: "Wo wurde James Bond Island gedreht – welcher Film war das?", en: "Which James Bond film was shot at James Bond Island?" },
        a: {
          de: "Es war Der Mann mit dem goldenen Colt von 1974 (The Man with the Golden Gun), der neunte Bond-Film mit Roger Moore. Die Außenaufnahmen am Versteck des Gegenspielers entstanden an Khao Phing Kan und Koh Tapu in der Phang Nga Bucht. Der Film Der Morgen stirbt nie (1997) nutzte die Phang Nga Bucht später als Ersatz für Vietnam.",
          en: "It was The Man with the Golden Gun from 1974, the ninth Bond film with Roger Moore. The exterior shots at the villain’s hideout were made at Khao Phing Kan and Koh Tapu in Phang Nga Bay. Tomorrow Never Dies (1997) later used Phang Nga Bay as a stand-in for Vietnam.",
        },
      },
      {
        q: { de: "Wann ist die beste Zeit für die Drehorte?", en: "When is the best time to visit the film locations?" },
        a: {
          de: "Tageszeit ist wichtiger als Jahreszeit: früh am Morgen oder am späten Nachmittag ist es leerer und das Licht weicher. Die ruhigere Saison ist in der Regel die Trockenzeit von etwa November bis April. Maya Bay ist jedes Jahr für rund zwei Monate geschlossen; zuletzt war das im August und September.",
          en: "Time of day matters more than season: early in the morning or late in the afternoon it is emptier and the light softer. The calmer season is usually the dry season from about November to April. Maya Bay closes for around two months every year; most recently that was August and September.",
        },
      },
      {
        q: { de: "Kann man alle Drehorte an einem Tag sehen?", en: "Can you see all the locations in one day?" },
        a: {
          de: "Nein, das ist nicht empfehlenswert. Phang Nga Bucht und Phi Phi liegen in unterschiedlichen Richtungen, und beide brauchen Zeit. Besser sind zwei getrennte Tage – oder Sie wählen den Ort, der Sie mehr reizt.",
          en: "No, that is not recommended. Phang Nga Bay and Phi Phi lie in different directions and both need time. Two separate days are better – or you choose the place that appeals to you more.",
        },
      },
      {
        q: { de: "Wo wurde The Impossible gedreht, und kann man das besuchen?", en: "Where was The Impossible filmed, and can you visit?" },
        a: {
          de: "Der Film entstand nach Berichten hauptsächlich in Khao Lak in der Provinz Phang Nga. Khao Lak ist von Krabi aus eine Landreise und kein Ziel unserer Boot-Touren. Der Film behandelt die Tsunami-Katastrophe von 2004 – wenn Sie die Gegend besuchen, tun Sie es respektvoll und besuchen Sie Gedenkstätten ruhig.",
          en: "According to reports the film was shot mainly in Khao Lak in Phang Nga province. Khao Lak is an overland trip from Krabi and not a destination of our boat tours. The film deals with the 2004 tsunami disaster – if you visit the area, do so respectfully and visit memorials quietly.",
        },
      },
    ],
    related: [
      "james-bond-island-phang-nga-bay",
      "phi-phi-maya-bay-early-morning",
      "koh-kudu-koh-nok",
      "krabi-tides-guide",
    ],
    tourIds: ["james-bond-hong", "phi-phi"],
    image: "/images/james-bond-island-tour-private-catamaran-phang-nga.webp",
    images: [
      {
        src: "/bilder/book-krabi-boat-khao-phing-kan-strand-phang-nga-bucht-drehort.webp",
        alt: {
          de: "Strandbucht Khao Phing Kan in der Phang Nga Bucht mit Felswand und der Felsnadel Koh Tapu im Hintergrund in der goldenen Stunde",
          en: "Khao Phing Kan beach cove in Phang Nga Bay with a rock face and the Koh Tapu needle in the background at golden hour",
        },
      },
      {
        src: "/bilder/book-krabi-boat-maya-bay-phi-phi-leh-luftaufnahme-kalksteinwaende.webp",
        alt: {
          de: "Luftaufnahme der menschenleeren Maya Bay auf Koh Phi Phi Leh mit türkisem Wasser und Kalksteinwänden",
          en: "Aerial view of an empty Maya Bay on Koh Phi Phi Leh with turquoise water and limestone walls",
        },
      },
      {
        src: "/bilder/book-krabi-boat-koh-panyee-schwimmendes-dorf-phang-nga-bucht.webp",
        alt: {
          de: "Stelzendorf Koh Panyee vor einem Felsen in der Phang Nga Bucht",
          en: "The stilt village of Koh Panyee in front of a rock in Phang Nga Bay",
        },
      },
      {
        src: "/bilder/book-krabi-boat-pileh-lagune-phi-phi-leh-smaragdgruenes-wasser.webp",
        alt: {
          de: "Luftaufnahme der Pileh-Lagune auf Phi Phi Leh mit smaragdgrünem Wasser zwischen Kalksteinfelsen",
          en: "Aerial view of Pileh Lagoon on Phi Phi Leh with emerald-green water between limestone cliffs",
        },
      },
    ],
  },
];
