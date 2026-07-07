import Link from "next/link";

export function TripsEmptyState() {
  return (
    <div className="rounded-lg border border-dashed border-border px-6 py-16 text-center">
      <p className="tabular text-xs text-muted">NO TRIPS YET</p>
      <h2 className="mt-3 font-display text-xl font-semibold text-foreground">
        Plan your first trip
      </h2>
      <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
        Set your dates, origin, and travelers — flights and budget tracking
        pick up from there.
      </p>
      <Link
        href="/trips/new"
        className="mt-6 inline-flex items-center rounded-md bg-accent px-4 py-2 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-strong"
      >
        Create a trip
      </Link>
    </div>
  );
}
