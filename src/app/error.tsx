"use client";

import { useEffect } from "react";
import Link from "next/link";
import { captureError } from "@/lib/monitoring/error-reporting";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    captureError(error, { digest: error.digest ?? null });
  }, [error]);

  return (
    <div className="mx-auto max-w-md py-24 text-center">
      <span className="tabular inline-flex items-center rounded-sm border border-border bg-surface px-2 py-1 text-xs text-danger">
        Something went wrong
      </span>
      <h1 className="mt-4 font-display text-xl font-semibold text-foreground">
        This page hit a snag
      </h1>
      <p className="mt-2 text-sm text-muted">
        It&apos;s been logged. Try again, or head back to your trips.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-strong"
        >
          Try again
        </button>
        <Link
          href="/trips"
          className="rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-ink-600"
        >
          My trips
        </Link>
      </div>
    </div>
  );
}
