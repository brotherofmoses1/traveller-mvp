"use client";

import { useState } from "react";
import {
  AiSuggestionError,
  parseSuggestion,
  streamItinerarySuggestion,
} from "@/lib/ai/ai-service";
import { captureError } from "@/lib/monitoring/error-reporting";
import { addItineraryItem } from "@/lib/itinerary/itinerary-service";
import { enumerateDates } from "@/lib/trips/date-range";
import type { Trip } from "@/lib/trips/types";
import { trackEvent } from "@/lib/monitoring/analytics";

type PanelState = "idle" | "streaming" | "complete" | "error" | "accepted";

export function AiSuggestionsPanel({
  trip,
  onAccepted,
}: {
  trip: Trip;
  onAccepted: () => void;
}) {
  const [state, setState] = useState<PanelState>("idle");
  const [text, setText] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showTweak, setShowTweak] = useState(false);
  const [tweak, setTweak] = useState("");
  const [isAccepting, setIsAccepting] = useState(false);

  const days = enumerateDates(trip.startDate, trip.endDate);
  const destinationHint = trip.name || trip.origin;

  async function runGeneration(tweakPrompt?: string) {
    setState("streaming");
    setText("");
    setErrorMessage(null);
    try {
      const stream = streamItinerarySuggestion({
        dayCount: days.length,
        destinationHint,
        tweak: tweakPrompt,
      });
      for await (const chunk of stream) {
        setText((prev) => prev + chunk);
      }
      setState("complete");
    } catch (err) {
      captureError(err, { feature: "ai_suggestions", tripId: trip.id });
      setErrorMessage(
        err instanceof AiSuggestionError
          ? err.message
          : "Couldn't generate suggestions right now.",
      );
      setState("error");
    }
  }

  async function handleAccept() {
    setIsAccepting(true);
    const parsed = parseSuggestion(text);
    for (const item of parsed) {
      const date = days[item.dayIndex];
      if (!date) continue;
      await addItineraryItem(trip.id, {
        date,
        time: item.time,
        title: item.title,
        notes: null,
      });
    }
    setIsAccepting(false);
    setState("accepted");
    trackEvent("ai_suggestion_accepted", { itemCount: parsed.length });
    onAccepted();
  }

  function handleTweakSubmit() {
    setShowTweak(false);
    void runGeneration(tweak.trim() || undefined);
  }

  return (
    <div className="rounded-lg border border-border bg-surface p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold text-foreground">
          AI suggestions
        </h2>
        {state === "idle" && (
          <button
            type="button"
            onClick={() => runGeneration()}
            className="rounded-md bg-accent px-3.5 py-2 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-strong"
          >
            Generate plan
          </button>
        )}
      </div>

      {state === "idle" && (
        <p className="mt-2 text-sm text-muted">
          Get a draft day-by-day plan for {destinationHint}, then accept it
          straight into your itinerary.
        </p>
      )}

      {(state === "streaming" ||
        state === "complete" ||
        state === "accepted") && (
        <pre className="tabular mt-4 max-h-72 overflow-auto whitespace-pre-wrap rounded-md border border-border bg-background p-3 text-xs leading-relaxed text-foreground">
          {text}
          {state === "streaming" && (
            <span className="animate-pulse text-accent">▍</span>
          )}
        </pre>
      )}

      {state === "streaming" && text.length === 0 && (
        <div className="mt-4 space-y-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-3 animate-pulse rounded bg-background"
              style={{ width: `${70 - i * 15}%` }}
            />
          ))}
        </div>
      )}

      {state === "error" && (
        <div
          role="alert"
          className="mt-4 rounded-md bg-danger/10 px-3 py-2.5 text-sm text-danger"
        >
          {errorMessage}
        </div>
      )}

      {(state === "complete" || state === "error") && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {state === "complete" && (
            <button
              type="button"
              onClick={handleAccept}
              disabled={isAccepting}
              className="rounded-md bg-accent px-3.5 py-2 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isAccepting ? "Adding to itinerary…" : "Accept"}
            </button>
          )}
          <button
            type="button"
            onClick={() => runGeneration(tweak.trim() || undefined)}
            className="rounded-md border border-border px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-ink-600"
          >
            {state === "error" ? "Retry" : "Regenerate"}
          </button>
          {state === "complete" && (
            <button
              type="button"
              onClick={() => setShowTweak((v) => !v)}
              className="rounded-md border border-border px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-ink-600"
            >
              Tweak
            </button>
          )}
        </div>
      )}

      {showTweak && (
        <div className="mt-3 flex flex-wrap gap-2">
          <input
            value={tweak}
            onChange={(e) => setTweak(e.target.value)}
            placeholder="e.g. more outdoors, less museums"
            className="min-w-0 flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted focus:border-accent"
          />
          <button
            type="button"
            onClick={handleTweakSubmit}
            className="rounded-md border border-border px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-ink-600"
          >
            Apply
          </button>
        </div>
      )}

      {state === "accepted" && (
        <p className="mt-3 text-xs text-accent">
          Added to your itinerary below.
        </p>
      )}
    </div>
  );
}
