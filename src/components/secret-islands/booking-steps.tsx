import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, Clock, Sailboat, Sun, Sunset, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { ParkFeeNotice, SeasonNotice } from "./park-fee-notice";
import { nextOpenDate, tourClosedOn } from "./park-fees";
import { FISHING_GEAR_NOTE, FISH_MODES, SUNSET_EXTENSION, TOUR_FILTERS, TOURS, altFor, tourMaxGuests, type TourCategory } from "./content";
import { dayStatus, slotStatus, toISODate, type SlotStatus } from "./booking-data";
import { AnimatedPrice, CheckDot, Chip, IncludedStrip, Field, SectionHead, Stepper, inputCls } from "./booking-ui";
import {
  AREAS,
  OCCASIONS,
  SOURCES,
  WISHES_MAX,
  contactErrors,
  currentSlots,
  currentTour,
  hasExtension,
  htmlLang,
  priceBreakdown,
  selectTour,
  slotInfo,
  timeWindow,
  type Draft,
} from "./booking-model";
import { SmartImage, WhatsAppIcon } from "./ui";
import { btn } from "./fx";
import { formatTHB, useTx } from "./store";

export type StepProps = {
  draft: Draft;
  patch: (p: Partial<Draft> | ((d: Draft) => Partial<Draft>)) => void;
  todayISO: string;
};

/* ═════════════════ Step 1 · Tour ═════════════════ */

