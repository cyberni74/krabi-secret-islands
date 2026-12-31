/**
 * Booking wizard model: draft state, pricing, validation and the operator message.
 * Pure helpers only (no components) – shared by booking.tsx and booking-steps.tsx.
 *
 * Model: one private catamaran, price per boat (final price), max MAX_GUESTS guests. The slot is fixed by the tour
 * (full day 09:00–17:00 or sunset 17:00–20:00); full-day trips can be extended to 19:00 (SUNSET_EXTENSION).
 */
import { BRAND, FISH_MODES, LANGS, MAX_GUESTS, SLOTS, SUNSET_EXTENSION, tourMaxGuests, type FishMode, type L, type Lang, type SlotId, type Tour } from "./content";
import { slotStatus, tourById } from "./booking-data";
import { ENTRANCE_FEE_NOTE, tourClosedOn } from "./park-fees";
import { formatTHB } from "./store";

export { MAX_GUESTS };

export type Draft = {
  tourId: string | null;
  date: string | null;
  /** Fixed by the tour (its only slot); kept in the draft for the message and the stored request. */
  slot: SlotId | null;
  /** Total guests (adults + children), 1..MAX_GUESTS. */
  guests: number;
  /** Of which children. */
  kids: number;
  /** Full-day trip extended to 19:00 (only for tours with `sunsetExtension`). */
  sunsetExtension: boolean;
  /** Fishing tours with snorkelling: the guest picks "fishing + snorkelling" or "fishing only" (fixed on the other fishing tours). */
  fishMode: FishMode | null;
  name: string;
  phone: string;
  /** Pickup area (required), id from AREAS. */
  area: string | null;
  hotel: string;
  /** Short single-line remark (optional). */
  wishes: string;
  occasion: string | null;
  /** "How did you hear about us?" – required, one click. */
  source: string | null;
};

/** "Wie haben Sie von uns erfahren?" – options (one click each). */
export const SOURCES: { id: string; label: L }[] = [
  { id: "google", label: { de: "Google", en: "Google" } },
  { id: "instagram", label: { de: "Instagram", en: "Instagram" } },
  { id: "facebook", label: { de: "Facebook", en: "Facebook" } },
  { id: "tripadvisor", label: { de: "TripAdvisor", en: "TripAdvisor" } },
  { id: "hotel", label: { de: "Hotel/Rezeption", en: "Hotel/reception" } },
  { id: "recommendation", label: { de: "Empfehlung", en: "Recommendation" } },
  { id: "other", label: { de: "Sonstiges", en: "Other" } },
];
/** "Abholort / Area" – pickup area, required, one dropdown choice. The value is kept as given (place names are not translated). */
export const AREAS: { id: string; label: L }[] = [
  { id: "ao-nang", label: { de: "Ao Nang", en: "Ao Nang" } },
  { id: "krabi-town", label: { de: "Krabi Town", en: "Krabi Town" } },
  { id: "klong-muang", label: { de: "Klong Muang", en: "Klong Muang" } },
  { id: "tubkaek", label: { de: "Tubkaek", en: "Tubkaek" } },
  { id: "railay", label: { de: "Railay", en: "Railay" } },
  { id: "nopparat-thara", label: { de: "Nopparat Thara", en: "Nopparat Thara" } },
  { id: "ao-nam-mao", label: { de: "Ao Nam Mao", en: "Ao Nam Mao" } },
  { id: "other", label: { de: "Sonstiges", en: "Other" } },
];
export const AREA_IDS = AREAS.map((a) => a.id) as [string, ...string[]];
export const SOURCE_IDS = SOURCES.map((s) => s.id) as [string, ...string[]];
export const WISHES_MAX = 140;

export const OCCASIONS: { id: string; emoji: string; label: L }[] = [
  { id: "couple", emoji: "💑", label: { de: "Paar", en: "Couple" } },
  { id: "honeymoon", emoji: "🌅", label: { de: "Hochzeitsreise", en: "Honeymoon" } },
  { id: "anniversary", emoji: "💞", label: { de: "Jahrestag", en: "Anniversary" } },
  { id: "proposal", emoji: "💍", label: { de: "Antrag", en: "Proposal" } },
  { id: "family", emoji: "👨‍👩‍👧", label: { de: "Familie", en: "Family" } },
  { id: "friends", emoji: "🙌", label: { de: "Freunde", en: "Friends" } },
  { id: "birthday", emoji: "🎂", label: { de: "Geburtstag", en: "Birthday" } },
];

export const STEP_LABELS: L[] = [
  { de: "Tour", en: "Tour" },
  { de: "Datum & Uhrzeit", en: "Date & time" },
  { de: "Gäste", en: "Guests" },
  { de: "Kontakt & Übersicht", en: "Contact & summary" },
];
export const STEP_COUNT = STEP_LABELS.length;
export const LAST_STEP = STEP_COUNT - 1;

/** Fishing tours: "fishing + snorkelling" is preselected where offered, the offshore tours are fishing only. */
export function defaultFishMode(tour?: Tour): FishMode | null {
  const m = tour?.fishing?.modes;
  return m ? m[0] : null;
}

