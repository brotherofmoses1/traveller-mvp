import type { Profile } from "./types";

export function validateProfile(
  profile: Profile,
): Partial<Record<keyof Profile, string>> {
  const errors: Partial<Record<keyof Profile, string>> = {};

  const airport = profile.homeAirport.trim();
  if (!airport) {
    errors.homeAirport = "Enter a home airport.";
  } else if (!/^[A-Za-z]{3}$/.test(airport)) {
    errors.homeAirport = "Use a 3-letter IATA code, e.g. IST.";
  }

  return errors;
}