export function TourStep({ draft, patch }: StepProps) {
  const { t } = useTx();
  const [filter, setFilter] = useState<"all" | TourCategory>("all");
  const list = filter === "all" ? TOURS : TOURS.filter((x) => x.categories.includes(filter));
  return (
    <div>
      <div className="hide-scroll -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {TOUR_FILTERS.map((f) => (
          <Chip key={f.id} active={filter === f.id} onClick={() => setFilter(f.id)}>
            {f.id === "sunset" ? <span aria-hidden>🌅</span> : null}
            {t(f.label)}
          </Chip>
        ))}
      </div>
      <IncludedStrip className="mb-4" />
      <motion.div layout className="grid gap-3 md:grid-cols-2">
        <AnimatePresence initial={false}>
          {list.map((tour) => {
            const on = draft.tourId === tour.id;
            return (
              <motion.button
                layout
                key={tour.id}
                type="button"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                onClick={() => patch((d) => selectTour(d, tour))}
                aria-pressed={on}
                className={cn(
                  "group relative flex items-stretch gap-3 overflow-hidden rounded-2xl border p-2 pr-3 text-left transition",
                  on
                    ? "border-si-cyan/70 bg-si-cyan/15 shadow-[0_12px_40px_-18px_rgb(6_182_212/1)]"
                    : "border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]",
                )}
              >
                <div className="relative w-24 shrink-0 overflow-hidden rounded-xl sm:w-28">
                  <SmartImage src={tour.image} alt={t(altFor(tour.image))} className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-110" />
                </div>
                <div className="min-w-0 flex-1 py-1">
                  {tour.badge ? (
                    <span className="mb-1 inline-block rounded-full bg-si-gold/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      {t(tour.badge)}
                    </span>
                  ) : null}
                  <p className="text-[15px] font-bold leading-snug text-white [overflow-wrap:anywhere]">{t(tour.title)}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                    <Clock className="size-3.5 shrink-0" />
                    <span className="min-w-0 leading-snug">{t(tour.duration)}</span>
                  </p>
                  <p className="mt-1.5 text-sm">
                    <span className="font-extrabold text-cyan-300">{formatTHB(tour.price)}</span>{" "}
                    <span className="text-xs text-slate-400">{t({ de: "pro Boot", en: "per boat" })}</span>
                  </p>
                </div>
                <CheckDot on={on} className="self-center" />
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>
      <ParkFeeNotice draft={draft} className="mt-5" />
    </div>
  );
}

/* ═════════════════ Step 2 · Date (time fixed by the tour) ═════════════════ */

const STATUS_DOT: Record<SlotStatus, string> = {
  free: "bg-si-cyan",
  limited: "bg-si-gold",
  booked: "bg-slate-600",
};

export function DateStep({ draft, patch, todayISO }: StepProps) {
  const { t, lang } = useTx();
  const locale = htmlLang(lang);
  const slots = currentSlots(draft);
  const tourId = draft.tourId;
  const tour = currentTour(draft);
  const today = useMemo(() => new Date(`${todayISO}T12:00:00`), [todayISO]);
  const [view, setView] = useState(() => {
    const start = nextOpenDate(tourId, draft.date ?? todayISO);
    const base = new Date(`${start}T12:00:00`);
    return { y: base.getFullYear(), m: base.getMonth() };
  });

  const weekdays = useMemo(() => {
    const f = new Intl.DateTimeFormat(locale, { weekday: "short" });
    // 2024-01-01 was a Monday.
    return Array.from({ length: 7 }, (_, i) => f.format(new Date(2024, 0, 1 + i, 12)));
  }, [locale]);
  const monthTitle = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(new Date(view.y, view.m, 1, 12));

  const first = new Date(view.y, view.m, 1, 12);
  const offset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(view.y, view.m + 1, 0).getDate();
  const cells: (Date | null)[] = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(view.y, view.m, i + 1, 12)),
  ];

  const monthIndex = view.y * 12 + view.m;
  const minIndex = today.getFullYear() * 12 + today.getMonth();
  const maxIndex = minIndex + 12;
  const shift = (dir: -1 | 1) => {
    const idx = Math.min(maxIndex, Math.max(minIndex, monthIndex + dir));
    setView({ y: Math.floor(idx / 12), m: idx % 12 });
  };

  // The slot is fixed by the tour: picking a date selects the tour's only slot.
  const pickDate = (iso: string) => patch((d) => ({ date: iso, slot: currentSlots(d)[0] ?? null }));

  const longDate = draft.date
    ? new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long" }).format(new Date(`${draft.date}T12:00:00`))
    : null;

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
      <section className="rounded-3xl border border-white/10 bg-black/20 p-3 sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <button type="button" onClick={() => shift(-1)} disabled={monthIndex <= minIndex} aria-label={t({ de: "Vorheriger Monat", en: "Previous month" })} className="si-glass grid size-11 place-items-center rounded-xl text-white disabled:opacity-30">
            <ChevronLeft className="size-5" />
          </button>
          <AnimatePresence mode="wait" initial={false}>
            <motion.h3
              key={monthTitle}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="text-lg font-extrabold capitalize text-white"
              aria-live="polite"
            >
              {monthTitle}
            </motion.h3>
          </AnimatePresence>
          <button type="button" onClick={() => shift(1)} disabled={monthIndex >= maxIndex} aria-label={t({ de: "Nächster Monat", en: "Next month" })} className="si-glass grid size-11 place-items-center rounded-xl text-white disabled:opacity-30">
            <ChevronRight className="size-5" />
          </button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold uppercase tracking-wide text-slate-500" aria-hidden>
          {weekdays.map((w, i) => (
            <span key={i} className="py-1">
              {w}
            </span>
          ))}
        </div>
        <motion.div
          key={monthIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-7 gap-1"
          role="grid"
          aria-label={monthTitle}
        >
          {cells.map((day, i) => {
            if (!day) return <span key={`e${i}`} />;
            const iso = toISODate(day);
            const past = iso < todayISO;
            const isToday = iso === todayISO;
            const closed = tourClosedOn(tourId, iso);
            const status: SlotStatus = past ? "booked" : dayStatus(iso, slots, todayISO, tourId);
            const disabled = status === "booked";
            const on = draft.date === iso;
            const label = new Intl.DateTimeFormat(locale, { dateStyle: "full" }).format(day);
            return (
              <button
                key={iso}
                type="button"
                disabled={disabled}
                onClick={() => pickDate(iso)}
                aria-pressed={on}
                aria-label={`${label}${status === "limited" ? ` – ${t({ de: "Wenige Plätze", en: "Few spots" })}` : closed ? ` – ${t({ de: "Saisonsperre", en: "Seasonal closure" })}` : disabled && !past ? ` – ${t({ de: "Ausgebucht", en: "Booked out" })}` : ""}`}
                className={cn(
                  "relative flex aspect-square min-h-11 flex-col items-center justify-center rounded-xl text-sm font-bold transition sm:aspect-[1.15]",
                  on
                    ? "bg-gradient-to-br from-si-cyan to-cyan-300 text-si-navy shadow-[0_8px_24px_-8px_rgb(6_182_212/1)]"
                    : disabled
                      ? "cursor-not-allowed text-slate-600"
                      : "text-white hover:bg-white/10",
                  isToday && !on && "ring-1 ring-inset ring-white/40",
                )}
              >
                <span className={cn(disabled && !past && "line-through decoration-slate-500")}>{day.getDate()}</span>
                {!past && !disabled ? (
                  <span className={cn("mt-1 size-1.5 rounded-full", on ? "bg-si-navy" : STATUS_DOT[status])} />
                ) : (
                  <span className="mt-1 size-1.5" />
                )}
              </button>
            );
          })}
        </motion.div>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/10 pt-3 text-xs text-slate-400">
          <Legend dot="bg-si-cyan" label={t({ de: "Verfügbar", en: "Available" })} />
          <Legend dot="bg-si-gold" label={t({ de: "Wenige Plätze", en: "Few spots" })} />
          <span className="inline-flex items-center gap-1.5">
            <span className="text-slate-600 line-through">12</span>
            {t({ de: "Ausgebucht", en: "Booked out" })}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-3.5 rounded ring-1 ring-white/40" />
            {t({ de: "Heute", en: "Today" })}
          </span>
        </div>
        <p className="mt-2 text-[11px] text-slate-500">
          {t({ de: "Verfügbarkeit wird nach Anfrage final bestätigt", en: "Availability is confirmed after your request" })}
        </p>
        <SeasonNotice draft={draft} className="mt-3" />
      </section>
      <section>
        <SectionHead
          title={t({ de: "Uhrzeit", en: "Time" })}
          sub={longDate ?? t({ de: "Wählen Sie zuerst ein Datum im Kalender.", en: "Pick a date in the calendar first." })}
        />
        {tour ? (
          <TimeCard draft={draft} todayISO={todayISO} />
        ) : null}
        {!draft.date ? (
          <div className="mt-3 grid place-items-center rounded-2xl border border-dashed border-white/15 px-4 py-8 text-center text-slate-500">
            <CalendarDays className="mb-2 size-8" />
            <p className="text-sm">{t({ de: "Freie Tage sind mit einem Punkt markiert.", en: "Available days are marked with a dot." })}</p>
          </div>
        ) : null}
        <p className="mt-4 text-xs text-slate-400">
          {t({ de: "Privat-Charter – nur Ihre Gruppe an Bord, Start in Ao Nang oder Krabi Town, Treffpunkt und Zeit stimmen wir mit Ihnen ab.", en: "Private charter – only your group on board, start in Ao Nang or Krabi Town, we agree meeting point and time with you." })}
        </p>
      </section>
    </div>
  );
}

