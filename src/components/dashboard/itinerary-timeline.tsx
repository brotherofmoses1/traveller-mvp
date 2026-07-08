export function ItineraryTimeline({ tripId }: { tripId: string }) {
  void tripId; // wired up when TRA-27 replaces this placeholder

  return (
    <div className="rounded-lg border border-border bg-surface p-5">
      <h2 className="font-display text-lg font-semibold text-foreground">
        Itinerary
      </h2>
      <div className="mt-4 space-y-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-16 animate-pulse rounded-md border border-border bg-background"
          />
        ))}
      </div>
      <p className="mt-3 text-xs text-muted">
        Day-by-day planning is coming to this panel next.
      </p>
    </div>
  );
}
