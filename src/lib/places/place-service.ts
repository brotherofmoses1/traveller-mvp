// Placeholder autocomplete source.
//
// TRA-22 needs a query -> results function before the real route handler
// (backed by Skyscanner's place-search endpoint) exists. The component
// calls this exact signature — swapping the body for a `fetch("/api/
// places/autocomplete?q=...")` call is the only change TRA-21/TRA-24
// should need.

import { AIRPORTS } from "./data";
import type { Airport } from "./types";

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function searchPlaces(query: string): Promise<Airport[]> {
  await delay(200);
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return AIRPORTS.filter(
    (a) =>
      a.city.toLowerCase().includes(q) ||
      a.code.toLowerCase().includes(q) ||
      a.country.toLowerCase().includes(q),
  ).slice(0, 8);
}

export function formatAirport(airport: Airport): string {
  return `${airport.city} (${airport.code})`;
}