/** The tour's fixed time window (no choice) with the availability of the picked date. */
function TimeCard({ draft, todayISO }: { draft: Draft; todayISO: string }) {
  const { t } = useTx();
  const tour = currentTour(draft);
  if (!tour) return null;
  const sid = draft.slot ?? tour.slots[0];
  const s = sid ? slotInfo(sid) : null;
  const st: SlotStatus | null = draft.date && sid ? slotStatus(draft.date, sid, todayISO, draft.tourId) : null;
  const Icon = sid === "sunset" ? Sunset : Sun;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex min-h-16 items-center gap-3 rounded-2xl border border-si-cyan/50 bg-si-cyan/10 px-4 py-3"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-si-cyan/20 text-cyan-200">
        <Icon className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xl font-extrabold tabular-nums text-white">{timeWindow(draft)}</span>
        <span className="block text-sm font-semibold text-slate-200">{s ? t(s.label) : null}</span>
        {st ? (
          <span className={cn("mt-0.5 flex items-center gap-1.5 text-xs", st === "free" ? "text-cyan-300" : st === "limited" ? "text-amber-300" : "text-slate-500")}>
            <span className={cn("size-1.5 rounded-full", STATUS_DOT[st])} />
            {st === "free"
              ? t({ de: "Verfügbar", en: "Available" })
              : st === "limited"
                ? t({ de: "Wenige Plätze", en: "Few spots" })
                : t({ de: "Ausgebucht", en: "Booked out" })}
          </span>
        ) : (
          <span className="mt-0.5 block text-xs text-slate-400">{t({ de: "Die Uhrzeit ist durch die Tour festgelegt.", en: "The time is set by the tour." })}</span>
        )}
      </span>
    </motion.div>
  );
}

