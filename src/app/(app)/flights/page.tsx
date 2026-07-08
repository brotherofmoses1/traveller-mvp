"use client";

import { useMemo, useState } from "react";
import { SearchForm } from "@/components/search/search-form";
import { ResultsToolbar } from "@/components/search/results-toolbar";
import { FlightCard } from "@/components/search/flight-card";
import { searchFlights } from "@/lib/flights/flight-service";
import { applyFilters, applySort, DEFAULT_FILTERS } from "@/lib/flights/filters";
import type {
  Flight,
  FlightFilters,
  FlightSearchParams,
  SortKey,
} from "@/lib/flights/types";

type SearchState = "idle" | "loading" | "success" | "error";

export default function SearchPage() {
  const [state, setState] = useState<SearchState>("idle");
  const [results, setResults] = useState<Flight[]>([]);
  const [sortKey, setSortKey] = useState<SortKey>("price");
  const [filters, setFilters] = useState<FlightFilters>(DEFAULT_FILTERS);

  async function handleSearch(params: FlightSearchParams) {
    setState("loading");
    try {
      const flights = await searchFlights(params);
      setResults(flights);
      setState("success");
    } catch {
      setState("error");
    }
  }

  const visibleResults = useMemo(
    () => applySort(applyFilters(results, filters), sortKey),
    [results, filters, sortKey],
  );

  return (
    <div>
      <span className="tabular inline-flex items-center rounded-sm border border-border bg-surface px-2 py-1 text-xs text-accent">
        Search flights
      </span>
      <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground">
        Find your flight
      </h1>

      <div className="mt-6">
        <SearchForm onSearch={handleSearch} isSearching={state === "loading"} />
      </div>

      <div className="mt-6 space-y-3">
        {state === "loading" && (
          <ul className="space-y-3" aria-busy="true" aria-label="Searching flights">
            {[0, 1, 2].map((i) => (
              <li
                key={i}
                className="h-20 animate-pulse rounded-lg border border-border bg-surface"
              />
            ))}
          </ul>
        )}

        {state === "error" && (
          <div className="rounded-lg border border-danger/40 bg-danger/10 px-4 py-6 text-center text-sm text-danger">
            Couldn&apos;t load flights right now. Try searching again.
          </div>
        )}

        {state === "success" && results.length === 0 && (
          <div className="rounded-lg border border-dashed border-border px-4 py-10 text-center text-sm text-muted">
            No flights found for that route and date. Try different dates.
          </div>
        )}

        {state === "success" && results.length > 0 && (
          <>
            <ResultsToolbar
              sortKey={sortKey}
              onSortChange={setSortKey}
              filters={filters}
              onFiltersChange={setFilters}
              resultCount={visibleResults.length}
            />

            {visibleResults.length === 0 ? (
              <div className="rounded-lg border border-dashed border-border px-4 py-10 text-center text-sm text-muted">
                No flights match these filters. Try loosening them.
              </div>
            ) : (
              <ul className="space-y-3">
                {visibleResults.map((flight) => (
                  <li key={flight.id}>
                    <FlightCard flight={flight} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  );
}
