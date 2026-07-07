"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TripCard } from "@/components/trips/trip-card";
import { TripsEmptyState } from "@/components/trips/trips-empty-state";
import { listTrips } from "@/lib/trips/trip-service";
import type { Trip } from "@/lib/trips/types";

export default function TripsPage() {
  const [trips, setTrips] = useState<Trip[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    listTrips().then((result) => {
      if (!cancelled) setTrips(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <span className="tabular inline-flex items-center rounded-sm border border-border bg-surface px-2 py-1 text-xs text-accent">
            My trips
          </span>
          <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground">
            Where to next?
          </h1>
        </div>

        {trips && trips.length > 0 && (
          <Link
            href="/trips/new"
            className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-strong"
          >
            New trip
          </Link>
        )}
      </div>

      <div className="route-divider mt-6 mb-6" />

      {trips === null && (
        <ul className="space-y-3" aria-busy="true" aria-label="Loading trips">
          {[0, 1].map((i) => (
            <li
              key={i}
              className="h-[70px] animate-pulse rounded-lg border border-border bg-surface"
            />
          ))}
        </ul>
      )}

      {trips && trips.length === 0 && <TripsEmptyState />}

      {trips && trips.length > 0 && (
        <ul className="space-y-3">
          {trips.map((trip) => (
            <li key={trip.id}>
              <TripCard trip={trip} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
