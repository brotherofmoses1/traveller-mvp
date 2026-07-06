import Link from "next/link";
import { Container } from "@/components/layout/container";

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { href: "/trips", label: "Trips" },
      { href: "/flights", label: "Flight search" },
      { href: "/profile", label: "Profile" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-background">
      <div className="route-divider" aria-hidden />
      <Container className="py-10">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <span className="tabular inline-flex items-center rounded-sm border border-border bg-surface px-1.5 py-0.5 text-[11px] text-accent">
              TRVLR
            </span>
            <p className="mt-3 max-w-[22ch] text-sm text-muted">
              Plan the route, watch the budget.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-sm font-medium text-foreground">
                {col.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="tabular mt-10 text-xs text-muted">
          © {year} Traveller — built one leg at a time.
        </p>
      </Container>
    </footer>
  );
}
