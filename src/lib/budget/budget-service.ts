// Placeholder budget_items storage.
//
// Same pattern as the other mock services here. Seeds one row per default
// category for the seed trip so the tracker isn't empty on first look.
// `spent` will eventually be derived from booked flights + logged
// expenses; for now it's editable directly so the UI is reviewable.

import type { BudgetCategory, BudgetItem } from "./types";

const DEFAULT_CATEGORIES: BudgetCategory[] = [
  "Flights",
  "Lodging",
  "Food",
  "Activities",
  "Transport",
  "Other",
];

let items: BudgetItem[] = [
  { id: "b-1", tripId: "seed-1", category: "Flights", allocated: 400, spent: 380 },
  { id: "b-2", tripId: "seed-1", category: "Lodging", allocated: 500, spent: 520 },
  { id: "b-3", tripId: "seed-1", category: "Food", allocated: 250, spent: 90 },
  { id: "b-4", tripId: "seed-1", category: "Activities", allocated: 150, spent: 0 },
  { id: "b-5", tripId: "seed-1", category: "Transport", allocated: 80, spent: 20 },
  { id: "b-6", tripId: "seed-1", category: "Other", allocated: 100, spent: 0 },
];

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function makeId() {
  return `b-${Math.random().toString(36).slice(2, 10)}`;
}

export async function listBudgetItems(tripId: string): Promise<BudgetItem[]> {
  await delay(300);
  const existing = items.filter((i) => i.tripId === tripId);
  if (existing.length > 0) return existing;

  // First visit for this trip: seed one zeroed row per default category.
  const seeded = DEFAULT_CATEGORIES.map((category) => ({
    id: makeId(),
    tripId,
    category,
    allocated: 0,
    spent: 0,
  }));
  items = [...items, ...seeded];
  return seeded;
}

export async function updateBudgetItem(
  id: string,
  patch: Partial<Pick<BudgetItem, "allocated" | "spent">>,
): Promise<BudgetItem | null> {
  await delay(300);
  let updated: BudgetItem | null = null;
  items = items.map((i) => {
    if (i.id !== id) return i;
    updated = { ...i, ...patch };
    return updated;
  });
  return updated;
}