function Legend({ dot, label }: { dot: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={cn("size-2 rounded-full", dot)} />
      {label}
    </span>
  );
}
/* ═════════════════ Step 3 · Guests & sunset extension ═════════════════ */

export function GuestsStep({ draft, patch }: StepProps) {
  const { t } = useTx();
  const tour = currentTour(draft);
  const maxGuests = tourMaxGuests(tour);
  return (
    <div className="space-y-8">
      <section className="grid gap-3 sm:grid-cols-2">
        <div className="si-glow-border rounded-3xl bg-gradient-to-br from-si-cyan/15 to-transparent p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="flex items-center gap-2 font-extrabold text-white">
                <Users className="size-5 text-cyan-300" />
                {t({ de: "Gäste", en: "Guests" })}
              </p>
              <p className="mt-1 text-xs font-semibold text-amber-300">{t({ de: `max. ${maxGuests} Gäste – nur Ihre Gruppe`, en: `max. ${maxGuests} guests – just your group` })}</p>
            </div>
            <Stepper
              value={draft.guests}
              min={1}
              max={maxGuests}
              label={t({ de: "Anzahl Gäste", en: "Number of guests" })}
              onChange={(v) => patch((d) => ({ guests: v, kids: Math.min(d.kids, v) }))}
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-0.5" aria-hidden>
            {Array.from({ length: maxGuests }, (_, i) => (
              <motion.span
                key={i}
                animate={{ opacity: i < draft.guests ? 1 : 0.2, scale: i < draft.guests ? 1 : 0.85 }}
                className="text-lg"
              >
                {i < draft.guests - draft.kids ? "🧑" : i < draft.guests ? "🧒" : "👤"}
              </motion.span>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-extrabold text-white">{t({ de: "davon Kinder", en: "of which children" })}</p>
              <p className="mt-1 text-xs text-slate-400">{t({ de: "Optional · Schwimmwesten an Bord", en: "Optional · life jackets on board" })}</p>
            </div>
            <Stepper value={draft.kids} min={0} max={draft.guests} label={t({ de: "Anzahl Kinder", en: "Number of children" })} onChange={(v) => patch({ kids: v })} />
          </div>
        </div>
      </section>

      {tour?.fishing ? <FishingChoice draft={draft} patch={patch} /> : null}

      {tour?.sunsetExtension ? <ExtensionToggle draft={draft} patch={patch} /> : null}

      <div className="flex items-start gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-sm text-emerald-100">
        <span aria-hidden className="text-lg">💧</span>
        <p>{t({ de: "Immer inklusive: Wasser, Softdrinks & eine Auswahl vorbereiteter Früchte.", en: "Always included: water, soft drinks & a selection of prepared fruit." })}</p>
      </div>

      <section>
        <p className="mb-2 text-sm font-semibold text-slate-200">{t({ de: "Anlass? (optional)", en: "Occasion? (optional)" })}</p>
        <div className="hide-scroll -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {OCCASIONS.map((o) => (
            <Chip key={o.id} active={draft.occasion === o.id} onClick={() => patch((d) => ({ occasion: d.occasion === o.id ? null : o.id }))}>
              <span aria-hidden>{o.emoji}</span>
              {t(o.label)}
            </Chip>
          ))}
        </div>
      </section>
    </div>
  );
}

