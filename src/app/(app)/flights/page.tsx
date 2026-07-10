"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SearchForm } from "@/components/search/search-form";
import { ResultsToolbar } from "@/components/search/results-toolbar";
import { FlightCard } from "@/components/search/flight-card";
import { FlightCardSkeleton } from "@/components/search/flight-card-skeleton";
import { searchFlights } from "@/lib/flights/flight-service";
import { FlightSearchError } from "@/lib/flights/errors";
import { captureError } from "@/lib/monitoring/error-reporting";
import { applyFilters, applySort, DEFAULT_FILTERS } from "@/lib/flights/filters";
import type {
  Flight,
  FlightFilters,
  FlightSearchParams,
  SortKey,
} from "@/lib/flights/types";

type SearchState = "idle" | "loading" | "success" | "rate_limited" | "error";

function SearchPageContent() {
  const urlParams = useSearchParams();
  // Dev/QA hook: ?simulate=rate-limit or ?simulate=error exercises the
  // failure states below without needing a live outage. See
  // flight-service.ts's `options.simulate`.
  const simulate = urlParams.get("simulate");
  const simulateOption =
    simulate === "rate-limit"
      ? "rate_limit"
      : simulate === "error"
        ? "server_error"
        : undefined;

  const [state, setState] = useState<SearchState>("idle");
  const [results, setResults] = useState<Flight[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastParams, setLastParams] = useState<FlightSearchParams | null>(
    null,
  );
  const [sortKey, setSortKey] = useState<SortKey>("price");
  const [filters, setFilters] = useState<FlightFilters>(DEFAULT_FILTERS);

  async function runSearch(params: FlightSearchParams) {
    setLastParams(params);
    setState("loading");
    try {
      const flights = await searchFlights(params, {
        simulate: simulateOption,
      });
      setResults(flights);
      setState("success");
    } catch (err) {
      if (err instanceof FlightSearchError && err.kind === "rate_limit") {
        setState("rate_limited");
      } else {
        captureError(err, {
          feature: "flight_search",
          origin: params.origin,
          destination: params.destination,
        });
        setErrorMessage(
          err instanceof FlightSearchError
            ? err.message
            : "Couldn't reach the flight search service.",
        );
        setState("error");
      }
    }
  }

  function handleRetry() {
    if (lastParams) void runSearch(lastParams);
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
        <SearchForm onSearch={runSearch} isSearching={state === "loading"} />
      </div>

      <div className="mt-6 space-y-3">
        {state === "loading" && (
          <ul className="space-y-3" aria-busy="true" aria-label="Searching flights">
            {[0, 1, 2].map((i) => (
              <li key={i}>
                <FlightCardSkeleton />
              </li>
            ))}
          </ul>
        )}

        {state === "rate_limited" && (
          <div
            role="alert"
            className="rounded-lg border border-warning/40 bg-warning/10 px-4 py-6 text-center"
          >
            <p className="text-sm font-medium text-warning">
              You&apos;re searching a little too fast.
            </p>
            <p className="mt-1 text-sm text-muted">
              Wait a few seconds and try again.
            </p>
            <button
              type="button"
              onClick={handleRetry}
              className="mt-4 rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-ink-600"
            >
              Try again
            </button>
          </div>
        )}

        {state === "error" && (
          <div
            role="alert"
            className="rounded-lg border border-danger/40 bg-danger/10 px-4 py-6 text-center"
          >
            <p className="text-sm font-medium text-danger">
              {errorMessage ?? "Something went wrong."}
            </p>
            <button
              type="button"
              onClick={handleRetry}
              className="mt-4 rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-ink-600"
            >
              Retry
            </button>
          </div>
        )}

        {state === "success" && results.length === 0 && (
          <div className="rounded-lg border border-dashed border-border px-4 py-10 text-center">
            <p className="text-sm text-foreground">
              No flights found for that route and date.
            </p>
            <p className="mt-1 text-sm text-muted">
              Try different dates or a nearby airport.
            </p>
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

export default function SearchPage() {
  return (
    <Suspense fallback={null}>
      <SearchPageContent />
    </Suspense>
  );
}
