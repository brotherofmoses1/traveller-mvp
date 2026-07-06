import { type ReactNode } from "react";

export function AuthCard({
  eyebrow,
  title,
  subtitle,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-sm">
      <span className="tabular inline-flex items-center rounded-sm border border-border bg-surface px-2 py-1 text-xs text-accent">
        {eyebrow}
      </span>
      <h1 className="mt-4 font-display text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h1>
      {subtitle && <p className="mt-2 text-sm text-muted">{subtitle}</p>}

      <div className="mt-8 rounded-lg border border-border bg-surface p-6">
        {children}
      </div>

      {footer && <p className="mt-6 text-center text-sm text-muted">{footer}</p>}
    </div>
  );
}
