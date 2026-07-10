"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { TripHeader } from "@/components/dashboard/trip-header";
import { ItineraryTimeline } from "@/components/dashboard/itinerary-timeline";
import { BudgetSidebar } from "@/components/dashboard/budget-sidebar";
import { AiSuggestionsPanel } from "@/components/dashboard/ai-suggestions-panel";
import { getTrip } from "@/lib/trips/trip-service";
import type { Trip } from "@/lib/trips/types";

export default function TripDashboardPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [trip, setTrip] = useState<Trip | null | undefined>(undefined);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    getTrip(id).then((result) => {
      if (!cancelled) setTrip(result);
    });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (trip === undefined) {
    return (
      <div className="space-y-6">
        <div className="h-20 animate-pulse rounded-lg border border-border bg-surface" />
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="h-64 animate-pulse rounded-lg border border-border bg-surface" />
          <div className="h-64 animate-pulse rounded-lg border border-border bg-surface" />
        </div>
      </div>
    );
  }

  if (trip === null) {
    return (
      <div className="rounded-lg border border-border bg-surface p-6 text-center">
        <p className="text-sm text-muted">This trip doesn&apos;t exist anymore.</p>
        <Link
          href="/trips"
          className="mt-3 inline-block text-sm text-accent hover:underline"
        >
          Back to my trips
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link href="/trips" className="text-sm text-muted hover:text-foreground">
        ← My trips
      </Link>

      <TripHeader trip={trip} />

      <AiSuggestionsPanel
        trip={trip}
        onAccepted={() => setRefreshKey((k) => k + 1)}
      />

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <ItineraryTimeline key={refreshKey} trip={trip} />
        <BudgetSidebar tripId={trip.id} />
      </div>
    </div>
  );
}
