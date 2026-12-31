/**
 * Tour landing pages: /tours (overview of all tours) and /tours/<slug> (one tour).
 * Same shell as the Insider Guide (GuideShell: header, floating dock, footer). The site is English only, so these pages
 * always render the `en` side of the {de,en} content objects (`useTourLang`), regardless of a saved language choice.
 */
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronDown, ChevronRight, Clock, Fish, Flag, MapPin, Sailboat, Sparkles, Sunset, Users } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BRAND, TOURS, altFor, type L, type Tour } from "../secret-islands/content";
import { GlassCard, SectionTitle, btn } from "../secret-islands/fx";
import { formatTHB, useSI } from "../secret-islands/store";
import { BOAT_FACTS, FISHING_GEAR_NOTE, MAX_GUESTS, SUNSET_EXTENSION, tourMaxGuests, formatHours, formatTime, getTourPage, parkFeeText, stopName, tourFaq, tourStarts } from "../secret-islands/tour-pages";
import { TOUR_GROUPS, TOUR_SLUGS } from "../secret-islands/tour-slugs";
import { SmartImage } from "../secret-islands/ui";
import type { GuideCard } from "./guide-meta";
import type { GuideLang } from "./guide-helpers";
import { ArticleCard, GuideShell } from "./guide-ui";

const bi = (l: L, lang: GuideLang) => l[lang];
/** The tour pages are English only (the site language is English; visitors translate with the browser / Google Translate). */
const useTourLang = (): GuideLang => "en";

/* ───────── Breadcrumb ───────── */
function TourBreadcrumb({ tourName }: { tourName?: string }) {
  const lang = useTourLang();
  return (
    <nav aria-label={lang === "de" ? "Brotkrümelnavigation" : "Breadcrumb"} className="mb-5">
      <ol className="flex flex-wrap items-center gap-1 text-[13px] font-semibold text-slate-300">
        <li>
          <Link to="/" className="inline-flex min-h-8 items-center rounded hover:text-white">
            {lang === "de" ? "Startseite" : "Home"}
          </Link>
        </li>
        <li className="inline-flex items-center gap-1">
          <ChevronRight aria-hidden className="size-3.5 text-slate-500" />
          {tourName ? (
            <Link to="/tours" className="inline-flex min-h-8 items-center rounded hover:text-white">
              {lang === "de" ? "Touren" : "Tours"}
            </Link>
          ) : (
            <span aria-current="page" className="text-cyan-200">
              {lang === "de" ? "Touren" : "Tours"}
            </span>
          )}
        </li>
        {tourName ? (
          <li className="inline-flex min-w-0 items-center gap-1">
            <ChevronRight aria-hidden className="size-3.5 text-slate-500" />
            <span aria-current="page" className="text-cyan-200">
              {tourName}
            </span>
          </li>
        ) : null}
      </ol>
    </nav>
  );
}

/* ───────── Shared cards ───────── */
/** Whole card is one real link to the tour page (crawlable, ≥ 44 px touch target). */
export function TourLinkCard({ tour }: { tour: Tour }) {
  const lang = useTourLang();
  return (
    <GlassCard as="article" className="group h-full overflow-hidden">
      <Link to="/tours/$slug" params={{ slug: TOUR_SLUGS[tour.id] }} className="flex h-full flex-col">
        <div className="relative aspect-[16/10] overflow-hidden rounded-t-3xl">
          <SmartImage
            src={tour.image}
            alt={altFor(tour.image)[lang]}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="si-fallback size-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-si-navy/85 via-transparent to-transparent" />
          <span className="si-glass absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold">
            <Clock className="size-3.5 text-cyan-300" /> {bi(tour.duration, lang)}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-extrabold leading-snug text-white">{bi(tour.title, lang)}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{bi(tour.short, lang)}</p>
          <p className="mt-auto pt-4 text-sm text-slate-300">
            <span className="si-text-gradient text-xl font-extrabold">{formatTHB(tour.price)}</span>{" "}
            {lang === "de" ? `pro Boot · bis ${tourMaxGuests(tour)} Gäste` : `per boat · up to ${tourMaxGuests(tour)} guests`}
          </p>
          <span className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-cyan-300 transition group-hover:gap-2.5">
            {lang === "de" ? "Details & Ablauf" : "Details & itinerary"}
            <ArrowRight className="size-4" />
          </span>
        </div>
      </Link>
    </GlassCard>
  );
}

