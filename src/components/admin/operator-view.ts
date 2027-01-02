/**
 * Operator-side helpers for /anfragen: net / gross / commission from the fixed net table (content.ts) and the
 * "Für Captain kopieren" block. Never used on guest-facing pages.
 */
import { FISH_MODES, SUNSET_EXTENSION, TOURS } from "@/components/secret-islands/content";
import { AREAS, OCCASIONS, SOURCES } from "@/components/secret-islands/booking-model";

export type OperatorRow = {
  tour_title: string;
  tour_date: string | null;
  time_window?: string | null;
  slot?: string | null;
  guests: number;
  kids: number;
  area?: string | null;
  hotel: string | null;
  occasion: string | null;
  wishes: string | null;
  sunset_extension?: boolean | null;
  total_thb: number;
  net_thb?: number | null;
  fish_mode?: string | null;
  source?: string | null;
};

/** Net prices of tours that are no longer offered, keyed by the German title stored with older requests. */
const RETIRED_TOUR_NETS: Record<string, number> = { "4 Islands Sunset Tour": 7000 };

const thb = (n: number) => `฿${n.toLocaleString("de-DE")}`;

/** Net price of a request: the value stored with the request, otherwise from the fixed table by German tour title. */
export function rowNet(r: OperatorRow): number | null {
  if (r.net_thb != null) return r.net_thb;
  const tour = TOURS.find((t) => t.title.de === r.tour_title);
  if (tour) return tour.net + (r.sunset_extension ? SUNSET_EXTENSION.net : 0);
  // Retired on 2027-01-02: display only, so older stored requests keep their net. Not offered anywhere.
  const retired = RETIRED_TOUR_NETS[r.tour_title];
  return retired ?? null;
}

/** Brutto, Netto and Provision (Brutto − Netto) for display. Null when the tour is not in the table (manual entries). */
export function rowMoney(r: OperatorRow) {
  const net = rowNet(r);
  return net == null ? null : { gross: r.total_thb, net, commission: r.total_thb - net };
}

export const areaLabel = (id?: string | null) => AREAS.find((a) => a.id === id)?.label.en ?? null;

export const sourceLabel = (id?: string | null) => SOURCES.find((s) => s.id === id)?.label.de ?? null;

/** Block for the captain: tour, date, time, guests/children, area, hotel, occasion, remark, net price. No gross, no commission, no customer contact. */
export function captainBlock(r: OperatorRow): string {
  const net = rowNet(r);
  const mode = FISH_MODES.find((m) => m.id === r.fish_mode)?.label.de;
  const occasion = OCCASIONS.find((o) => o.id === r.occasion)?.label.de ?? r.occasion;
  return [
    `Tour: ${r.tour_title}${mode ? ` (${mode})` : ""}${r.sunset_extension ? " + Sunset-Verlängerung bis 19:00" : ""}`,
    `Datum: ${r.tour_date ?? "–"}`,
    `Uhrzeit: ${r.time_window ?? "–"}`,
    `Gäste: ${r.guests}${r.kids ? ` (davon Kinder: ${r.kids})` : ""}`,
    `Area: ${areaLabel(r.area) ?? "–"}`,
    `Hotel: ${r.hotel || "–"}`,
    `Anlass: ${occasion || "–"}`,
    `Bemerkung: ${r.wishes || "–"}`,
    `Nettopreis: ${net == null ? "–" : thb(net)}`,
  ].join("\n");
}
