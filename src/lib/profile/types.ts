export const TRAVEL_PREFERENCES = [
  "Window seat",
  "Non-stop flights only",
  "Vegetarian meals",
  "Budget alerts",
] as const;

export type TravelPreference = (typeof TRAVEL_PREFERENCES)[number];

export const CURRENCIES = ["USD", "EUR", "TRY", "GBP", "JPY"] as const;
export type Currency = (typeof CURRENCIES)[number];

export type Profile = {
  homeAirport: string;
  baseCurrency: Currency;
  preferences: TravelPreference[];
};
