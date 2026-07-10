// Placeholder AI itinerary suggestion generator.
//
// TRA-36 needs something that streams token-like chunks before the real
// AI itinerary endpoint (Phase 5 backend) exists. The generated text
// follows a fixed "Day N" / "- HH:MM Title" format so `parseSuggestion`
// below can turn it into itinerary items for the Accept action. Swapping
// this generator function's body for a real streamed fetch to the AI
// endpoint is the intended change — the chunk-by-chunk consumption
// pattern in the UI component doesn't need to change.

export class AiSuggestionError extends Error {}

const ACTIVITY_BANK = [
  "Wander the old town",
  "Local food market",
  "Museum visit",
  "Coastal walk",
  "Rooftop dinner",
  "Day trip to a nearby village",
  "Coffee at a well-reviewed café",
  "Sunset viewpoint",
  "Historic quarter walking tour",
  "Try the regional specialty",
];

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function buildSuggestionText(
  dayCount: number,
  destinationHint: string,
  tweak?: string,
): string {
  const lines: string[] = [];
  if (tweak) {
    lines.push(`(Adjusted for: "${tweak}")`, "");
  }
  let activityCursor = 0;
  for (let day = 1; day <= dayCount; day++) {
    lines.push(`Day ${day}`);
    const timesToday = ["09:30", "13:00", "19:00"];
    for (const time of timesToday) {
      const activity = ACTIVITY_BANK[activityCursor % ACTIVITY_BANK.length];
      activityCursor++;
      lines.push(`- ${time} ${activity} in ${destinationHint}`);
    }
    lines.push("");
  }
  return lines.join("\n").trim();
}

/**
 * Streams the suggestion text in small chunks to simulate token-by-token
 * generation. Throws AiSuggestionError if `simulate: "error"` is passed
 * (QA hook, same pattern as flight-service.ts).
 */
export async function* streamItinerarySuggestion(
  params: { dayCount: number; destinationHint: string; tweak?: string },
  options?: { simulate?: "error" },
): AsyncGenerator<string> {
  await delay(400);
  if (options?.simulate === "error") {
    throw new AiSuggestionError(
      "The AI suggestion service is temporarily unavailable.",
    );
  }

  const fullText = buildSuggestionText(
    params.dayCount,
    params.destinationHint,
    params.tweak,
  );
  const words = fullText.split(/(?<=\s)/); // keep trailing spaces attached

  for (const word of words) {
    await delay(25 + Math.random() * 35);
    yield word;
  }
}

export type ParsedSuggestionItem = {
  dayIndex: number; // 0-based
  time: string;
  title: string;
};

export function parseSuggestion(text: string): ParsedSuggestionItem[] {
  const items: ParsedSuggestionItem[] = [];
  let dayIndex = -1;

  for (const rawLine of text.split("\n")) {
    const line = rawLine.trim();
    const dayMatch = line.match(/^Day (\d+)$/);
    if (dayMatch) {
      dayIndex = Number(dayMatch[1]) - 1;
      continue;
    }
    const itemMatch = line.match(/^-\s*(\d{2}:\d{2})\s+(.+)$/);
    if (itemMatch && dayIndex >= 0) {
      items.push({ dayIndex, time: itemMatch[1], title: itemMatch[2] });
    }
  }
  return items;
}
