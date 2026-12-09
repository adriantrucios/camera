import type { Metadata } from "next";
import Link from "next/link";
import { ExampleMedia } from "@/components/ExampleMedia";
import { getCards } from "@/content/cards";

export const metadata: Metadata = {
  title: "Cards",
};

export default function CardsPage() {
  const cards = getCards();

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
      <h1 className="font-display text-5xl font-semibold uppercase tracking-tight text-[var(--ink)] sm:text-6xl">
        Cards
      </h1>
      <p className="mt-3 max-w-2xl text-lg leading-7 text-[var(--muted)]">
        Four laminated-style references from the R50 PDF — numbers first, then how to set them on the camera.
      </p>

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.slug}
            href={`/cards/${card.slug}`}
            className="panel group overflow-hidden transition-colors hover:border-[var(--steel)]"
          >
            <ExampleMedia example={card.example} />
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs text-[var(--muted)]">0{card.order} / 04</p>
                  <h2 className="font-display mt-1 text-4xl font-semibold uppercase text-[var(--ink)] group-hover:text-[var(--accent)]">
                    {card.title}
                  </h2>
                  <p className="mt-2 text-sm text-[var(--muted)]">{card.summary}</p>
                </div>
                <span className="setting-chip">{card.short}</span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2">
                {card.setThis.map((item) => (
                  <div
                    key={item.label}
                    className="border border-[var(--line)] bg-[var(--paper)] px-3 py-2"
                  >
                    <p className="text-xs text-[var(--muted)]">{item.label}</p>
                    <p className="mt-1 font-mono text-sm font-medium text-[var(--ink)]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
