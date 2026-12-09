import Link from "next/link";
import { ExampleMedia } from "@/components/ExampleMedia";
import { FavoriteScenePicker } from "@/components/FavoriteScenePicker";
import { getCards } from "@/content/cards";
import { fieldMeta, fieldRecipes, longExposureChecklist, r50Controls, troubleTable } from "@/content/field";
import { eventCheats, seasonPacks, wrongRightPairs } from "@/content/packs";

export default function Home() {
  const cards = getCards();

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
      <div className="max-w-4xl">
        <p className="font-mono text-xs text-[var(--muted)]">
          {fieldMeta.camera} · {fieldMeta.kit}
        </p>
        <p className="mt-1 text-sm text-[var(--muted)]">{fieldMeta.location}</p>
        <h1 className="font-display mt-2 text-5xl font-semibold uppercase leading-none tracking-tight text-[var(--ink)] sm:text-7xl">
          Field sheet
        </h1>
        <p className="mt-4 text-lg leading-7 text-[var(--muted)]">{fieldMeta.rule}</p>
        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
          Drop your own R50 frames into <code className="font-mono text-[var(--ink)]">public/examples/photos/</code>,
          register in <code className="font-mono text-[var(--ink)]">src/content/examples.ts</code>, and placeholders auto-switch.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <Link href="/edit" className="setting-chip">Edit desk</Link>
          <Link href="/print" className="setting-chip">Print-friendly sheet</Link>
          <Link href="/cards" className="setting-chip">All cards</Link>
          <Link href="/course" className="setting-chip">Course</Link>
        </div>
      </div>

      <section className="mt-8">
        <FavoriteScenePicker />
      </section>

      <section className="mt-8 grid gap-3 sm:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.slug}
            href={`/cards/${card.slug}`}
            className="panel px-4 py-4 transition-colors hover:border-[var(--steel)]"
          >
            <p className="font-mono text-xs text-[var(--muted)]">0{card.order}</p>
            <p className="font-display mt-1 text-2xl font-semibold uppercase text-[var(--ink)]">
              {card.title}
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">{card.summary}</p>
          </Link>
        ))}
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-3xl font-semibold uppercase text-[var(--ink)]">Season packs</h2>
          <p className="text-sm text-[var(--muted)]">York-specific defaults to start fast</p>
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {seasonPacks.map((pack) => (
            <article key={pack.id} className="panel overflow-hidden">
              <ExampleMedia example={pack.example} />
              <div className="space-y-3 p-4">
                <h3 className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">{pack.title}</h3>
                <p className="text-sm text-[var(--muted)]">{pack.summary}</p>
                <ul className="space-y-2 text-sm text-[var(--ink)]/90">
                  {pack.tips.map((tip) => (
                    <li key={tip}>- {tip}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-3xl font-semibold uppercase text-[var(--ink)]">Event cheats</h2>
          <p className="text-sm text-[var(--muted)]">Birthday, playground, dog park, family groups</p>
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {eventCheats.map((event) => (
            <article key={event.id} className="panel overflow-hidden">
              <ExampleMedia example={event.example} />
              <div className="space-y-3 p-4">
                <h3 className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">{event.title}</h3>
                <p className="text-sm text-[var(--muted)]">{event.summary}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="setting-chip">{event.settings.mode}</span>
                  <span className="setting-chip">{event.settings.aperture}</span>
                  <span className="setting-chip">{event.settings.shutter}</span>
                  <span className="setting-chip">ISO {event.settings.iso}</span>
                </div>
                <p className="text-xs text-[var(--steel)]">{event.settings.focus}</p>
                <ul className="space-y-1 text-sm text-[var(--ink)]/90">
                  {event.quickSteps.map((step) => (
                    <li key={step}>- {step}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-3xl font-semibold uppercase text-[var(--ink)]">Wrong vs Right</h2>
          <p className="text-sm text-[var(--muted)]">Fast diagnosis patterns</p>
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {wrongRightPairs.map((pair) => (
            <article key={pair.id} className="panel overflow-hidden">
              <ExampleMedia example={pair.example} />
              <div className="space-y-2 p-4 text-sm">
                <h3 className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">{pair.title}</h3>
                <p><strong>Wrong:</strong> {pair.wrong}</p>
                <p><strong>Right:</strong> {pair.right}</p>
                <p className="text-[var(--steel)]"><strong>Fix:</strong> {pair.fix}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-3xl font-semibold uppercase text-[var(--ink)]">Examples by scene</h2>
          <p className="text-sm text-[var(--muted)]">See the look, then dial the recipe</p>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {fieldRecipes.map((recipe, index) => (
            <article key={recipe.id} className="panel overflow-hidden">
              <ExampleMedia example={recipe.example} preload={index < 3} />
              <div className="space-y-3 p-4">
                <h3 className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">{recipe.scene}</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="setting-chip">{recipe.mode}</span>
                  <span className="setting-chip">{recipe.aperture}</span>
                  <span className="setting-chip">{recipe.shutter}</span>
                  <span className="setting-chip">ISO {recipe.iso}</span>
                </div>
                <p className="text-sm leading-6 text-[var(--muted)]">{recipe.notes}</p>
                <p className="text-xs leading-5 text-[var(--steel)]">{recipe.r50}</p>
                <Link
                  href={`/edit?scene=${recipe.id}`}
                  className="inline-block text-xs text-[var(--steel)] underline-offset-2 hover:underline"
                >
                  Edit this scene
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-3xl font-semibold uppercase text-[var(--ink)]">Dial by scene</h2>
          <p className="text-sm text-[var(--muted)]">Mode · f · shutter · ISO — then confirm ±0</p>
        </div>

        <div className="mt-4 overflow-x-auto border border-[var(--line)]">
          <table className="min-w-[64rem] w-full text-left text-sm">
            <thead className="bg-[var(--ink)] text-[var(--panel)]">
              <tr>
                <th className="px-3 py-3 font-medium">Scene</th>
                <th className="px-3 py-3 font-medium">Mode</th>
                <th className="px-3 py-3 font-medium">Aperture</th>
                <th className="px-3 py-3 font-medium">Shutter</th>
                <th className="px-3 py-3 font-medium">ISO</th>
                <th className="px-3 py-3 font-medium">Focus</th>
                <th className="px-3 py-3 font-medium">R50</th>
              </tr>
            </thead>
            <tbody className="bg-[var(--panel)]">
              {fieldRecipes.map((recipe) => (
                <tr key={recipe.id} className="border-t border-[var(--line)] align-top">
                  <td className="px-3 py-3">
                    <p className="font-medium text-[var(--ink)]">{recipe.scene}</p>
                    <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{recipe.notes}</p>
                  </td>
                  <td className="px-3 py-3 font-mono font-medium text-[var(--accent)]">{recipe.mode}</td>
                  <td className="px-3 py-3 font-mono">{recipe.aperture}</td>
                  <td className="px-3 py-3 font-mono">{recipe.shutter}</td>
                  <td className="px-3 py-3 font-mono">{recipe.iso}</td>
                  <td className="px-3 py-3 text-[var(--muted)]">{recipe.focus}</td>
                  <td className="px-3 py-3 text-[var(--muted)]">{recipe.r50}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="panel p-5">
          <h2 className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">R50 controls</h2>
          <ul className="mt-4 divide-y divide-[var(--line)]">
            {r50Controls.map((row) => (
              <li key={row.control} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr]">
                <span className="font-mono text-sm font-medium text-[var(--steel)]">{row.control}</span>
                <span className="text-sm leading-6 text-[var(--ink)]/90">{row.does}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel p-5">
          <h2 className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">If it looks wrong</h2>
          <ul className="mt-4 divide-y divide-[var(--line)]">
            {troubleTable.map((row) => (
              <li key={row.problem} className="py-3">
                <p className="font-medium text-[var(--ink)]">{row.problem}</p>
                <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{row.fix}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-12 panel p-5">
        <h2 className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">Long exposure checklist</h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {longExposureChecklist.map((item) => (
            <div key={item} className="border border-[var(--line)] bg-white px-3 py-3 text-sm text-[var(--ink)]">
              {item}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