function ExtensionToggle({ draft, patch }: Pick<StepProps, "draft" | "patch">) {
  const { t } = useTx();
  const on = hasExtension(draft);
  return (
    <motion.button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => patch((d) => ({ sunsetExtension: !d.sunsetExtension }))}
      whileTap={{ scale: 0.985 }}
      className={cn(
        "si-glow-border relative flex w-full flex-col gap-3 overflow-hidden rounded-3xl p-4 text-left transition sm:flex-row sm:items-center sm:p-5",
        on ? "bg-gradient-to-br from-si-gold/30 to-si-gold/5" : "bg-gradient-to-br from-white/[0.09] to-white/[0.02] hover:from-white/[0.12]",
      )}
    >
      <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-si-gold/25 blur-3xl" />
      <span className="flex items-center gap-3 sm:flex-1">
        <span aria-hidden className={cn("grid size-14 shrink-0 place-items-center rounded-2xl text-3xl", on ? "bg-si-gold/30" : "bg-white/10")}>
          🌅
        </span>
        <span className="min-w-0">
          <span className="block text-lg font-extrabold text-white">{t(SUNSET_EXTENSION.label)}</span>
          <span className="mt-0.5 block text-sm leading-snug text-slate-300">{t(SUNSET_EXTENSION.desc)}</span>
        </span>
      </span>
      <span className="flex items-center justify-between gap-4 border-t border-white/10 pt-3 sm:border-0 sm:pt-0">
        <span className="text-right leading-tight">
          <span className="block font-extrabold text-amber-300">+{formatTHB(SUNSET_EXTENSION.price)}</span>
          <span className="block text-xs text-slate-400">{t({ de: "pro Boot", en: "per boat" })}</span>
        </span>
        <span
          aria-hidden
          className={cn("relative inline-flex h-8 w-14 shrink-0 items-center rounded-full p-1 transition-colors", on ? "bg-si-gold" : "bg-white/15")}
        >
          <motion.span layout transition={{ type: "spring", stiffness: 500, damping: 32 }} className={cn("size-6 rounded-full bg-white shadow", on && "ml-auto")} />
        </span>
      </span>
    </motion.button>
  );
}

/** Fishing tours: pick "fishing + snorkelling" or "fishing only" (only where the tour offers both), plus the gear-damage note. */
function FishingChoice({ draft, patch }: Pick<StepProps, "draft" | "patch">) {
  const { t } = useTx();
  const tour = currentTour(draft);
  if (!tour?.fishing) return null;
  const modes = FISH_MODES.filter((m) => tour.fishing!.modes.includes(m.id));
  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
      <p className="font-extrabold text-white">
        {t({ de: "Angeln", en: "Fishing" })} · {t(tour.fishing.depth)}
      </p>
      {modes.length > 1 ? (
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={t({ de: "Variante", en: "Option" })}>
          {modes.map((m) => (
            <Chip key={m.id} active={draft.fishMode === m.id} onClick={() => patch({ fishMode: m.id })}>
              {t(m.label)}
            </Chip>
          ))}
        </div>
      ) : (
        <p className="mt-1 text-sm text-slate-300">{t(modes[0].label)}</p>
      )}
      <p className="mt-3 text-xs leading-relaxed text-slate-400">{t(FISHING_GEAR_NOTE)}</p>
    </section>
  );
}

/* ═════════════════ Step 4 · Contact & summary ═════════════════ */


