"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  addItineraryItem,
  listItineraryItems,
  removeItineraryItem,
  reorderItineraryDay,
} from "@/lib/itinerary/itinerary-service";
import type { ItineraryItem } from "@/lib/itinerary/types";
import { enumerateDates } from "@/lib/trips/date-range";
import type { Trip } from "@/lib/trips/types";

function formatDayLabel(date: string, index: number) {
  const d = new Date(date + "T00:00:00");
  const weekday = d.toLocaleDateString("en-US", { weekday: "short" });
  const dayMonth = d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
  return `Day ${index + 1} · ${weekday}, ${dayMonth}`;
}

function DayAddForm({
  onAdd,
}: {
  onAdd: (title: string, time: string | null, notes: string | null) => Promise<void>;
}) {
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setIsAdding(true);
    await onAdd(title.trim(), time || null, null);
    setTitle("");
    setTime("");
    setIsAdding(false);
    setIsExpanded(false);
  }

  if (!isExpanded) {
    return (
      <button
        type="button"
        onClick={() => setIsExpanded(true)}
        className="w-full rounded-md border border-dashed border-border px-3 py-2 text-left text-xs text-muted transition-colors hover:border-ink-600 hover:text-foreground"
      >
        + Add activity
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
      <input
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Activity, e.g. Belém Tower"
        disabled={isAdding}
        className="min-w-0 flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted focus:border-accent"
      />
      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        disabled={isAdding}
        className="tabular w-28 rounded-md border border-border bg-background px-2 py-2 text-sm text-foreground outline-none focus:border-accent"
      />
      <button
        type="submit"
        disabled={isAdding || !title.trim()}
        className="rounded-md border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors hover:border-ink-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isAdding ? "Adding…" : "Add"}
      </button>
    </form>
  );
}

function DayColumn({
  tripId,
  date,
  index,
  items,
  onItemsChange,
}: {
  tripId: string;
  date: string;
  index: number;
  items: ItineraryItem[];
  onItemsChange: (items: ItineraryItem[]) => void;
}) {
  const dragIndex = useRef<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  async function handleAdd(
    title: string,
    time: string | null,
    notes: string | null,
  ) {
    const created = await addItineraryItem(tripId, { date, time, title, notes });
    onItemsChange([...items, created]);
  }

  async function handleRemove(id: string) {
    onItemsChange(items.filter((i) => i.id !== id));
    await removeItineraryItem(id);
  }

  async function handleDrop(dropIndex: number) {
    if (dragIndex.current === null) return;
    const from = dragIndex.current;
    dragIndex.current = null;
    setDragOverIndex(null);
    if (from === dropIndex) return;
    const next = [...items];
    const [moved] = next.splice(from, 1);
    next.splice(dropIndex, 0, moved);
    onItemsChange(next);
    await reorderItineraryDay(
      moved.tripId,
      date,
      next.map((i) => i.id),
    );
  }

  async function handleMove(itemIndex: number, direction: -1 | 1) {
    const target = itemIndex + direction;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[itemIndex], next[target]] = [next[target], next[itemIndex]];
    onItemsChange(next);
    await reorderItineraryDay(
      tripId,
      date,
      next.map((i) => i.id),
    );
  }

  return (
    <div className="border-t border-border pt-4 first:border-t-0 first:pt-0">
      <h3 className="tabular text-xs font-medium text-muted">
        {formatDayLabel(date, index)}
      </h3>

      {items.length > 0 && (
        <ul className="mt-2.5 space-y-2">
          {items.map((item, itemIndex) => (
            <li
              key={item.id}
              draggable
              onDragStart={() => {
                dragIndex.current = itemIndex;
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverIndex(itemIndex);
              }}
              onDragLeave={() => setDragOverIndex(null)}
              onDrop={() => handleDrop(itemIndex)}
              className={`flex items-start gap-2 rounded-md border bg-background px-3 py-2.5 transition-colors ${
                dragOverIndex === itemIndex ? "border-accent" : "border-border"
              }`}
            >
              <span
                aria-hidden
                className="mt-1 hidden select-none text-muted sm:inline"
              >
                ⠿
              </span>
              {item.time && (
                <span className="tabular mt-1 shrink-0 text-xs text-accent">
                  {item.time}
                </span>
              )}
              <span className="flex-1 text-sm text-foreground">
                {item.title}
                {item.notes && (
                  <span className="block text-xs text-muted">{item.notes}</span>
                )}
              </span>

              <div className="flex shrink-0 items-center">
                <button
                  type="button"
                  onClick={() => handleMove(itemIndex, -1)}
                  disabled={itemIndex === 0}
                  aria-label={`Move ${item.title} earlier`}
                  className="flex h-9 w-9 items-center justify-center rounded text-muted transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(itemIndex, 1)}
                  disabled={itemIndex === items.length - 1}
                  aria-label={`Move ${item.title} later`}
                  className="flex h-9 w-9 items-center justify-center rounded text-muted transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30"
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => handleRemove(item.id)}
                  aria-label={`Remove ${item.title}`}
                  className="flex h-9 items-center justify-center rounded px-2 text-xs text-danger/80 transition-colors hover:text-danger"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-2.5">
        <DayAddForm onAdd={handleAdd} />
      </div>
    </div>
  );
}

export function ItineraryTimeline({ trip }: { trip: Trip }) {
  const [items, setItems] = useState<ItineraryItem[] | null>(null);
  const days = enumerateDates(trip.startDate, trip.endDate);

  useEffect(() => {
    let cancelled = false;
    listItineraryItems(trip.id).then((result) => {
      if (!cancelled) setItems(result);
    });
    return () => {
      cancelled = true;
    };
  }, [trip.id]);

  function updateDayItems(date: string, nextDayItems: ItineraryItem[]) {
    setItems((prev) => {
      const others = (prev ?? []).filter((i) => i.date !== date);
      return [...others, ...nextDayItems];
    });
  }

  return (
    <div className="rounded-lg border border-border bg-surface p-5">
      <h2 className="font-display text-lg font-semibold text-foreground">
        Itinerary
      </h2>

      {items === null && (
        <div className="mt-4 space-y-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-16 animate-pulse rounded-md border border-border bg-background"
            />
          ))}
        </div>
      )}

      {items && (
        <div className="mt-4 space-y-4">
          {days.map((date, index) => (
            <DayColumn
              key={date}
              tripId={trip.id}
              date={date}
              index={index}
              items={items
                .filter((i) => i.date === date)
                .sort((a, b) => a.order - b.order)}
              onItemsChange={(next) => updateDayItems(date, next)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
