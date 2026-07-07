export type Trip = {
  id: string;
  name: string;
  origin: string;
  startDate: string; // ISO date, yyyy-mm-dd
  endDate: string; // ISO date, yyyy-mm-dd
  travelers: number;
  createdAt: string; // ISO datetime
};

export type TripInput = {
  name: string;
  origin: string;
  startDate: string;
  endDate: string;
  travelers: number;
};
