export function BudgetSidebar({ tripId }: { tripId: string }) {
  void tripId; // wired up when TRA-28 replaces this placeholder

  return (
    <div className="rounded-lg border border-border bg-surface p-5">
      <h2 className="font-display text-lg font-semibold text-foreground">
        Budget
      </h2>
      <div className="mt-4 space-y-3">
        <div className="h-8 animate-pulse rounded-md border border-border bg-background" />
        <div className="h-24 animate-pulse rounded-md border border-border bg-background" />
      </div>
      <p className="mt-3 text-xs text-muted">
        Budget tracking is coming to this panel next.
      </p>
    </div>
  );
}
