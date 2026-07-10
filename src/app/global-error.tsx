"use client";

import { useEffect } from "react";
import { captureError } from "@/lib/monitoring/error-reporting";
import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    captureError(error, { digest: error.digest ?? null, boundary: "root" });
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-background text-foreground">
        <div className="mx-auto max-w-md py-24 text-center">
          <h1 className="font-display text-xl font-semibold text-foreground">
            Something broke
          </h1>
          <p className="mt-2 text-sm text-muted">
            It&apos;s been logged. Reloading usually fixes it.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 rounded-md bg-accent px-4 py-2 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-strong"
          >
            Reload
          </button>
        </div>
      </body>
    </html>
  );
}
