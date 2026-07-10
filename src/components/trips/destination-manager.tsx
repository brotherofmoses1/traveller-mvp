"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  addDestination,
  listDestinations,
  removeDestination,
  reorderDestinations,
} from "@/lib/destinations/destination-service";
import type { Destination } from "@/lib/destinations/types";

export function DestinationManager({ tripId }: { tripId: string }) {
  const [destinations, setDestinations] = useState<Destination[] | null>(
    null,
  );
  const [name, setName] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dragIndex = useRef<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    listDestinations(tripId).then((result) => {
      if (!cancelled) setDestinations(result);
    });
    return () => {
      cancelled = true;
    };
  }, [tripId]);

  async function handleAdd(e: FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Enter a destination name.");
      return;
    }
    setError(null);
    setIsAdding(true);
    try {
      const created = await addDestination(tripId, trimmed);
      setDestinations((prev) => [...(prev ?? []), created]);
      setName("");
    } finally {
      setIsAdding(false);
    }
  }

  async function handleRemove(id: string) {
    setDestinations((prev) => prev?.filter((d) => d.id !== id) ?? prev);
    await removeDestination(id);
  }

  async function persistOrder(next: Destination[]) {
    setDestinations(next);
    await reorderDestinations(
      tripId,
      next.map((d) => d.id),
    );
  }

  function move(index: number, direction: -1 | 1) {
    if (!destinations) return;
    const target = index + direction;
    if (target < 0 || target >= destinations.length) return;
    const next = [...destinations];
    [next[index], next[target]] = [next[target], next[index]];
    void persistOrder(next);
  }

  function handleDrop(index: number) {
    if (!destinations || dragIndex.current === null) return;
    const from = dragIndex.current;
    if (from === index) {
      dragIndex.current = null;
      setDragOverIndex(null);
      return;
    }
    const next = [...destinations];
    const [moved] = next.splice(from, 1);
    next.splice(index, 0, moved);
    dragIndex.current = null;
    setDragOverIndex(null);
    void persistOrder(next);
  }

  return (
    <div>
      <h2 className="font-display text-lg font-semibold text-foreground">
        Destinations
      </h2>
      <p className="mt-1 text-sm text-muted">
        Drag to reorder, or use the arrows.
      </p>

      {destinations === null && (
        <div className="mt-4 h-24 animate-pulse rounded-lg border border-border bg-surface" />
      )}

      {destinations && destinations.length === 0 && (
        <p className="mt-4 text-sm text-muted">
          No destinations yet — add the first one below.
        </p>
      )}

      {destinations && destinations.length > 0 && (
        <ul className="mt-4 space-y-2">
          {destinations.map((destination, index) => (
            <li
              key={destination.id}
              draggable
              onDragStart={() => {
                dragIndex.current = index;
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverIndex(index);
              }}
              onDragLeave={() => setDragOverIndex(null)}
              onDrop={() => handleDrop(index)}
              className={`flex items-center gap-3 rounded-md border bg-background px-3 py-2.5 transition-colors ${
                dragOverIndex === index
                  ? "border-accent"
                  : "border-border"
              }`}
            >
              <span
                aria-hidden
                className="hidden cursor-grab select-none text-muted sm:inline"
                title="Drag to reorder"
              >
                ⠿
              </span>

              <span className="tabular text-xs text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="flex-1 text-sm text-foreground">
                {destination.name}
              </span>

              <div className="flex shrink-0 items-center">
                <button
                  type="button"
                  onClick={() => move(index, -1)}
                  disabled={index === 0}
                  aria-label={`Move ${destination.name} up`}
                  className="flex h-9 w-9 items-center justify-center rounded text-muted transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => move(index, 1)}
                  disabled={index === destinations.length - 1}
                  aria-label={`Move ${destination.name} down`}
                  className="flex h-9 w-9 items-center justify-center rounded text-muted transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30"
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => handleRemove(destination.id)}
                  aria-label={`Remove ${destination.name}`}
                  className="ml-1 flex h-9 items-center justify-center rounded px-2 text-xs text-danger/80 transition-colors hover:text-danger"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={handleAdd} className="mt-4 flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Add a destination, e.g. Porto"
          disabled={isAdding}
          className="block w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent"
        />
        <button
          type="submit"
          disabled={isAdding}
          className="shrink-0 rounded-md border border-border px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-ink-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isAdding ? "Adding…" : "Add"}
        </button>
      </form>
      {error && <p className="mt-2 text-xs text-danger">{error}</p>}
    </div>
  );
}
