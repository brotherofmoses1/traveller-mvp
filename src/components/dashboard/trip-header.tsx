import Link from "next/link";
import type { Trip } from "@/lib/trips/types";

function formatDateRange(startDate: string, endDate: string) {
  const start = new Date(startDate + "T00:00:00");
  const end = new Date(endDate + "T00:00:00");
  const fmt: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
  return `${start.toLocaleDateString("en-US", fmt)} – ${end.toLocaleDateString(
    "en-US",
    fmt,
  )}, ${end.getFullYear()}`;
}

export function TripHeader({ trip }: { trip: Trip }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <span className="tabular inline-flex items-center rounded-sm border border-border bg-surface px-2 py-1 text-xs text-accent">
          {formatDateRange(trip.startDate, trip.endDate)}
        </span>
        <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground">
          {trip.name}
        </h1>
        <p className="tabular mt-1 text-sm text-muted">
          From {trip.origin} · {trip.travelers}{" "}
          {trip.travelers === 1 ? "traveler" : "travelers"}
        </p>
      </div>

      <Link
        href={`/trips/${trip.id}/edit`}
        className="rounded-md border border-border px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-ink-600"
      >
        Edit trip
      </Link>
    </div>
  );
}
