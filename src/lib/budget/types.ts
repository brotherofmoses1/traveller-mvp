export type BudgetCategory =
  | "Flights"
  | "Lodging"
  | "Food"
  | "Activities"
  | "Transport"
  | "Other";

export type BudgetItem = {
  id: string;
  tripId: string;
  category: BudgetCategory;
  allocated: number;
  spent: number;
};