export function ContactStep({
  draft,
  patch,
  showErrors,
  onSend,
  waHref,
}: StepProps & { showErrors: boolean; onSend: () => boolean; waHref: string }) {
  const { t } = useTx();
  const errs = contactErrors(draft);
  const e = (k: keyof typeof errs) => (showErrors && errs[k] ? t(errs[k]!) : undefined);
  const valid = Object.keys(errs).length === 0;

  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <section className="space-y-4">
        <SectionHead title={t({ de: "Ihre Kontaktdaten", en: "Your contact details" })} sub={t({ de: "Wir antworten persönlich – kein Callcenter.", en: "We reply personally – no call centre." })} />
        <Field label={`${t({ de: "Name", en: "Name" })} *`} error={e("name")}>
          <input className={inputCls} value={draft.name} onChange={(ev) => patch({ name: ev.target.value })} autoComplete="name" placeholder={t({ de: "Vor- und Nachname", en: "First and last name" })} />
        </Field>
        <Field
          label={t({ de: "WhatsApp-Nummer (optional)", en: "WhatsApp number (optional)" })}
          hint={t({ de: "Nur falls Sie von einer anderen Nummer schreiben", en: "Only if you write from a different number" })}
          error={e("phone")}
        >
          <input className={inputCls} type="tel" inputMode="tel" value={draft.phone} onChange={(ev) => patch({ phone: ev.target.value })} autoComplete="tel" placeholder="+44 7700 900123" />
        </Field>
        <Field label={`${t({ de: "Abholort / Area", en: "Pickup area" })} *`} error={e("area")}>
          <span className="relative block">
            <select
              className={cn(inputCls, "appearance-none pr-11", !draft.area && "text-slate-400")}
              value={draft.area ?? ""}
              onChange={(ev) => patch({ area: ev.target.value || null })}
              aria-required="true"
            >
              <option value="" disabled>
                {t({ de: "Bitte wählen", en: "Please choose" })}
              </option>
              {AREAS.map((a) => (
                <option key={a.id} value={a.id} className="bg-si-navy text-white">
                  {t(a.label)}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-slate-400" />
          </span>
        </Field>
        <Field label={t({ de: "Hotel (optional)", en: "Hotel (optional)" })} hint={t({ de: "Hilft bei der Absprache des Treffpunkts", en: "Helps us agree the meeting point" })}>
          <input className={inputCls} value={draft.hotel} onChange={(ev) => patch({ hotel: ev.target.value })} placeholder={t({ de: "z. B. Centara Ao Nang", en: "e.g. Centara Ao Nang" })} />
        </Field>
        <Field label={`${t({ de: "Wie haben Sie von uns erfahren?", en: "How did you hear about us?" })} *`} error={e("source")}>
          <div className="flex flex-wrap gap-2" role="group">
            {SOURCES.map((s) => (
              <Chip key={s.id} active={draft.source === s.id} onClick={() => patch({ source: s.id })}>
                {t(s.label)}
              </Chip>
            ))}
          </div>
        </Field>
        <Field label={t({ de: "Bemerkung (optional)", en: "Remark (optional)" })}>
          <input
            className={inputCls}
            value={draft.wishes}
            maxLength={WISHES_MAX}
            onChange={(ev) => patch({ wishes: ev.target.value.replace(/[\r\n]+/g, " ") })}
            placeholder={t({ de: "z. B. Allergien, Lieblingsinsel", en: "e.g. allergies, favourite island" })}
          />
        </Field>
      </section>

      <section>
        <Receipt draft={draft} />
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-1">
          <a
            href={valid ? waHref : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!valid}
            onClick={(ev) => {
              if (!onSend()) ev.preventDefault();
            }}
            className={cn(btn.whatsapp, "w-full", !valid && "opacity-60")}
          >
            <WhatsAppIcon className="size-5" />
            {t({ de: "Anfrage per WhatsApp senden", en: "Send request via WhatsApp" })}
          </a>
        </div>
        <p className="mt-2 text-center text-xs text-slate-500">
          {t({
            de: "Buchung nur per WhatsApp: Ihre Buchungsdaten stehen schon in der Nachricht.",
            en: "Booking is via WhatsApp only: your booking details are already in the message.",
          })}
        </p>
      </section>
    </div>
  );
}
export function Receipt({ draft }: { draft: Draft }) {
  const { t, lang } = useTx();
  const tour = currentTour(draft);
  const price = priceBreakdown(draft);
  const locale = htmlLang(lang);
  const slot = draft.slot ? slotInfo(draft.slot) : null;
  const win = timeWindow(draft);
  const dateStr = draft.date
    ? new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "long", year: "numeric" }).format(new Date(`${draft.date}T12:00:00`))
    : null;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-5">
      <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-si-cyan/20 blur-3xl" />
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">{t({ de: "Ihre Übersicht", en: "Your summary" })}</p>
      <div className="mt-3 flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-si-cyan/15 text-cyan-300">
          <Sailboat className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-bold leading-snug text-white">{tour ? t(tour.title) : t({ de: "Noch keine Tour gewählt", en: "No tour chosen yet" })}</p>
          {tour ? <p className="mt-0.5 text-xs text-slate-400">{hasExtension(draft) ? `${slot ? `${t(slot.label)} · ` : ""}${win}` : t(tour.duration)}</p> : null}
        </div>
        <span className="shrink-0 font-semibold tabular-nums text-white">{formatTHB(price.base)}</span>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
        <div className="rounded-xl bg-black/20 p-2.5">
          <dt className="text-[11px] text-slate-500">{t({ de: "Datum", en: "Date" })}</dt>
          <dd className="font-semibold text-white">{dateStr ?? "—"}</dd>
        </div>
        <div className="rounded-xl bg-black/20 p-2.5">
          <dt className="text-[11px] text-slate-500">{t({ de: "Uhrzeit", en: "Time" })}</dt>
          <dd className="font-semibold tabular-nums text-white">{win ? `${win}${slot ? ` · ${t(slot.label)}` : ""}` : "—"}</dd>
        </div>
        <div className="col-span-2 rounded-xl bg-black/20 p-2.5">
          <dt className="text-[11px] text-slate-500">{t({ de: "Gäste", en: "Guests" })}</dt>
          <dd className="font-semibold text-white">
            {draft.guests}
            {draft.kids ? ` · ${t({ de: "davon Kinder", en: "of which children" })}: ${draft.kids}` : ""}
          </dd>
        </div>
      </dl>
      {tour?.fishing ? (
        <p className="mt-3 rounded-xl bg-black/20 p-2.5 text-sm text-slate-200">
          {t(tour.fishing.depth)}
          {tour.fishing.modes.length > 1 && draft.fishMode ? ` · ${t(FISH_MODES.find((m) => m.id === draft.fishMode)!.label)}` : ` · ${t({ de: "nur Angeln", en: "fishing only" })}`}
        </p>
      ) : null}
      {price.extension ? (
        <ul className="mt-3 border-t border-dashed border-white/15 pt-2">
          <li className="flex items-start justify-between gap-3 py-1.5 text-sm">
            <span className="min-w-0 text-slate-300">
              <span aria-hidden>🌅 </span>
              {t(SUNSET_EXTENSION.label)}
            </span>
            <span className="shrink-0 font-semibold tabular-nums text-white">+{formatTHB(price.extension)}</span>
          </li>
        </ul>
      ) : null}
      <div className="mt-3 flex items-end justify-between gap-3 border-t border-dashed border-white/15 pt-4">
        <span className="text-sm font-semibold text-slate-300">{t({ de: "Gesamt", en: "Total" })}</span>
        <AnimatedPrice value={price.total} className="si-text-gradient text-3xl font-extrabold sm:text-4xl" />
      </div>
      <ParkFeeNotice draft={draft} className="mt-3" />
      <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
        {t({ de: "Endpreis pro Boot · 30 % Anzahlung nach Bestätigung · kostenlose Umbuchung bei Schlechtwetter", en: "Final price per boat · 30% deposit after confirmation · free rebooking in bad weather" })}
      </p>
    </div>
  );
}
