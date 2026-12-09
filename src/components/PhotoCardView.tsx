import Link from "next/link";
import { ExampleMedia } from "@/components/ExampleMedia";
import { ScaleBar } from "@/components/ScaleBar";
import type { PhotoCard } from "@/content/cards";
import { fieldRecipes } from "@/content/field";

type PhotoCardViewProps = {
  card: PhotoCard;
};

export function PhotoCardView({ card }: PhotoCardViewProps) {
  const scenes = fieldRecipes.filter((recipe) =>
    card.relatedScenes.includes(recipe.id),
  );

  return (
    <article className="space-y-8">
      <header>
        <p className="font-mono text-xs text-[var(--muted)]">
          R50 card {card.order}/4 · {card.short}
        </p>
        <h1 className="font-display mt-2 text-5xl font-semibold uppercase tracking-tight text-[var(--ink)] sm:text-6xl">
          {card.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--muted)]">{card.summary}</p>
      </header>

      <ExampleMedia example={card.example} preload className="w-full" />

      <section className="panel p-5">
        <h2 className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">
          Set this
        </h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {card.setThis.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-3 border border-[var(--line)] bg-[var(--paper)] px-3 py-3"
            >
              <span className="text-sm text-[var(--muted)]">{item.label}</span>
              <span className="setting-chip">{item.value}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel space-y-6 p-5">
        <ScaleBar scale={card.scale} />
        {card.extraScale ? <ScaleBar scale={card.extraScale} /> : null}
        {card.scaleNote ? (
          <p className="text-sm leading-6 text-[var(--muted)]">{card.scaleNote}</p>
        ) : null}
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">
          When
        </h2>
        <div className="mt-3 divide-y divide-[var(--line)] border border-[var(--line)] bg-[var(--panel)]">
          {card.useCases.map((useCase) => (
            <div
              key={useCase.title}
              className="grid gap-2 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start"
            >
              <div>
                <p className="font-medium text-[var(--ink)]">{useCase.title}</p>
                <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{useCase.note}</p>
              </div>
              <span className="setting-chip w-fit">{useCase.range}</span>
            </div>
          ))}
        </div>
      </section>

      {card.callout ? (
        <section className="border-l-4 border-[var(--accent)] bg-[var(--accent-dim)]/50 px-4 py-4">
          <h2 className="font-medium text-[var(--ink)]">{card.callout.title}</h2>
          <div className="mt-2 space-y-2 text-sm leading-6 text-[var(--ink)]/90">
            {card.callout.body.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </section>
      ) : null}

      {scenes.length > 0 ? (
        <section>
          <h2 className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">
            Dial these scenes
          </h2>
          <div className="mt-3 overflow-x-auto border border-[var(--line)]">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-[var(--inverse)] text-[var(--on-inverse)]">
                <tr>
                  <th className="px-3 py-2 font-medium">Scene</th>
                  <th className="px-3 py-2 font-medium">Mode</th>
                  <th className="px-3 py-2 font-medium">f</th>
                  <th className="px-3 py-2 font-medium">Shutter</th>
                  <th className="px-3 py-2 font-medium">ISO</th>
                </tr>
              </thead>
              <tbody className="bg-[var(--panel)]">
                {scenes.map((scene) => (
                  <tr key={scene.id} className="border-t border-[var(--line)]">
                    <td className="px-3 py-2 text-[var(--ink)]">{scene.scene}</td>
                    <td className="px-3 py-2 font-mono">{scene.mode}</td>
                    <td className="px-3 py-2 font-mono">{scene.aperture}</td>
                    <td className="px-3 py-2 font-mono">{scene.shutter}</td>
                    <td className="px-3 py-2 font-mono">{scene.iso}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Full sheet with R50 steps:{" "}
            <Link href="/" className="text-[var(--steel)] underline-offset-2 hover:underline">
              Field sheet
            </Link>
          </p>
        </section>
      ) : null}

      <section className="bg-[var(--inverse)] px-5 py-5 text-[var(--on-inverse)]">
        <h2 className="font-display text-xl font-semibold uppercase tracking-wide">
          On the R50
        </h2>
        <ul className="mt-3 space-y-2">
          {card.r50.map((tip) => (
            <li key={tip} className="flex gap-3 text-sm leading-6 text-[var(--on-inverse)]/90">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
