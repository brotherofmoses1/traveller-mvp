import type { Flight, FlightFilters, SortKey } from "./types";

export const DEFAULT_FILTERS: FlightFilters = {
  maxPrice: null,
  stops: "any",
  departTimeWindow: "any",
};

function departHour(flight: Flight): number {
  return new Date(flight.departAt).getHours();
}

export function applyFilters(
  flights: Flight[],
  filters: FlightFilters,
): Flight[] {
  return flights.filter((f) => {
    if (filters.maxPrice !== null && f.price > filters.maxPrice) return false;
    if (filters.stops === "nonstop" && f.stops !== 0) return false;
    if (filters.stops === "1stop" && f.stops > 1) return false;

    if (filters.departTimeWindow !== "any") {
      const hour = departHour(f);
      if (filters.departTimeWindow === "morning" && !(hour >= 5 && hour < 12))
        return false;
      if (
        filters.departTimeWindow === "afternoon" &&
        !(hour >= 12 && hour < 18)
      )
        return false;
      if (filters.departTimeWindow === "evening" && !(hour >= 18 || hour < 5))
        return false;
    }
    return true;
  });
}

export function applySort(flights: Flight[], sortKey: SortKey): Flight[] {
  const sorted = [...flights];
  sorted.sort((a, b) => {
    if (sortKey === "price") return a.price - b.price;
    if (sortKey === "duration") return a.durationMinutes - b.durationMinutes;
    return a.departAt.localeCompare(b.departAt);
  });
  return sorted;
}
