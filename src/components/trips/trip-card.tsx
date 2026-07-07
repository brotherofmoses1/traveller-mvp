import Link from "next/link";
import type { Trip } from "@/lib/trips/types";

function formatDateRange(startDate: string, endDate: string) {
  const start = new Date(startDate + "T00:00:00");
  const end = new Date(endDate + "T00:00:00");
  const fmt: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
  const sameYear = start.getFullYear() === end.getFullYear();
  return `${start.toLocaleDateString("en-US", fmt)} – ${end.toLocaleDateString(
    "en-US",
    sameYear ? fmt : { ...fmt, year: "numeric" },
  )}, ${end.getFullYear()}`;
}

export function TripCard({ trip }: { trip: Trip }) {
  return (
    <Link
      href={`/trips/${trip.id}/edit`}
      className="group flex items-center justify-between gap-4 rounded-lg border border-border bg-surface px-5 py-4 transition-colors hover:border-ink-600"
    >
      <div className="min-w-0">
        <h3 className="truncate font-display text-base font-semibold text-foreground">
          {trip.name}
        </h3>
        <p className="tabular mt-1 text-xs text-muted">
          {formatDateRange(trip.startDate, trip.endDate)} · from {trip.origin}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <span className="tabular rounded-sm border border-border px-2 py-1 text-xs text-muted">
          {trip.travelers} {trip.travelers === 1 ? "traveler" : "travelers"}
        </span>
        <span
          aria-hidden
          className="text-muted transition-transform group-hover:translate-x-0.5"
        >
          →
        </span>
      </div>
    </Link>
  );
}
