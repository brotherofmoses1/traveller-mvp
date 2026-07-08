// Placeholder flight search.
//
// TRA-23 needs search params -> a results list before the real Skyscanner
// search route handler exists. Results are deterministically generated
// from the params (same search always returns the same list) so the UI
// is reviewable and testable without live data. Swapping the body for a
// `fetch("/api/flights/search", ...)` call is the intended TRA-24 change.

import type { Flight, FlightSearchParams } from "./types";

const CARRIERS = [
  "Turkish Airlines",
  "Pegasus",
  "Lufthansa",
  "Air France",
  "KLM",
  "British Airways",
];

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function seededRandom(seed: number) {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) || 1;
}

function extractCode(place: string): string {
  const match = place.match(/\(([A-Z]{3})\)/);
  return match ? match[1] : place.slice(0, 3).toUpperCase();
}

export async function searchFlights(
  params: FlightSearchParams,
): Promise<Flight[]> {
  await delay(700);

  const originCode = extractCode(params.origin);
  const destinationCode = extractCode(params.destination);
  if (!originCode || !destinationCode || !params.departDate) return [];

  const seed = hashString(
    `${originCode}-${destinationCode}-${params.departDate}`,
  );
  const rand = seededRandom(seed);
  const count = 4 + Math.floor(rand() * 5); // 4–8 results

  const results: Flight[] = Array.from({ length: count }, (_, i) => {
    const stops = rand() < 0.45 ? 0 : rand() < 0.85 ? 1 : 2;
    const durationMinutes =
      120 + stops * 90 + Math.floor(rand() * 180);
    const departHour = 5 + Math.floor(rand() * 18);
    const departMinute = Math.floor(rand() * 12) * 5;
    const departAt = new Date(
      `${params.departDate}T${String(departHour).padStart(2, "0")}:${String(
        departMinute,
      ).padStart(2, "0")}:00`,
    );
    const arriveAt = new Date(departAt.getTime() + durationMinutes * 60_000);
    const basePrice = 80 + stops * 40 + Math.floor(rand() * 260);

    return {
      id: `${seed}-${i}`,
      carrier: CARRIERS[Math.floor(rand() * CARRIERS.length)],
      originCode,
      destinationCode,
      departAt: departAt.toISOString(),
      arriveAt: arriveAt.toISOString(),
      durationMinutes,
      stops,
      price: basePrice * params.passengers,
      currency: "USD",
    };
  });

  return results;
}
