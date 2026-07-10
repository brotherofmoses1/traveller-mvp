import Link from "next/link";
import { Container } from "@/components/layout/container";
import { FeatureCard } from "@/components/marketing/feature-card";

export default function Home() {
  return (
    <>
      <Container className="flex flex-1 flex-col items-start justify-center py-20 sm:py-28">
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

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/sign-up"
            className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-strong"
          >
            Get started
          </Link>
          <Link
            href="/sign-in"
            className="rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-ink-600"
          >
            Sign in
          </Link>
        </div>
      </Container>

      <Container className="pb-20 sm:pb-28">
        <div className="route-divider mb-10" aria-hidden />
        <span className="tabular text-xs text-muted">HOW IT WORKS</span>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <FeatureCard
            code="01"
            title="Search flights"
            description="Compare nonstop and connecting flights, sorted and filtered your way."
          />
          <FeatureCard
            code="02"
            title="Build the itinerary"
            description="Drop activities into each day, reorder freely, or let AI draft a first pass."
          />
          <FeatureCard
            code="03"
            title="Track the budget"
            description="Per-category spend vs. allocation, with a warning before you go over."
          />
        </div>
      </Container>
    </>
  );
}
