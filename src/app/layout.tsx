import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

// Note: these were originally wired to next/font/google (Space Grotesk /
// Inter / JetBrains Mono) for the "departure board" identity. Swap the
// `--font-*` values below back to next/font/google exports once this repo
// builds somewhere with access to fonts.googleapis.com (Vercel/CI do by
// default) — the surrounding CSS variable names already match, so it's a
// drop-in swap in globals.css's @theme block too.

export const metadata: Metadata = {
  title: "Traveller — AI Trip & Budget Planner",
  description:
    "Plan trips, track budgets, and get AI-optimized itineraries in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
