export type Flight = {
  id: string;
  carrier: string;
  originCode: string;
  destinationCode: string;
  departAt: string; // ISO datetime
  arriveAt: string; // ISO datetime
  durationMinutes: number;
  stops: number;
  price: number;
  currency: string;
};

export type FlightSearchParams = {
  origin: string;
  destination: string;
  departDate: string; // yyyy-mm-dd
  returnDate?: string;
  passengers: number;
};

export type SortKey = "price" | "duration" | "departure";

export type FlightFilters = {
  maxPrice: number | null;
  stops: "any" | "nonstop" | "1stop";
  departTimeWindow: "any" | "morning" | "afternoon" | "evening";
};
