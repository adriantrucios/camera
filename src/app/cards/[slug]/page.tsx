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
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:py-14">
      <Link href="/cards" className="text-sm text-[var(--muted)] hover:text-[var(--ink)]">
        ← Cards
      </Link>

      <div className="mt-6">
        <PhotoCardView card={card} />
      </div>

      <div className="mt-12 flex flex-col gap-4 border-t border-[var(--line)] pt-6 sm:flex-row sm:justify-between">
        {previous ? (
          <Link href={`/cards/${previous.slug}`} className="text-sm text-[var(--muted)]">
            <span className="block text-xs">Previous</span>
            <span className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">
              {previous.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/cards/${next.slug}`}
            className="text-right text-sm text-[var(--muted)] sm:ml-auto"
          >
            <span className="block text-xs">Next</span>
            <span className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">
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
