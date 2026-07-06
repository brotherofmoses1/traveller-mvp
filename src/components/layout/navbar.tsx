"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/layout/container";
import { useAuth } from "@/lib/auth/use-auth";

const NAV_LINKS = [
  { href: "/trips", label: "Trips" },
  { href: "/flights", label: "Flights" },
  { href: "/profile", label: "Profile" },
];

export function Navbar() {
  const { user, isLoading } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-foreground"
        >
          <span
            aria-hidden
            className="tabular inline-flex h-6 items-center rounded-sm border border-border bg-surface px-1.5 text-[11px] text-accent"
          >
            TRVLR
          </span>
          <span className="sr-only sm:not-sr-only sm:text-sm sm:text-muted sm:font-normal">
            trip &amp; budget planner
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {isLoading ? (
            <div className="h-9 w-24 animate-pulse rounded-md bg-surface" />
          ) : user ? (
            <UserMenu name={user.name} avatarUrl={user.avatarUrl} />
          ) : (
            <>
              <Link
                href="/sign-in"
                className="hidden sm:inline-block text-sm text-muted transition-colors hover:text-foreground"
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="rounded-md bg-accent px-3.5 py-2 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-strong"
              >
                Get started
              </Link>
            </>
          )}

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground"
          >
            <span aria-hidden className="tabular text-sm">
              {menuOpen ? "×" : "≡"}
            </span>
          </button>
        </div>
      </Container>

      {menuOpen && (
        <nav className="md:hidden border-t border-border bg-surface">
          <Container className="flex flex-col py-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-2.5 text-sm text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            {!user && (
              <Link
                href="/sign-in"
                onClick={() => setMenuOpen(false)}
                className="py-2.5 text-sm text-muted transition-colors hover:text-foreground"
              >
                Sign in
              </Link>
            )}
          </Container>
        </nav>
      )}

      <div className="route-divider" aria-hidden />
    </header>
  );
}

function UserMenu({ name, avatarUrl }: { name: string; avatarUrl?: string }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <button
      type="button"
      className="flex items-center gap-2 rounded-full border border-border bg-surface py-1 pl-1 pr-3 text-sm text-foreground transition-colors hover:border-ink-600"
    >
      {avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatarUrl}
          alt=""
          className="h-7 w-7 rounded-full object-cover"
        />
      ) : (
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-semibold text-ink-950">
          {initials}
        </span>
      )}
      <span className="hidden sm:inline">{name}</span>
    </button>
  );
}
