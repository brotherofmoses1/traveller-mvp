export function FlightCardSkeleton() {
  return (
    <div className="flex animate-pulse items-center justify-between rounded-lg border border-border bg-surface p-4">
      <div className="flex items-center gap-4">
        <div className="space-y-1.5">
          <div className="h-4 w-12 rounded bg-border" />
          <div className="h-3 w-8 rounded bg-border" />
        </div>
        <div className="flex flex-col items-center gap-1.5 px-1">
          <div className="h-3 w-10 rounded bg-border" />
          <div className="h-px w-12 bg-border" />
          <div className="h-3 w-14 rounded bg-border" />
        </div>
        <div className="space-y-1.5">
          <div className="h-4 w-12 rounded bg-border" />
          <div className="h-3 w-8 rounded bg-border" />
        </div>
      </div>
      <div className="h-6 w-16 rounded bg-border" />
    </div>
  );
}
