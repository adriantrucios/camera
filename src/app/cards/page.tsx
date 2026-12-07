import type { Metadata } from "next";
import Link from "next/link";
import { getCards } from "@/content/cards";

export const metadata: Metadata = {
  title: "R50 Cards",
};

export default function CardsPage() {
  const cards = getCards();

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-14 sm:py-20">
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-[var(--muted)]">
        Quick reference
      </p>
      <h1 className="font-display text-4xl tracking-tight text-[var(--ink)] sm:text-5xl">
        Canon R50 cards
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--muted)]">
        Pocket settings for aperture, shutter, ISO, and exposure — with the exact R50 controls
        so you can set up without digging menus.
      </p>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.slug}
            href={`/cards/${card.slug}`}
            className="group border border-[var(--line)] bg-[var(--paper)]/70 px-5 py-6 transition-colors hover:border-[var(--accent)] hover:bg-[var(--paper)]"
          >
            <p className="font-mono text-xs text-[var(--muted)]">
              {String(card.order).padStart(2, "0")} / 04
            </p>
            <h2 className="font-display mt-3 text-2xl text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
              {card.title}
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">{card.subtitle}</p>
            <p className="mt-4 text-sm leading-6 text-[var(--ink)]/80">{card.summary}</p>
            <p className="mt-5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
              Open card →
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
