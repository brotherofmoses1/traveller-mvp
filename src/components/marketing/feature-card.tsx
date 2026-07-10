export function FeatureCard({
  code,
  title,
  description,
}: {
  code: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-surface p-5">
      <span className="tabular inline-flex items-center rounded-sm border border-border bg-background px-2 py-1 text-xs text-accent">
        {code}
      </span>
      <h3 className="mt-3 font-display text-base font-semibold text-foreground">
        {title}
      </h3>
      <p className="mt-1.5 text-sm text-muted">{description}</p>
    </div>
  );
}
