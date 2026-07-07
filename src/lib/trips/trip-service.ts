// Placeholder trip CRUD.
//
// Same reasoning as src/lib/auth/auth-service.ts: TRA-16 (this UI) needs
// list/create/update/delete to call *something* before the real Supabase
// trip-CRUD backend (TRA-15) exists. Function names/shapes here are meant
// to match the eventual server actions closely enough that swapping the
// body is the only change needed.
//
// Storage is an in-memory module-level array — it survives client-side
// navigation within a session but resets on full reload. That's enough to
// review empty/list/create/edit states now; TRA-15 replaces it with real
// persistence.

import type { Trip, TripInput } from "./types";

let trips: Trip[] = [
  {
    id: "seed-1",
    name: "Lisbon long weekend",
    origin: "Istanbul (IST)",
    startDate: "2026-09-11",
    endDate: "2026-09-15",
    travelers: 2,
    createdAt: new Date().toISOString(),
  },
];

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function makeId() {
  return `trip-${Math.random().toString(36).slice(2, 10)}`;
}

export async function listTrips(): Promise<Trip[]> {
  await delay(300);
  return [...trips].sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export async function getTrip(id: string): Promise<Trip | null> {
  await delay(300);
  return trips.find((t) => t.id === id) ?? null;
}

export async function createTrip(input: TripInput): Promise<Trip> {
  await delay(500);
  const trip: Trip = {
    id: makeId(),
    createdAt: new Date().toISOString(),
    ...input,
  };
  trips = [...trips, trip];
  return trip;
}

export async function updateTrip(
  id: string,
  input: TripInput,
): Promise<Trip | null> {
  await delay(500);
  let updated: Trip | null = null;
  trips = trips.map((t) => {
    if (t.id !== id) return t;
    updated = { ...t, ...input };
    return updated;
  });
  return updated;
}

export async function deleteTrip(id: string): Promise<void> {
  await delay(400);
  trips = trips.filter((t) => t.id !== id);
}
