"use client";

import { useState, type FormEvent } from "react";
import { AirportAutocomplete } from "@/components/ui/airport-autocomplete";
import { FormField } from "@/components/auth/form-field";
import type { FlightSearchParams } from "@/lib/flights/types";

export function SearchForm({
  onSearch,
  isSearching,
}: {
  onSearch: (params: FlightSearchParams) => void;
  isSearching: boolean;
}) {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [departDate, setDepartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [isRoundTrip, setIsRoundTrip] = useState(true);
  const [passengers, setPassengers] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!origin.trim()) nextErrors.origin = "Where from?";
    if (!destination.trim()) nextErrors.destination = "Where to?";
    if (!departDate) nextErrors.departDate = "Pick a date.";
    if (isRoundTrip && !returnDate) nextErrors.returnDate = "Pick a return date.";
    if (isRoundTrip && returnDate && departDate && returnDate < departDate) {
      nextErrors.returnDate = "Return can't be before departure.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSearch({
      origin,
      destination,
      departDate,
      returnDate: isRoundTrip ? returnDate : undefined,
      passengers,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-border bg-surface p-5"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <AirportAutocomplete
          id="search-origin"
          label="From"
          value={origin}
          onChange={setOrigin}
          error={errors.origin}
          disabled={isSearching}
        />
        <AirportAutocomplete
          id="search-destination"
          label="To"
          value={destination}
          onChange={setDestination}
          error={errors.destination}
          disabled={isSearching}
        />
      </div>

      <label className="mt-4 flex w-fit items-center gap-2 text-sm text-foreground">
        <input
          type="checkbox"
          checked={isRoundTrip}
          onChange={(e) => setIsRoundTrip(e.target.checked)}
          disabled={isSearching}
          className="h-4 w-4 rounded border-border accent-[var(--color-accent)]"
        />
        Round trip
      </label>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <FormField
          id="departDate"
          label="Depart"
          type="date"
          value={departDate}
          onChange={(e) => setDepartDate(e.target.value)}
          error={errors.departDate}
          disabled={isSearching}
        />
        <FormField
          id="returnDate"
          label="Return"
          type="date"
          value={returnDate}
          onChange={(e) => setReturnDate(e.target.value)}
          error={errors.returnDate}
          disabled={isSearching || !isRoundTrip}
        />
        <FormField
          id="passengers"
          label="Passengers"
          type="number"
          min={1}
          value={passengers}
          onChange={(e) => setPassengers(Number(e.target.value))}
          disabled={isSearching}
        />
      </div>

      <button
        type="submit"
        disabled={isSearching}
        className="mt-5 w-full rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isSearching ? "Searching…" : "Search flights"}
      </button>
    </form>
  );
}
