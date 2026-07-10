"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { TripForm } from "@/components/trips/trip-form";
import { createTrip } from "@/lib/trips/trip-service";
import type { TripInput } from "@/lib/trips/types";
import { trackEvent } from "@/lib/monitoring/analytics";

export default function NewTripPage() {
  const router = useRouter();

  async function handleSubmit(input: TripInput) {
    await createTrip(input);
    trackEvent("trip_created", { travelers: input.travelers });
    router.push("/trips");
  }

  return (
    <div className="mx-auto max-w-lg">
      <Link href="/trips" className="text-sm text-muted hover:text-foreground">
        ← My trips
      </Link>
      <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground">
        Create a trip
      </h1>
      <p className="mt-2 text-sm text-muted">
        You can add flights and an itinerary once the trip is set up.
      </p>

      <div className="mt-8 rounded-lg border border-border bg-surface p-6">
        <TripForm submitLabel="Create trip" onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
