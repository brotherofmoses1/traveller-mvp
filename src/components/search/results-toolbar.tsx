import type { FlightFilters, SortKey } from "@/lib/flights/types";

export function ResultsToolbar({
  sortKey,
  onSortChange,
  filters,
  onFiltersChange,
  resultCount,
}: {
  sortKey: SortKey;
  onSortChange: (key: SortKey) => void;
  filters: FlightFilters;
  onFiltersChange: (filters: FlightFilters) => void;
  resultCount: number;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3">
      <span className="tabular text-xs text-muted">
        {resultCount} {resultCount === 1 ? "result" : "results"}
      </span>

      <span className="h-4 w-px bg-border" />

      <label className="flex items-center gap-2 text-xs text-muted">
        Sort
        <select
          value={sortKey}
          onChange={(e) => onSortChange(e.target.value as SortKey)}
          className="rounded-md border border-border bg-background px-2 py-1 text-xs text-foreground outline-none focus:border-accent"
        >
          <option value="price">Price</option>
          <option value="duration">Duration</option>
          <option value="departure">Departure time</option>
        </select>
      </label>

      <label className="flex items-center gap-2 text-xs text-muted">
        Stops
        <select
          value={filters.stops}
          onChange={(e) =>
            onFiltersChange({
              ...filters,
              stops: e.target.value as FlightFilters["stops"],
            })
          }
          className="rounded-md border border-border bg-background px-2 py-1 text-xs text-foreground outline-none focus:border-accent"
        >
          <option value="any">Any</option>
          <option value="nonstop">Nonstop</option>
          <option value="1stop">1 stop max</option>
        </select>
      </label>

      <label className="flex items-center gap-2 text-xs text-muted">
        Departs
        <select
          value={filters.departTimeWindow}
          onChange={(e) =>
            onFiltersChange({
              ...filters,
              departTimeWindow: e.target
                .value as FlightFilters["departTimeWindow"],
            })
          }
          className="rounded-md border border-border bg-background px-2 py-1 text-xs text-foreground outline-none focus:border-accent"
        >
          <option value="any">Any time</option>
          <option value="morning">Morning</option>
          <option value="afternoon">Afternoon</option>
          <option value="evening">Evening</option>
        </select>
      </label>

      <label className="flex items-center gap-2 text-xs text-muted">
        Max price
        <input
          type="number"
          min={0}
          placeholder="No limit"
          value={filters.maxPrice ?? ""}
          onChange={(e) =>
            onFiltersChange({
              ...filters,
              maxPrice: e.target.value ? Number(e.target.value) : null,
            })
          }
          className="w-24 rounded-md border border-border bg-background px-2 py-1 text-xs text-foreground outline-none focus:border-accent"
        />
      </label>
    </div>
  );
}
