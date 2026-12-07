import { ScaleBar } from "@/components/ScaleBar";
import type { PhotoCard } from "@/content/cards";

type PhotoCardViewProps = {
  card: PhotoCard;
};

export function PhotoCardView({ card }: PhotoCardViewProps) {
  return (
    <article className="space-y-10">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
          Card {String(card.order).padStart(1, "0")}/4 · Canon EOS R50
        </p>
        <h1 className="font-display mt-3 text-4xl tracking-tight text-[var(--ink)] sm:text-5xl">
          {card.title}
        </h1>
        <p className="mt-2 text-lg text-[var(--muted)]">{card.subtitle}</p>
        <p className="mt-4 text-base leading-7 text-[var(--ink)]/90">{card.summary}</p>
      </header>

      <section className="space-y-6 border border-[var(--line)] bg-[var(--paper)]/70 px-5 py-6">
        <ScaleBar scale={card.scale} />
        {card.extraScale ? <ScaleBar scale={card.extraScale} /> : null}
        {card.scaleNote ? (
          <p className="text-sm leading-6 text-[var(--muted)]">{card.scaleNote}</p>
        ) : null}
      </section>

      <section>
        <h2 className="font-display text-2xl text-[var(--ink)]">When to use it</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {card.useCases.map((useCase) => (
            <div
              key={useCase.title}
              className="border border-[var(--line)] bg-[var(--paper)]/60 px-4 py-4"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-lg text-[var(--ink)]">{useCase.title}</h3>
                <span className="shrink-0 font-mono text-xs text-[var(--accent)]">
                  {useCase.range}
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{useCase.note}</p>
            </div>
          ))}
        </div>
      </section>

      {card.callout ? (
        <section className="border-l-2 border-[var(--accent)] bg-[var(--paper-deep)]/70 px-5 py-4">
          <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
            {card.callout.title}
          </h2>
          <div className="mt-3 space-y-2 text-sm leading-6 text-[var(--ink)]/90">
            {card.callout.body.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </section>
      ) : null}

      {card.recipes ? (
        <section>
          <h2 className="font-display text-2xl text-[var(--ink)]">Quick recipes</h2>
          <ul className="mt-4 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {card.recipes.map((recipe) => (
              <li
                key={recipe.title}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="font-medium text-[var(--ink)]">{recipe.title}</span>
                <span className="font-mono text-sm text-[var(--muted)]">{recipe.settings}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {card.checklist ? (
        <section>
          <h2 className="font-display text-2xl text-[var(--ink)]">Long exposure checklist</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {card.checklist.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 border border-[var(--line)] bg-[var(--paper)]/60 px-4 py-3 text-sm text-[var(--ink)]"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="bg-[var(--ink)] px-5 py-6 text-[var(--paper)]">
        <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--paper)]/55">
          On your R50
        </h2>
        <ul className="mt-4 space-y-3">
          {card.r50.map((tip) => (
            <li key={tip} className="flex gap-3 text-sm leading-6 text-[var(--paper)]/90">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
