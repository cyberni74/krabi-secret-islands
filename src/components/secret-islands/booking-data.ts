import { TOURS, type SlotId, type Tour } from "./content";
import { tourClosedOn } from "./park-fees";

/* ───────────── Availability ───────────── */

export type SlotStatus = "free" | "limited" | "booked";

/**
 * Availability (no backend yet): past dates, today and seasonal closures are closed, everything else is requestable.
 */
export function slotStatus(dateISO: string, slot: SlotId, todayISO: string, tourId?: string | null): SlotStatus {
  // Honest default until a real availability backend exists: every future slot is requestable,
  // the operator confirms. (Random "limited"/"booked" days would be fake scarcity.)
  void slot;
  if (tourClosedOn(tourId, dateISO)) return "booked";
  return dateISO <= todayISO ? "booked" : "free";
}

export function dayStatus(dateISO: string, slots: SlotId[], todayISO: string, tourId?: string | null): SlotStatus {
  const st = slots.map((s) => slotStatus(dateISO, s, todayISO, tourId));
  if (!st.length || st.every((s) => s === "booked")) return "booked";
  if (st.some((s) => s === "free")) return "free";
  return "limited";
}

export function toISODate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function tourById(id: string | null | undefined): Tour | undefined {
  return TOURS.find((t) => t.id === id);
}
