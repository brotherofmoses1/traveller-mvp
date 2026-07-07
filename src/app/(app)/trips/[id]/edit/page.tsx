"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { TripForm } from "@/components/trips/trip-form";
import { DestinationManager } from "@/components/trips/destination-manager";
import { deleteTrip, getTrip, updateTrip } from "@/lib/trips/trip-service";
import type { Trip, TripInput } from "@/lib/trips/types";

export default function EditTripPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [trip, setTrip] = useState<Trip | null | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    getTrip(id).then((result) => {
      if (!cancelled) setTrip(result);
    });
    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleSubmit(input: TripInput) {
    await updateTrip(id, input);
    router.push("/trips");
  }

  async function handleDelete() {
    await deleteTrip(id);
    router.push("/trips");
  }

  return (
    <div className="mx-auto max-w-lg">
      <Link href="/trips" className="text-sm text-muted hover:text-foreground">
        ← My trips
      </Link>

      {trip === undefined && (
        <div className="mt-8 h-64 animate-pulse rounded-lg border border-border bg-surface" />
      )}

      {trip === null && (
        <div className="mt-8 rounded-lg border border-border bg-surface p-6 text-center">
          <p className="text-sm text-muted">
            This trip doesn&apos;t exist anymore.
          </p>
          <Link
            href="/trips"
            className="mt-3 inline-block text-sm text-accent hover:underline"
          >
            Back to my trips
          </Link>
        </div>
      )}

      {trip && (
        <>
          <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground">
            Edit {trip.name}
          </h1>
          <div className="mt-8 rounded-lg border border-border bg-surface p-6">
            <TripForm
              initialValue={{
                name: trip.name,
                origin: trip.origin,
                startDate: trip.startDate,
                endDate: trip.endDate,
                travelers: trip.travelers,
              }}
              submitLabel="Save changes"
              onSubmit={handleSubmit}
              onDelete={handleDelete}
            />
          </div>

          <div className="mt-8 rounded-lg border border-border bg-surface p-6">
            <DestinationManager tripId={trip.id} />
          </div>
        </>
      )}
    </div>
  );
}
