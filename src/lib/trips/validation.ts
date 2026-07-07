import type { TripInput } from "./types";

export function validateTripInput(input: TripInput): Partial<Record<keyof TripInput, string>> {
  const errors: Partial<Record<keyof TripInput, string>> = {};

  if (!input.name.trim()) errors.name = "Give the trip a name.";
  if (!input.origin.trim()) errors.origin = "Where are you leaving from?";

  if (!input.startDate) errors.startDate = "Pick a start date.";
  if (!input.endDate) errors.endDate = "Pick an end date.";
  if (
    input.startDate &&
    input.endDate &&
    input.endDate < input.startDate
  ) {
    errors.endDate = "End date can't be before the start date.";
  }

  if (!input.travelers || input.travelers < 1) {
    errors.travelers = "At least 1 traveler.";
  }

  return errors;
}
