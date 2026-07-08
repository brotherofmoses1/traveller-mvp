// Placeholder profile storage.
//
// Same pattern as the other mock services in this codebase: TRA-19 needs
// get/update to call *something* before the real `profiles` table exists.
// These defaults become the defaults used in flight search and AI prompts
// once that wiring lands.

import type { Profile } from "./types";

let profile: Profile = {
  homeAirport: "",
  baseCurrency: "USD",
  preferences: [],
};

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getProfile(): Promise<Profile> {
  await delay(300);
  return { ...profile, preferences: [...profile.preferences] };
}

export async function updateProfile(next: Profile): Promise<Profile> {
  await delay(500);
  profile = { ...next, preferences: [...next.preferences] };
  return profile;
}
