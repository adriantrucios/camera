import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PhotoCardView } from "@/components/PhotoCardView";
import { getAdjacentCards, getCard, getCards } from "@/content/cards";

type CardPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getCards().map((card) => ({ slug: card.slug }));
}

export async function generateMetadata({
  params,
}: CardPageProps): Promise<Metadata> {
  const { slug } = await params;
  const card = getCard(slug);
  if (!card) return { title: "Card" };
  return {
    title: card.title,
    description: card.summary,
  };
}

export default async function CardPage({ params }: CardPageProps) {
  const { slug } = await params;
  const card = getCard(slug);
  if (!card) notFound();

  const { previous, next } = getAdjacentCards(slug);

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-14 sm:py-20">
      <Link
        href="/cards"
        className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
      >
        ← All cards
      </Link>

      <div className="mt-8">
        <PhotoCardView card={card} />
      </div>

      <div className="mt-16 flex flex-col gap-4 border-t border-[var(--line)] pt-8 sm:flex-row sm:justify-between">
        {previous ? (
          <Link
            href={`/cards/${previous.slug}`}
            className="group text-sm text-[var(--muted)]"
          >
            <span className="block text-xs uppercase tracking-[0.14em]">Previous</span>
            <span className="font-display text-lg text-[var(--ink)] group-hover:text-[var(--accent)]">
              {previous.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/cards/${next.slug}`}
            className="group text-right text-sm text-[var(--muted)] sm:ml-auto"
          >
            <span className="block text-xs uppercase tracking-[0.14em]">Next</span>
            <span className="font-display text-lg text-[var(--ink)] group-hover:text-[var(--accent)]">
              {next.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
      </div>
    </main>
  );
}
