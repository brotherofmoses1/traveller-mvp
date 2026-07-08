export type ItineraryItem = {
  id: string;
  tripId: string;
  date: string; // yyyy-mm-dd, must fall within the trip's date range
  time: string | null; // HH:MM, optional
  title: string;
  notes: string | null;
  order: number; // order within its day
};

export type ItineraryItemInput = {
  date: string;
  time: string | null;
  title: string;
  notes: string | null;
};
