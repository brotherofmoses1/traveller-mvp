// Placeholder analytics.
//
// Every product event in the app should go through trackEvent() rather
// than calling a vendor SDK directly, so wiring up the real provider
// (PostHog, GA, Segment, whatever gets picked) is a one-file change here
// instead of a grep-and-replace across the codebase.
//
// For now this just logs to the console in development. In production it
// no-ops rather than throwing, since analytics should never break the app.

type EventProperties = Record<string, string | number | boolean | null>;

export function trackEvent(name: string, properties?: EventProperties): void {
  if (process.env.NODE_ENV !== "production") {
    console.info("[analytics]", name, properties ?? {});
  }
  // TODO(TRA-39 follow-up): forward to the real provider once picked, e.g.
  //   posthog.capture(name, properties);
}