/* ───────── Tour page ───────── */
export function TourLandingPage({ slug, articles }: { slug: string; articles: GuideCard[] }) {
  return (
    <GuideShell>
      <TourView slug={slug} articles={articles} />
    </GuideShell>
  );
}

function SectionH2({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
      {children}
    </h2>
  );
}

function TourView({ slug, articles }: { slug: string; articles: GuideCard[] }) {
  const lang = useTourLang();
  const openBooking = useSI((s) => s.openBooking);
  const found = getTourPage(slug)!;
  const { tour, page } = found;
  const starts = tourStarts(tour);
  const faq = tourFaq(tour, page, lang);
  const related = page.related.map((id) => TOURS.find((t) => t.id === id)).filter((t): t is Tour => !!t);
  const title = bi(tour.title, lang);
  const paragraphs = bi(page.intro, lang).split("\n\n");

  const priceBox = (
    <GlassCard glow className="p-5 sm:p-6">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">{lang === "de" ? "Preis" : "Price"}</p>
      <p className="mt-1 leading-none">
        <span className="si-text-gradient text-4xl font-extrabold">{formatTHB(tour.price)}</span>
      </p>
      <p className="mt-2 text-sm font-semibold text-slate-200">
        {lang === "de" ? `pro Boot · max. ${tourMaxGuests(tour)} Gäste` : `per boat · max. ${tourMaxGuests(tour)} guests`}
      </p>
      <dl className="mt-4 space-y-2.5 border-t border-white/10 pt-4 text-sm">
        <div className="flex items-start gap-2.5">
          <Clock className="mt-0.5 size-4 shrink-0 text-si-cyan" />
          <div>
            <dt className="sr-only">{lang === "de" ? "Dauer" : "Duration"}</dt>
            <dd>{bi(tour.duration, lang)}</dd>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <Flag className="mt-0.5 size-4 shrink-0 text-si-cyan" />
          <div>
            <dt className="sr-only">{lang === "de" ? "Start" : "Start"}</dt>
            <dd>
              {lang === "de" ? "Start: " : "Start: "}
              {starts.map((s) => formatTime(s.time, lang)).join(" · ")}
            </dd>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <Users className="mt-0.5 size-4 shrink-0 text-si-cyan" />
          <dd>{lang === "de" ? `Privat, maximal ${tourMaxGuests(tour)} Gäste` : `Private, maximum ${tourMaxGuests(tour)} guests`}</dd>
        </div>
      </dl>
      {tour.fishing ? (
        <div className="mt-4 rounded-2xl border border-cyan-300/25 bg-cyan-400/10 p-3.5 text-sm">
          <p className="font-bold text-cyan-200">
            {lang === "de" ? "Angeln" : "Fishing"} · {bi(tour.fishing.depth, lang)}
            {tour.fishing.modes.length > 1 ? ` · ${lang === "de" ? "Angeln + Schnorcheln oder nur Angeln" : "fishing + snorkelling or fishing only"}` : ` · ${lang === "de" ? "nur Angeln" : "fishing only"}`}
          </p>
          <p className="mt-1 leading-relaxed text-slate-300">{bi(FISHING_GEAR_NOTE, lang)}</p>
        </div>
      ) : null}
      {tour.sunsetExtension ? (
        <div className="mt-4 rounded-2xl border border-si-gold/30 bg-si-gold/10 p-3.5 text-sm">
          <p className="flex items-center gap-2 font-bold text-amber-200">
            <Sunset className="size-4 shrink-0" />
            {bi(SUNSET_EXTENSION.label, lang)}: +{formatTHB(SUNSET_EXTENSION.price)}
          </p>
          <p className="mt-1 leading-relaxed text-slate-300">{bi(SUNSET_EXTENSION.desc, lang)}</p>
        </div>
      ) : null}
      <p className="mt-4 text-xs leading-relaxed text-slate-400">{parkFeeText(lang)}</p>
      <div className="mt-5 flex flex-col gap-3">
        <button type="button" onClick={() => openBooking({ tourId: tour.id })} className={cn(btn.primary, "w-full")}>
          <Sparkles className="size-4" />
          {lang === "de" ? "Tour anfragen" : "Request this tour"}
        </button>
      </div>
    </GlassCard>
  );

  return (
    <article lang={lang}>
      <header className="relative px-4 pt-28 sm:px-6 sm:pt-32">
        <div className="mx-auto max-w-6xl">
          <TourBreadcrumb tourName={title} />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_40px_120px_-40px_rgb(6_182_212/0.45)]">
            <SmartImage
              src={tour.image}
              alt={altFor(tour.image)[lang]}
              priority
              sizes="(min-width: 1152px) 1152px, 100vw"
              className="si-fallback aspect-[4/3] w-full object-cover sm:aspect-[21/9]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-si-navy via-si-navy/40 to-transparent" />
            {tour.badge ? (
              <span className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-si-gold to-amber-300 px-3 py-1 text-xs font-bold text-si-navy">
                {bi(tour.badge, lang)}
              </span>
            ) : null}
          </div>
          <div className="relative -mt-16 max-w-4xl px-1 sm:-mt-24 sm:px-8">
            <h1 className="text-[1.9rem] font-extrabold leading-[1.1] tracking-tight drop-shadow-[0_4px_24px_rgb(10_25_47/0.9)] sm:text-5xl">
              {bi(page.h1, lang)}
            </h1>
          </div>
        </div>
      </header>

      <div className="mx-auto mt-8 grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <aside className="lg:order-last">
          <div className="lg:sticky lg:top-24">{priceBox}</div>
        </aside>

        <div className="min-w-0 max-w-3xl">
          <div className="space-y-4 text-base leading-[1.75] text-slate-200 sm:text-lg">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <section className="pt-10" aria-labelledby="audience">
            <SectionH2 id="audience">{lang === "de" ? "Für wen ist die Tour geeignet?" : "Who is this tour for?"}</SectionH2>
            <p className="mt-4 text-base leading-[1.75] text-slate-300 sm:text-[17px]">{bi(page.audience, lang)}</p>
          </section>

          {/* Itinerary: rendered from the tour data (stops, duration, departures) – no invented times. */}
          <section className="pt-10" aria-labelledby="ablauf">
            <SectionH2 id="ablauf">{lang === "de" ? "Ablauf der Tour" : "Itinerary"}</SectionH2>
            <p className="mt-4 text-base leading-[1.75] text-slate-300 sm:text-[17px]">{bi(tour.description, lang)}</p>
            <ol className="mt-6 space-y-0">
              <TimelineItem
                icon={<Flag className="size-4" />}
                title={lang === "de" ? "Abfahrt Ao Nang / Krabi Town" : "Departure from Ao Nang / Krabi Town"}
                text={
                  starts.length === 1
                    ? formatTime(starts[0].time, lang)
                    : starts.map((s) => `${bi(s.label, lang)} ${formatTime(s.time, lang)}`).join(" · ")
                }
              />
              {tour.stops.map((s, i) => (
                <TimelineItem
                  key={s}
                  icon={<MapPin className="size-4" />}
                  title={`${lang === "de" ? "Stopp" : "Stop"} ${i + 1}: ${stopName(s, lang)}`}
                />
              ))}
              <TimelineItem
                last
                icon={<Sailboat className="size-4" />}
                title={lang === "de" ? "Zurück in Ao Nang / Krabi Town" : "Back in Ao Nang / Krabi Town"}
                text={`${formatHours(tour.hours, lang)} · ${bi(tour.duration, lang)}${tour.sunsetExtension ? ` · ${lang === "de" ? "optional" : "optional"}: ${bi(SUNSET_EXTENSION.label, lang)}` : ""}`}
              />
            </ol>
            {page.figure ? (
              <figure className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-black/20">
                <SmartImage
                  src={page.figure.src}
                  alt={bi(page.figure.alt, lang)}
                  width={page.figure.width}
                  height={page.figure.height}
                  sizes="(min-width: 1024px) 720px, 100vw"
                  className="h-auto w-full"
                />
                {page.figure.caption ? <figcaption className="px-4 py-3 text-sm leading-relaxed text-slate-300">{bi(page.figure.caption, lang)}</figcaption> : null}
              </figure>
            ) : null}
          </section>

          <section className="pt-10" aria-labelledby="inklusive">
            <SectionH2 id="inklusive">{lang === "de" ? "Im Preis enthalten" : "Included in the price"}</SectionH2>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {tour.includes.map((inc) => (
                <li key={inc.de} className="flex gap-3 text-base leading-relaxed text-slate-200">
                  <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-si-cyan/20 text-si-cyan">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  <span>{bi(inc, lang)}</span>
                </li>
              ))}
            </ul>
            <GlassCard className="mt-6 p-5">
              <h3 className="text-base font-extrabold">{bi(BOAT_FACTS.title, lang)}</h3>
              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-slate-300">
                {BOAT_FACTS.items.map((it) => (
                  <li key={it.de} className="flex gap-2.5">
                    <Sailboat className="mt-0.5 size-4 shrink-0 text-si-cyan" />
                    <span>{tourMaxGuests(tour) !== MAX_GUESTS ? bi(it, lang).replace(String(MAX_GUESTS), String(tourMaxGuests(tour))) : bi(it, lang)}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </section>

          <section id="faq" className="scroll-mt-24 pt-12">
            <SectionH2>{lang === "de" ? "Häufige Fragen zu dieser Tour" : "Frequently asked questions about this tour"}</SectionH2>
            <div className="mt-5 space-y-3">
              {faq.map((f, i) => (
                <details key={f.q} className="si-glass group rounded-2xl" open={i === 0}>
                  <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-5 py-3 font-bold leading-snug [&::-webkit-details-marker]:hidden">
                    <h3 className="flex-1 text-base font-bold">{f.q}</h3>
                    <ChevronDown className="size-5 shrink-0 text-si-cyan transition group-open:rotate-180" />
                  </summary>
                  <p className="px-5 pb-5 leading-relaxed text-slate-300">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <GlassCard glow className="mt-12 p-6 sm:p-8">
            <h2 className="text-xl font-extrabold sm:text-2xl">{lang === "de" ? "Diese Tour privat erleben" : "Experience this tour privately"}</h2>
            <p className="mt-2 text-slate-300">
              {lang === "de"
                ? `Anfragen sind jederzeit möglich. Nach Bestätigung genügt eine Anzahlung von 30 %, der Rest wird am Tourtag bezahlt. Der Preis gilt pro Boot für bis zu ${MAX_GUESTS} Gäste.`
                : `You can request any time. After confirmation, a 30% deposit secures the date and the rest is paid on tour day. The price is per boat for up to ${MAX_GUESTS} guests.`}
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => openBooking({ tourId: tour.id })} className={btn.primary}>
                <Sparkles className="size-4" />
                {lang === "de" ? "Tour anfragen" : "Request this tour"}
              </button>
            </div>
          </GlassCard>
        </div>
      </div>

      {related.length ? (
        <section className="px-4 pt-20 sm:px-6" aria-labelledby="related-tours">
          <div className="mx-auto max-w-6xl">
            <SectionTitle
              eyebrow={lang === "de" ? "Weitere Touren" : "More tours"}
              title={lang === "de" ? "Ähnliche private Touren" : "Similar private tours"}
            />
            <h2 id="related-tours" className="sr-only">
              {lang === "de" ? "Ähnliche Touren" : "Related tours"}
            </h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((t) => (
                <TourLinkCard key={t.id} tour={t} />
              ))}
            </div>
            <div className="mt-8">
              <Link to="/tours" className={btn.glass}>
                {lang === "de" ? `Alle ${TOURS.length} Touren ansehen` : `See all ${TOURS.length} tours`}
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {articles.length ? (
        <section className="px-4 pt-20 sm:px-6" aria-labelledby="guide-articles">
          <div className="mx-auto max-w-6xl">
            <SectionTitle
              eyebrow={lang === "de" ? "Insider Guide" : "Insider Guide"}
              title={lang === "de" ? "Mehr zu dieser Tour im Guide" : "More about this tour in the guide"}
              sub={lang === "de" ? "Hintergrundwissen zu den Orten, Gezeiten und Regeln dieser Tour." : "Background on the places, tides and rules of this tour."}
            />
            <h2 id="guide-articles" className="sr-only">
              {lang === "de" ? "Passende Artikel" : "Matching articles"}
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {articles.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  );
}

function TimelineItem({ icon, title, text, last }: { icon: React.ReactNode; title: string; text?: string; last?: boolean }) {
  return (
    <li className="relative flex gap-4 pb-6 last:pb-0">
      {!last ? <span aria-hidden className="absolute left-[17px] top-9 h-[calc(100%-1.5rem)] w-px bg-white/15" /> : null}
      <span className="relative grid size-9 shrink-0 place-items-center rounded-full bg-si-cyan/20 text-si-cyan ring-1 ring-si-cyan/30">{icon}</span>
      <div className="min-w-0 pt-1">
        <p className="font-bold leading-snug text-white">{title}</p>
        {text ? <p className="mt-0.5 text-sm text-slate-300">{text}</p> : null}
      </div>
    </li>
  );
}

/* ───────── Overview /tours ───────── */
const HUB_INTRO: L = {
  de: "Alle Touren sind privat: nur Ihre Gruppe auf einem weißen Power-Katamaran mit Kapitän. Ein Preis pro Boot, nicht pro Person.",
  en: "Every trip is private: just your group on a white power catamaran with captain. One price per boat, not per person.",
};

/** Overview facts as scannable cards (icon, label, one short line). Order matters for the 2- and 3-column grids. */
const HUB_FACTS: { icon: ReactNode; label: L; text: L; chips?: L[]; wide?: boolean }[] = [
  {
    icon: <Clock className="size-5" />,
    label: { de: "Abfahrt", en: "Departure" },
    text: { de: "Ao Nang oder Krabi Town, 9–17 Uhr", en: "Ao Nang or Krabi Town, 9 am–5 pm" },
  },
  {
    icon: <Sunset className="size-5" />,
    label: SUNSET_EXTENSION.label,
    text: { de: `Zurück um 19 Uhr · +${formatTHB(SUNSET_EXTENSION.price)}`, en: `Back at 7 pm · +${formatTHB(SUNSET_EXTENSION.price)}` },
  },
  {
    icon: <Users className="size-5" />,
    label: { de: "Gäste", en: "Guests" },
    text: { de: `Bis ${MAX_GUESTS} Gäste, Angeltouren bis ${tourMaxGuests(TOURS.find((t) => t.fishing))}`, en: `Up to ${MAX_GUESTS} guests, fishing trips up to ${tourMaxGuests(TOURS.find((t) => t.fishing))}` },
  },
  {
    icon: <Fish className="size-5" />,
    label: { de: "Angeltouren", en: "Fishing trips" },
    text: { de: "Ausrüstung für 8 Gäste an Bord", en: "Gear for 8 guests on board" },
  },
  {
    icon: <Check className="size-5" />,
    label: { de: "Inklusive", en: "Included" },
    text: { de: "Auf den Inseltouren an Bord:", en: "On the island trips:" },
    chips: [
      { de: "Wasser", en: "Water" },
      { de: "Softdrinks", en: "Soft drinks" },
      { de: "Frisches Obst", en: "Fresh fruit" },
      { de: "Schnorchelausrüstung", en: "Snorkel gear" },
      { de: "Schwimmwesten", en: "Life jackets" },
    ],
    wide: true,
  },
];

function HubFacts({ lang }: { lang: GuideLang }) {
  return (
    <ul className="mt-8 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
      {HUB_FACTS.map((f) => (
        <li key={f.label.en} className={cn("si-glass flex items-start gap-4 rounded-3xl p-4 sm:p-5", f.wide && "sm:col-span-2")}>
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-si-cyan/15 text-cyan-300 ring-1 ring-si-cyan/25" aria-hidden>
            {f.icon}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-300">{bi(f.label, lang)}</p>
            <p className="mt-1 text-base font-semibold leading-snug text-white">{bi(f.text, lang)}</p>
            {f.chips ? (
              <ul className="mt-3 flex list-none flex-wrap gap-2 p-0">
                {f.chips.map((c) => (
                  <li key={c.en} className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-sm font-medium text-slate-200">
                    {bi(c, lang)}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ToursHubPage() {
  return (
    <GuideShell>
      <HubView />
    </GuideShell>
  );
}

function HubView() {
  const lang = useTourLang();
  const openBooking = useSI((s) => s.openBooking);
  const min = Math.min(...TOURS.map((t) => t.price));
  const groups = TOUR_GROUPS.map((g) => ({ ...g, tours: TOURS.filter((t) => t.categories[0] === g.id && TOUR_SLUGS[t.id]) })).filter((g) => g.tours.length);
  return (
    <section lang={lang} className="px-4 pt-28 sm:px-6 sm:pt-32">
      <div className="mx-auto max-w-6xl">
        <TourBreadcrumb />
        <h1 className="max-w-4xl text-[2rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
          {lang === "de" ? `Private Katamaran-Touren in Krabi: alle ${TOURS.length} Touren ab Ao Nang & Krabi\u00A0Town` : `Private Boat Tours in Krabi: ${TOURS.length} Catamaran Trips from Ao Nang & Krabi\u00A0Town`}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-200 [text-wrap:balance]">{bi(HUB_INTRO, lang)}</p>
        <p className="mt-5 inline-flex flex-wrap items-baseline gap-x-2 rounded-2xl border border-si-gold/30 bg-si-gold/10 px-4 py-2.5 text-sm font-semibold text-slate-200">
          <span>{lang === "de" ? "Ab" : "From"}</span>
          <span className="si-text-gradient text-2xl font-extrabold">{formatTHB(min)}</span>
          <span>{lang === "de" ? "pro Boot" : "per boat"}</span>
        </p>
        <HubFacts lang={lang} />
        <p className="mt-4 text-xs text-slate-400">{parkFeeText(lang)}</p>
        <nav aria-label={lang === "de" ? "Tourarten" : "Tour types"} className="mt-8 flex flex-wrap gap-2">
          {groups.map((g) => (
            <a key={g.id} href={`#${g.anchor}`} className="si-glass inline-flex min-h-11 items-center rounded-full px-4 text-sm font-bold text-cyan-200 hover:text-white">
              {bi(g.title, lang)} ({g.tours.length})
            </a>
          ))}
        </nav>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={() => openBooking()} className={btn.primary}>
            <Sparkles className="size-4" />
            {lang === "de" ? "Tour anfragen" : "Request a tour"}
          </button>
        </div>

        {groups.map((g) => (
          <div key={g.id} id={g.anchor} className="scroll-mt-24 pt-14">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{bi(g.title, lang)}</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {g.tours.map((t) => (
                <TourLinkCard key={t.id} tour={t} />
              ))}
            </div>
          </div>
        ))}

        <p className="mt-12 text-sm text-slate-400">
          <Link to="/krabi-guide" className="font-semibold text-cyan-300 hover:text-white">
            Krabi Insider Guide
          </Link>{" "}
          {lang === "de" ? "· Hintergrundwissen zu Inseln, Gezeiten und Reisezeit · " : "· background on islands, tides and the best time to visit · "}
          {BRAND.name}
        </p>
      </div>
    </section>
  );
}
