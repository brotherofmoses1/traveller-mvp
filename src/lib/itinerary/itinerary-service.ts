// Placeholder itinerary item storage.
//
// Same pattern as the other mock services here: TRA-27 needs add/remove/
// reorder to call *something* before real persistence exists. In-memory,
// keyed by tripId + date, `order` is a 0-based index within that day.

import type { ItineraryItem, ItineraryItemInput } from "./types";

let items: ItineraryItem[] = [
  {
    id: "item-1",
    tripId: "seed-1",
    date: "2026-09-11",
    time: "14:00",
    title: "Check in to hotel",
    notes: null,
    order: 0,
  },
  {
    id: "item-2",
    tripId: "seed-1",
    date: "2026-09-11",
    time: "19:00",
    title: "Dinner in Alfama",
    notes: "Try the sardines",
    order: 1,
  },
];

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function makeId() {
  return `item-${Math.random().toString(36).slice(2, 10)}`;
}

export async function listItineraryItems(
  tripId: string,
): Promise<ItineraryItem[]> {
  await delay(300);
  return items
    .filter((i) => i.tripId === tripId)
    .sort((a, b) => a.date.localeCompare(b.date) || a.order - b.order);
}

export async function addItineraryItem(
  tripId: string,
  input: ItineraryItemInput,
): Promise<ItineraryItem> {
  await delay(350);
  const sameDayCount = items.filter(
    (i) => i.tripId === tripId && i.date === input.date,
  ).length;
  const item: ItineraryItem = {
    id: makeId(),
    tripId,
    order: sameDayCount,
    ...input,
  };
  items = [...items, item];
  return item;
}

export async function removeItineraryItem(id: string): Promise<void> {
  await delay(300);
  items = items.filter((i) => i.id !== id);
}

/** Persists a full reordered list of item IDs for one trip + day. */
export async function reorderItineraryDay(
  tripId: string,
  date: string,
  orderedIds: string[],
): Promise<void> {
  await delay(300);
  const orderById = new Map(orderedIds.map((id, index) => [id, index]));
  items = items.map((i) =>
    i.tripId === tripId && i.date === date && orderById.has(i.id)
      ? { ...i, order: orderById.get(i.id)! }
      : i,
  );
}
