// Placeholder error reporting.
//
// Route/global error boundaries (src/app/error.tsx, global-error.tsx) and
// any manual catch blocks that need to report an unexpected failure call
// captureError() rather than a vendor SDK directly. Swapping in Sentry is
// then a one-file change: install @sentry/nextjs, call Sentry.init in the
// usual entrypoints, and replace the console.error below with
// Sentry.captureException(error, { extra: context }).

type ErrorContext = Record<string, string | number | boolean | null>;

export function captureError(error: unknown, context?: ErrorContext): void {
  console.error("[error-reporting]", error, context ?? {});
  // TODO(TRA-39 follow-up): Sentry.captureException(error, { extra: context });
}
