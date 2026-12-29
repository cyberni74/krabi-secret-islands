import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Camera,
  Check,
  ChevronDown,
  Clock,
  Expand,
  MapPin,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { keepLang, keepLangDetail } from "./lang-context";
import {
  GALLERY,
  GALLERY_TABS,
  TOUR_FILTERS,
  TOURS,
  UI,
  altFor,
  BOAT_PHOTOS,
  SUNSET_EXTENSION,
  tourMaxGuests,
  type GalleryCat,
  type L,
  type Tour,
  type TourCategory,
} from "./content";
import { Assemble, AssembleItem, GlassCard, ScrollScene, SectionTitle, btn } from "./fx";
import { formatTHB, useSI, useTx } from "./store";
import { TOUR_PAGE_LINK, TOUR_SLUGS } from "./tour-slugs";
import { SmartImage } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ───────── Filter chips with sliding active pill ───────── */
function Chips<T extends string>({
  items,
  value,
  onChange,
  pillId,
}: {
  items: { id: T; label: L }[];
  value: T;
  onChange: (v: T) => void;
  pillId: string;
}) {
  const { t } = useTx();
  return (
    <div role="tablist" className="hide-scroll -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 py-1">
      {items.map((it) => {
        const on = value === it.id;
        return (
          <button
            key={it.id}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(it.id)}
            className={cn(
              "relative h-11 shrink-0 rounded-full px-4 text-sm font-bold transition-colors",
              on ? "text-si-navy" : "si-glass text-slate-300 hover:text-white",
            )}
          >
            {on ? (
              <motion.span
                layoutId={pillId}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-si-cyan to-cyan-300 shadow-[0_8px_24px_-8px_rgb(6_182_212/0.9)]"
              />
            ) : null}
            <span className="relative whitespace-nowrap">
              {t(it.label)}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ───────────────────────── Tours ───────────────────────── */

export function Tours() {
  const { t } = useTx();
  const [filter, setFilter] = useState<"all" | TourCategory>("all");
  const list = filter === "all" ? TOURS : TOURS.filter((tr) => tr.categories.includes(filter));
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const LIMIT = 6;

  useEffect(() => {
    setActive(0);
    setExpanded(false);
    scroller.current?.scrollTo({ left: 0 });
  }, [filter]);

  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const w = card ? card.offsetWidth + 16 : el.clientWidth;
    setActive(Math.min(list.length - 1, Math.round(el.scrollLeft / w)));
  };
  const goTo = (i: number) => {
    const el = scroller.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 16, behavior: "smooth" });
  };

  return (
    <section id="touren" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle eyebrow={t(UI.toursEyebrow)} title={t(UI.toursTitle)} sub={t(UI.toursSub)} className="mb-6 min-w-0 flex-1 sm:mb-10" />
          <div className="mb-6 flex shrink-0 flex-wrap items-center gap-2 sm:mb-12 sm:justify-end">
          <motion.p
            key={filter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="si-glass inline-flex shrink-0 items-baseline gap-1.5 rounded-full px-4 py-2 text-sm text-slate-300"
          >
            <span className="text-xl font-extrabold tabular-nums text-white">{list.length}</span>
            {t({ de: "Touren verfügbar", en: "tours available" })}
          </motion.p>
          </div>
        </div>

        <Chips items={TOUR_FILTERS} value={filter} onChange={setFilter} pillId="tour-filter-pill" />

        <div
          ref={scroller}
          onScroll={onScroll}
          className="hide-scroll -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 pt-2 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {list.map((tour, i) => (
              <motion.div
                key={tour.id}
                layout
                initial={{ opacity: 0, y: 60, rotateX: -18, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                exit={{ opacity: 0, scale: 0.9, filter: "blur(6px)" }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: EASE }}
                style={{ transformPerspective: 1000 }}
                className={cn("w-[84%] shrink-0 snap-center sm:w-[58%] md:w-auto", !expanded && i >= LIMIT && "md:hidden")}
              >
                <TourCard tour={tour} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {list.length > LIMIT ? (
          <div className="mt-4 hidden justify-center md:flex">
            <button
              type="button"
              onClick={() => {
                if (expanded) document.getElementById("touren")?.scrollIntoView({ behavior: "smooth" });
                setExpanded((e) => !e);
              }}
              aria-expanded={expanded}
              className={cn(btn.glass, "rounded-full")}
            >
              {expanded
                ? t({ de: "Weniger anzeigen", en: "Show less" })
                : `${t({ de: "Alle Touren anzeigen", en: "Show all tours" })} (${list.length})`}
              <ChevronDown className={cn("size-4 transition", expanded && "rotate-180")} />
            </button>
          </div>
        ) : null}

        {/* Mobile progress dots */}
        <div className="flex items-center justify-center gap-1.5 md:hidden" aria-hidden>
          {list.map((tour, i) => (
            <button
              key={tour.id}
              type="button"
              tabIndex={-1}
              onClick={() => goTo(i)}
              className="grid h-11 place-items-center px-0.5"
            >
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-all duration-300",
                  i === active ? "w-6 bg-gradient-to-r from-si-cyan to-si-gold" : "w-1.5 bg-white/25",
                )}
              />
            </button>
          ))}
        </div>

        <SunsetExtensionNote />
      </div>
    </section>
  );
}

function TourCard({ tour }: { tour: Tour }) {
  const { t } = useTx();
  const openTour = useSI((s) => s.openTour);
  const openBooking = useSI((s) => s.openBooking);
  const cat = tour.categories[0];
  return (
    <GlassCard as="article" tilt className="group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-3xl">
        <SmartImage
          src={tour.image}
          alt={t(altFor(tour.image))}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 85vw"
          className="si-fallback size-full object-cover transition duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-si-navy via-si-navy/20 to-transparent" />
        <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-2">
          {tour.badge ? (
            <span className="min-w-0 rounded-full bg-gradient-to-r from-si-gold to-amber-300 px-3 py-1 text-xs font-bold text-si-navy shadow-[0_6px_20px_-6px_rgb(245_158_11/0.9)]">
              {t(tour.badge)}
            </span>
          ) : (
            <span />
          )}
          <span
            className={cn(
              "si-glass flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold",
              cat === "sunset" ? "text-amber-200" : "text-cyan-200",
            )}
          >
            {cat === "sunset" ? "🌅" : "🏝️"} {t(CATEGORY_LABEL[cat])}
          </span>
        </div>
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-white">
          <span className="si-glass flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold">
            <Clock className="size-3.5 text-cyan-300" /> {t(tour.duration)}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-extrabold leading-snug text-white">{t(tour.title)}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{t(tour.short)}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {tour.stops.map((s) => (
            <span
              key={s}
              className="flex items-center gap-1 rounded-full bg-white/[0.06] px-2.5 py-1 text-xs font-semibold text-slate-200 ring-1 ring-white/10"
            >
              <MapPin className="size-3 text-cyan-300" /> {s}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-5">
          <p className="leading-none">
            <span className="si-text-gradient text-2xl font-extrabold">{formatTHB(tour.price)}</span>
            <span className="ml-1 text-xs text-slate-400">{t(UI.perBoat)}</span>
            <span className="mt-1.5 block text-xs text-slate-400">
              {t({ de: `Endpreis · bis ${tourMaxGuests(tour)} Gäste`, en: `Final price · up to ${tourMaxGuests(tour)} guests` })}
            </span>
          </p>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => openTour(tour.id)}
            className="min-h-12 min-w-0 rounded-2xl bg-white/[0.07] px-2 py-1 text-sm leading-tight font-bold text-white ring-1 ring-white/15 transition hover:bg-white/15 active:scale-[0.98]"
          >
            {t({ de: "Details", en: "Details" })}
          </button>
          <button
            type="button"
            onClick={() => openBooking({ tourId: tour.id })}
            className="flex min-h-12 min-w-0 items-center justify-center gap-1 rounded-2xl bg-gradient-to-r from-si-cyan to-cyan-300 px-2 text-sm font-bold text-si-navy shadow-[0_8px_24px_-10px_rgb(6_182_212/0.9)] transition hover:brightness-110 active:scale-[0.98]"
          >
            <span className="min-w-0 leading-tight">{t({ de: "Buchen", en: "Book" })}</span>
            <ArrowRight className="size-4 shrink-0 transition group-hover:translate-x-0.5" />
          </button>
        </div>
        <TourPageLink tourId={tour.id} className="mt-2 min-h-11 text-sm" />
      </div>
    </GlassCard>
  );
}

/** Crawlable link to the tour's own landing page (/touren/<slug>); the modal buttons next to it keep working unchanged. */
function TourPageLink({ tourId, className }: { tourId: string; className?: string }) {
  const { t } = useTx();
  return (
    <Link
      to="/tours/$slug"
      params={{ slug: TOUR_SLUGS[tourId] }}
      search={keepLangDetail}
      className={cn("flex items-center justify-center gap-1.5 rounded-xl font-semibold text-cyan-300 transition hover:text-white", className)}
    >
      {t(TOUR_PAGE_LINK)}
      <span className="sr-only"> – {t(TOURS.find((tr) => tr.id === tourId)?.title ?? TOUR_PAGE_LINK)}</span>
      <ArrowRight className="size-3.5" />
    </Link>
  );
}

const CATEGORY_LABEL: Record<TourCategory, L> = {
  single: { de: "Tagestour", en: "Day trip" },
  combo: { de: "Kombi-Tour", en: "Combo trip" },
  sunset: { de: "Sunset", en: "Sunset" },
  fishing: { de: "Angeln", en: "Fishing" },
};

/** One line about the optional sunset extension of the full-day trips. */
function SunsetExtensionNote() {
  const { t } = useTx();
  return (
    <div className="si-glass mt-10 flex flex-col items-start gap-3 rounded-3xl p-5 sm:flex-row sm:items-center sm:gap-5 sm:p-6">
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-si-gold/15 text-2xl ring-1 ring-si-gold/30" aria-hidden>
        🌅
      </span>
      <div className="min-w-0">
        <p className="font-extrabold text-white">
          {t(SUNSET_EXTENSION.label)} · +{formatTHB(SUNSET_EXTENSION.price)} {t(UI.perBoat)}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-slate-300">
          {t({
            de: "Jede Ganztagestour lässt sich verlängern: Statt um 17:00 sind Sie um 19:00 zurück und erleben den Sonnenuntergang auf dem Meer. Einfach bei der Buchung auswählen.",
            en: "Every full-day trip can be extended: back at 7 pm instead of 5 pm, with the sunset on the sea. Just pick it when booking.",
          })}
        </p>
      </div>
    </div>
  );
}

/* ───────────────────────── Our boat ───────────────────────── */

const BOAT_POINTS: L[] = [
  { de: "Zwei Rümpfe: ruhig und stabil im Wasser", en: "Two hulls: calm and stable in the water" },
  { de: "Großes Sonnendach – viel Schatten an Bord", en: "Large sun roof – plenty of shade on board" },
  { de: "Gepolsterte Sitzbänke und Tisch im Heck", en: "Cushioned bench seats and a table in the rear" },
  { de: "Bugdeck zum Sonnen und für Fotos", en: "Bow deck for sunbathing and photos" },
  { de: "Zwei Außenbordmotoren", en: "Twin outboard engines" },
  { de: "Bis 12 Gäste – nur Ihre Gruppe", en: "Up to 12 guests – your group only" },
];

export function BoatFeature() {
  const { t } = useTx();
  const openLightbox = useSI((s) => s.openLightbox);
  const openBooking = useSI((s) => s.openBooking);
  const photos = BOAT_PHOTOS.map((p) => ({ src: p.src, title: t(p.title) }));

  return (
    <section id="boot" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <ScrollScene from="up" intensity={0.8}>
          <GlassCard className="overflow-hidden p-6 sm:p-10 lg:p-14">
            <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-si-cyan/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-40 -left-20 size-96 rounded-full bg-si-gold/15 blur-3xl" />
            <div className="relative grid items-center gap-10 md:grid-cols-[1fr_1fr]">
              <div>
                <SectionTitle eyebrow={t(UI.boatEyebrow)} title={t(UI.boatTitle)} sub={t(UI.boatText)} className="mb-8" />
                <Assemble as="ul" className="mb-8 grid gap-3 sm:grid-cols-2" stagger={0.09}>
                  {BOAT_POINTS.map((f) => (
                    <AssembleItem
                      as="li"
                      key={f.de}
                      variant="left"
                      className="flex items-center gap-2.5 rounded-2xl bg-white/[0.04] px-3 py-2.5 text-sm font-medium text-slate-200 ring-1 ring-white/10"
                    >
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-si-gold/20 text-si-gold">
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      {t(f)}
                    </AssembleItem>
                  ))}
                </Assemble>
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <button type="button" onClick={() => openLightbox(photos, 0)} className={cn(btn.gold, "h-14 px-4 text-[15px]")}>
                    <Camera className="size-5" /> {t({ de: "Fotos vom Boot", en: "Boat photos" })}
                  </button>
                  <button type="button" onClick={() => openBooking()} className={cn(btn.glass, "h-14")}>
                    {t({ de: "Tour buchen", en: "Book a tour" })}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {photos.map((p, i) => (
                  <motion.button
                    key={p.src}
                    type="button"
                    onClick={() => openLightbox(photos, i)}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
                    aria-label={p.title}
                    className={cn(
                      "si-fallback group relative block overflow-hidden rounded-2xl ring-1 ring-white/15",
                      i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]",
                    )}
                  >
                    <SmartImage
                      src={p.src}
                      alt={t(altFor(p.src))}
                      sizes={i === 0 ? "(min-width: 768px) 40vw, 90vw" : "(min-width: 768px) 20vw, 45vw"}
                      className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-black/40 text-white backdrop-blur-md">
                      <Expand className="size-4" />
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          </GlassCard>
        </ScrollScene>
      </div>
    </section>
  );
}

/* ───────────────────────── Gallery ───────────────────────── */

export function Gallery() {
  const { t } = useTx();
  const [tab, setTab] = useState<"all" | GalleryCat>("all");
  const openLightbox = useSI((s) => s.openLightbox);
  const list = tab === "all" ? GALLERY : GALLERY.filter((g) => g.cat === tab);
  const lbItems = list.map((g) => ({ src: g.src, title: t(g.title) }));

  return (
    <section id="galerie" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow={t(UI.galleryEyebrow)} title={t(UI.galleryTitle)} />
        <Chips items={GALLERY_TABS} value={tab} onChange={setTab} pillId="gallery-tab-pill" />

        <motion.div
          layout
          className="grid auto-rows-[130px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[190px] md:grid-cols-4 md:gap-4"
        >
          <AnimatePresence mode="popLayout">
            {list.map((g, i) => (
              <motion.button
                layout
                key={g.id}
                type="button"
                initial={{ opacity: 0, y: 80, scale: 0.85, rotate: i % 2 ? 4 : -4 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.75, delay: (i % 4) * 0.08, ease: EASE }}
                onClick={() => openLightbox(lbItems, i)}
                className={cn(
                  "si-fallback group relative block overflow-hidden rounded-3xl ring-1 ring-white/10",
                  g.tall && "row-span-2",
                  i === 0 && tab === "all" && "md:col-span-2 md:row-span-2",
                  i === list.length - 1 && tab === "all" && "col-span-2",
                )}
                aria-label={t(g.title)}
              >
                <SmartImage
                  src={g.src}
                  alt={t(altFor(g.src))}
                  className="absolute inset-0 size-full object-cover transition duration-700 ease-out group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-si-navy/80 via-transparent to-transparent" />
                <span className="si-glass absolute bottom-2 left-2 right-2 flex items-center gap-2 rounded-2xl px-2.5 py-1.5 sm:px-3 sm:py-2 text-left transition group-hover:bg-white/15">
                  <span className="min-w-0 flex-1 text-[11px] font-semibold leading-snug text-white [overflow-wrap:anywhere] sm:text-sm">{t(g.title)}</span>
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/20 text-white">
                    <Expand className="size-3" />
                  </span>
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
