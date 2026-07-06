import { Container } from "@/components/layout/container";

export default function Home() {
  return (
    <Container className="flex flex-1 flex-col items-start justify-center py-24">
      <span className="tabular rounded-sm border border-border bg-surface px-2 py-1 text-xs text-accent">
        MVP · in progress
      </span>
      <h1 className="mt-6 max-w-2xl font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        Plan the route. Watch the budget.
      </h1>
      <p className="mt-4 max-w-xl text-base text-muted">
        Trip planning, flight search, and an AI itinerary that stays inside
        the number you set — landing here as each piece ships.
      </p>
    </Container>
  );
}
