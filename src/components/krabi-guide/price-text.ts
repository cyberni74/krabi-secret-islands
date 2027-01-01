import { SUNSET_EXTENSION, TOURS } from "../secret-islands/content";

type Lang = "de" | "en";

function format(value: number, lang: Lang): string {
  return value.toLocaleString(lang === "de" ? "de-DE" : "en-US", { maximumFractionDigits: 0 });
}

/** Gross customer price derived from the central tour data, optionally divided by the number of guests. */
export function tourPriceText(id: string, lang: Lang, guests = 1): string {
  const value = id === "sunset-extension" ? SUNSET_EXTENSION.price : TOURS.find((t) => t.id === id)?.price;
  if (value === undefined) throw new Error("Unknown tour: " + id);
  return format(Math.round(value / guests), lang);
}

/** Lowest or highest gross price of the combo tours. */
export function comboPriceText(bound: "min" | "max", lang: Lang): string {
  const prices = TOURS.filter((t) => t.categories[0] === "combo").map((t) => t.price);
  return format(bound === "min" ? Math.min(...prices) : Math.max(...prices), lang);
}

/** Lowest gross price of all tours. */
export function startingPriceText(lang: Lang): string {
  return format(Math.min(...TOURS.map((t) => t.price)), lang);
}