/** `custom` is ignored (the tour builder no longer exists); kept so older call sites keep working. */
export function initialDraft(tourId: string | null, custom = false): Draft {
  void custom;
  const tour = tourById(tourId);
  return {
    tourId: tour ? tour.id : null,
    date: null,
    slot: tour?.slots[0] ?? null,
    guests: 2,
    kids: 0,
    sunsetExtension: false,
    fishMode: defaultFishMode(tour),
    name: "",
    phone: "",
    area: null,
    hotel: "",
    wishes: "",
    occasion: null,
    source: null,
  };
}

export function currentTour(d: Pick<Draft, "tourId">): Tour | undefined {
  return tourById(d.tourId);
}

export function currentSlots(d: Draft): SlotId[] {
  return currentTour(d)?.slots ?? [];
}

/** Patch for choosing a tour: its only slot, and the extension only where the tour offers it. */
export function selectTour(d: Draft, tour: Tour): Partial<Draft> {
  const max = tourMaxGuests(tour);
  return {
    tourId: tour.id,
    slot: tour.slots[0] ?? null,
    sunsetExtension: tour.sunsetExtension ? d.sunsetExtension : false,
    fishMode: defaultFishMode(tour),
    guests: Math.min(d.guests, max),
    kids: Math.min(d.kids, Math.min(d.guests, max)),
  };
}

export function hasExtension(d: Draft) {
  return !!d.sunsetExtension && !!currentTour(d)?.sunsetExtension;
}

export function basePrice(d: Draft) {
  return currentTour(d)?.price ?? 0;
}

export function priceBreakdown(d: Draft) {
  const base = basePrice(d);
  const extension = hasExtension(d) ? SUNSET_EXTENSION.price : 0;
  return { base, extension, total: base + extension, ...netBreakdown(d) };
}

/** Fixed net table (content.ts): tour net + sunset extension net. Operator use only – never printed in clear in the guest message. */
export function netBreakdown(d: Draft) {
  const netBase = currentTour(d)?.net ?? 0;
  const netExtension = hasExtension(d) ? SUNSET_EXTENSION.net : 0;
  return { netBase, netExtension, netTotal: netBase + netExtension };
}

export const PHONE_RE = /^\+?[\d\s()/-]{7,}$/;

export type ContactErrors = { name?: L; phone?: L; area?: L; source?: L };

export function contactErrors(d: Draft): ContactErrors {
  const e: ContactErrors = {};
  if (d.name.trim().length < 2) e.name = { de: "Bitte geben Sie Ihren Namen ein.", en: "Please enter your name." };
  // Booking runs via WhatsApp only: the guest's number arrives with the message, so phone is optional.
  const phone = d.phone.trim();
  if (phone && !PHONE_RE.test(phone)) e.phone = { de: "Bitte Nummer mit Ländervorwahl angeben, z. B. +49 …", en: "Please include the country code, e.g. +44 …" };
  if (!d.area || !AREAS.some((a) => a.id === d.area)) e.area = { de: "Bitte wählen Sie den Abholort.", en: "Please choose your pickup area." };
  if (!d.source || !SOURCES.some((s) => s.id === d.source))
    e.source = { de: "Bitte wählen Sie, wie Sie von uns erfahren haben.", en: "Please tell us how you heard about us." };
  return e;
}

/** Why the user can't leave step `i` yet (null = fine). */
export function stepBlocker(d: Draft, i: number, todayISO: string): L | null {
  if (i === 0) {
    if (!currentTour(d)) return { de: "Bitte wählen Sie eine Tour.", en: "Please choose a tour." };
  }
  if (i === 1) {
    if (!d.date) return { de: "Bitte wählen Sie ein Datum.", en: "Please choose a date." };
    if (tourClosedOn(d.tourId, d.date))
      return { de: "Diese Tour ist an diesem Datum wegen Saisonsperre nicht buchbar.", en: "This tour cannot be booked on this date (seasonal closure)." };
    if (!d.slot || !currentSlots(d).includes(d.slot) || slotStatus(d.date, d.slot, todayISO, d.tourId) === "booked")
      return { de: "Bitte wählen Sie ein Datum.", en: "Please choose a date." };
  }
  if (i === 2) {
    if (d.guests < 1 || d.guests > tourMaxGuests(currentTour(d)) || d.kids > d.guests)
      return { de: "Bitte Anzahl der Gäste prüfen.", en: "Please check the number of guests." };
  }
  if (i === LAST_STEP) {
    if (Object.keys(contactErrors(d)).length) return { de: "Bitte Kontaktdaten vervollständigen.", en: "Please complete your contact details." };
  }
  return null;
}

/** First step index that is not yet valid (used to cap jumping ahead). */
export function firstBlocked(d: Draft, todayISO: string) {
  for (let i = 0; i < STEP_COUNT; i++) if (stepBlocker(d, i, todayISO)) return i;
  return STEP_COUNT;
}

export function htmlLang(lang: Lang) {
  return LANGS.find((l) => l.id === lang)?.html ?? lang;
}

