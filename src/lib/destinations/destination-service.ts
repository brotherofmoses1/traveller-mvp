// Placeholder destination CRUD + reorder.
//
// Same pattern as auth-service.ts / trip-service.ts: TRA-17 needs
// add/remove/reorder to call *something* before a real server action
// backs it. In-memory, keyed by tripId, order is a plain 0-based index.

import type { Destination } from "./types";

let destinations: Destination[] = [
  { id: "dest-1", tripId: "seed-1", name: "Lisbon", order: 0 },
  { id: "dest-2", tripId: "seed-1", name: "Porto", order: 1 },
];

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function makeId() {
  return `dest-${Math.random().toString(36).slice(2, 10)}`;
}

export async function listDestinations(tripId: string): Promise<Destination[]> {
  await delay(250);
  return destinations
    .filter((d) => d.tripId === tripId)
    .sort((a, b) => a.order - b.order);
}

export async function addDestination(
  tripId: string,
  name: string,
): Promise<Destination> {
  await delay(350);
  const currentCount = destinations.filter((d) => d.tripId === tripId).length;
  const destination: Destination = {
    id: makeId(),
    tripId,
    name,
    order: currentCount,
  };
  destinations = [...destinations, destination];
  return destination;
}

export async function removeDestination(id: string): Promise<void> {
  await delay(300);
  destinations = destinations.filter((d) => d.id !== id);
}

/** Persists a full reordered list of destination IDs for one trip. */
export async function reorderDestinations(
  tripId: string,
  orderedIds: string[],
): Promise<void> {
  await delay(300);
  const orderById = new Map(orderedIds.map((id, index) => [id, index]));
  destinations = destinations.map((d) =>
    d.tripId === tripId && orderById.has(d.id)
      ? { ...d, order: orderById.get(d.id)! }
      : d,
  );
}
