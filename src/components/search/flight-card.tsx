import type { Flight } from "@/lib/flights/types";

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDuration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}m`;
}

function stopsLabel(stops: number) {
  if (stops === 0) return "Nonstop";
  if (stops === 1) return "1 stop";
  return `${stops} stops`;
}

export function FlightCard({ flight }: { flight: Flight }) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <div className="tabular text-center">
          <p className="text-sm font-medium text-foreground">
            {formatTime(flight.departAt)}
          </p>
          <p className="text-xs text-muted">{flight.originCode}</p>
        </div>
        <div className="flex flex-col items-center px-1">
          <span className="tabular text-xs text-muted">
            {formatDuration(flight.durationMinutes)}
          </span>
          <span className="my-1 h-px w-12 bg-border" />
          <span
            className={`text-xs ${
              flight.stops === 0 ? "text-accent" : "text-muted"
            }`}
          >
            {stopsLabel(flight.stops)}
          </span>
        </div>
        <div className="tabular text-center">
          <p className="text-sm font-medium text-foreground">
            {formatTime(flight.arriveAt)}
          </p>
          <p className="text-xs text-muted">{flight.destinationCode}</p>
        </div>
        <div className="ml-2 hidden text-sm text-muted sm:block">
          {flight.carrier}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:justify-center">
        <span className="text-sm text-muted sm:hidden">{flight.carrier}</span>
        <p className="tabular text-lg font-semibold text-foreground">
          ${flight.price.toLocaleString()}
        </p>
      </div>
    </div>
  );
}