export function slotInfo(id: SlotId) {
  return SLOTS.find((x) => x.id === id) ?? SLOTS[0];
}

const hhmm = (minutes: number) => `${String(Math.floor(minutes / 60) % 24).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

/** "09:00–17:00", "09:00–19:00" (with extension) or "17:00–20:00"; null without a tour. */
export function timeWindow(d: Draft): string | null {
  const tour = currentTour(d);
  if (!tour) return null;
  const s = slotInfo(d.slot ?? tour.slots[0] ?? "morning");
  const [h, m] = s.time.split(":").map(Number);
  const start = h * 60 + (m || 0);
  const end = start + Math.round(tour.hours * 60) + (hasExtension(d) ? 120 : 0);
  return `${hhmm(start)}–${hhmm(end)}`;
}

/**
 * Operator message (WhatsApp formatting: *bold*). Built in the operator language via tOp.
 */
export function buildMessage(d: Draft, lang: Lang, tOp: (l: L) => string) {
  const opLocale = lang === "de" ? "de-DE" : "en-GB";
  const price = priceBreakdown(d);
  const tour = currentTour(d);
  const win = timeWindow(d);
  const lines: string[] = [];
  lines.push(`*${tOp({ de: "Buchungsanfrage", en: "Booking request" })} – ${BRAND.name}*`);
  lines.push("");
  if (tour) {
    lines.push(`*${tOp({ de: "Tour", en: "Tour" })}:* ${tOp(tour.title)}`);
    lines.push(`${tOp({ de: "Preis Boot", en: "Boat price" })}: ${formatTHB(price.base)}`);
    const mode = tour.fishing ? FISH_MODES.find((m) => m.id === d.fishMode) : undefined;
    if (mode) lines.push(`*${tOp({ de: "Variante", en: "Option" })}:* ${tOp(mode.label)}`);
  }
  if (win) lines.push(`*${tOp({ de: "Zeit", en: "Time" })}:* ${win}`);
  if (d.date) {
    const date = new Date(`${d.date}T12:00:00`).toLocaleDateString(opLocale, {
      weekday: "short",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    lines.push(`*${tOp({ de: "Datum", en: "Date" })}:* ${date}`);
  }
  lines.push(
    `*${tOp({ de: "Gäste", en: "Guests" })}:* ${d.guests}${
      d.kids ? ` (${tOp({ de: "davon Kinder", en: "incl. children" })}: ${d.kids})` : ""
    }`,
  );
  if (tour?.sunsetExtension) {
    lines.push(
      hasExtension(d)
        ? `${tOp(SUNSET_EXTENSION.label)}: +${formatTHB(price.extension)}`
        : `${tOp(SUNSET_EXTENSION.label)}: ${tOp({ de: "nein", en: "no" })}`,
    );
  }

  lines.push("");
  lines.push(`*${tOp({ de: "Gesamtpreis", en: "Total price" })}: ${formatTHB(price.total)}*`);
  lines.push("");
  lines.push(tOp(ENTRANCE_FEE_NOTE));
  lines.push("");
  lines.push(`*${tOp({ de: "Kontakt", en: "Contact" })}:*`);
  lines.push(`${tOp({ de: "Name", en: "Name" })}: ${d.name.trim()}`);
  if (d.phone.trim()) lines.push(`${tOp({ de: "WhatsApp/Telefon", en: "WhatsApp/phone" })}: ${d.phone.trim()}`);
  const area = AREAS.find((a) => a.id === d.area);
  if (area) lines.push(`${tOp({ de: "Area", en: "Area" })}: ${tOp(area.label)}`);
  if (d.hotel.trim()) lines.push(`${tOp({ de: "Hotel", en: "Hotel" })}: ${d.hotel.trim()}`);
  const occ = OCCASIONS.find((o) => o.id === d.occasion);
  if (occ) lines.push(`${tOp({ de: "Anlass", en: "Occasion" })}: ${tOp(occ.label)}`);
  const src = SOURCES.find((s) => s.id === d.source);
  if (src) lines.push(`${tOp({ de: "Wie erfahren", en: "Heard about us via" })}: ${tOp(src.label)}`);
  // Short remark of the guest (optional); the guest can still edit the whole text in WhatsApp before sending.
  if (d.wishes.trim()) lines.push(`*${tOp({ de: "Bemerkung", en: "Remark" })}:* ${d.wishes.trim()}`);
  if (lang === "zh" || lang === "ko" || lang === "ja") {
    const label = LANGS.find((l) => l.id === lang)?.label ?? lang;
    lines.push(`${tOp({ de: "Sprache des Gastes", en: "Guest language" })}: ${label}`);
  }
  // Last line = key for the operator, exact format "Referenz:N21000B24150" (net after N, gross after B, whole numbers, no spaces).
  lines.push(`Referenz:N${price.netTotal}B${price.total}`);
  return lines.join("\n");
}

/** Short, human-friendly request number, e.g. KSI-261005-7QK2 (also the DB key). */
export function newBookingRef(now = new Date()): string {
  const ymd = `${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  return `KSI-${ymd}-${Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("")}`;
}
