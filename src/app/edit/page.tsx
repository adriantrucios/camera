import type { Metadata } from "next";
import Link from "next/link";
import { EditSceneFlow } from "@/components/EditSceneFlow";
import { ExampleMedia } from "@/components/ExampleMedia";
import {
  desktopControlMap,
  editHubMeta,
  editRecipes,
  editRescues,
  editSoftware,
  exportRules,
  getFieldRecipe,
  yorkEditPacks,
} from "@/content/editing";

export const metadata: Metadata = {
  title: "Edit Desk",
};

export default function EditPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
      <div className="max-w-3xl">
        <p className="font-mono text-xs text-[var(--muted)]">Post · Android · PC · open source</p>
        <h1 className="font-display mt-2 text-5xl font-semibold uppercase leading-none tracking-tight text-[var(--ink)] sm:text-7xl">
          {editHubMeta.title}
        </h1>
        <p className="mt-4 text-lg leading-7 text-[var(--muted)]">{editHubMeta.summary}</p>
        <p className="mt-2 text-sm text-[var(--muted)]">{editHubMeta.toolsNote}</p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <Link href="/" className="setting-chip">
            Field sheet
          </Link>
          <Link href="/print" className="setting-chip">
            Print sheet
          </Link>
        </div>
      </div>

      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-3xl font-semibold uppercase text-[var(--ink)]">
            Software
          </h2>
          <p className="text-sm text-[var(--muted)]">Android: Lightroom · PC open source: darktable / RawTherapee</p>
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {editSoftware.map((app) => (
            <article key={app.id} className="panel p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">
                  {app.name}
                </h3>
                <span className="font-mono text-xs text-[var(--steel)]">
                  {app.openSource ? "Open source" : "Proprietary"}
                </span>
              </div>
              <p className="mt-1 text-xs text-[var(--muted)]">
                {app.platform} · {app.cost}
              </p>
              <p className="mt-2 text-sm font-medium text-[var(--ink)]">{app.bestFor}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">{app.notes}</p>
            </article>
          ))}
        </div>
        <div className="mt-4 overflow-x-auto border border-[var(--line)]">
          <table className="min-w-[48rem] w-full text-left text-sm">
            <thead className="bg-[var(--inverse)] text-[var(--on-inverse)]">
              <tr>
                <th className="px-3 py-3 font-medium">Recipe name</th>
                <th className="px-3 py-3 font-medium">darktable</th>
                <th className="px-3 py-3 font-medium">RawTherapee</th>
                <th className="px-3 py-3 font-medium">Canon DPP</th>
              </tr>
            </thead>
            <tbody className="bg-[var(--panel)]">
              {desktopControlMap.map((row) => (
                <tr key={row.recipeName} className="border-t border-[var(--line)] align-top">
                  <td className="px-3 py-3 font-mono text-xs text-[var(--steel)]">{row.recipeName}</td>
                  <td className="px-3 py-3 text-[var(--muted)]">{row.darktable}</td>
                  <td className="px-3 py-3 text-[var(--muted)]">{row.rawTherapee}</td>
                  <td className="px-3 py-3 text-[var(--muted)]">{row.dpp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <EditSceneFlow />
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-3xl font-semibold uppercase text-[var(--ink)]">
            Edit recipes
          </h2>
          <p className="text-sm text-[var(--muted)]">5–7 slider moves · scene matched</p>
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {editRecipes.map((recipe) => (
            <article key={recipe.id} className="panel overflow-hidden">
              <ExampleMedia example={recipe.example} />
              <div className="space-y-3 p-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">
                    {recipe.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">{recipe.summary}</p>
                  <p className="mt-1 text-xs text-[var(--steel)]">{recipe.tools}</p>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    For: {recipe.sceneIds.map((id) => getFieldRecipe(id)?.scene ?? id).join(" · ")}
                  </p>
                </div>
                <div className="grid gap-2 text-sm sm:grid-cols-2">
                  <p>
                    <strong>Before:</strong> {recipe.before}
                  </p>
                  <p>
                    <strong>After:</strong> {recipe.after}
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted)]">
                      Android (LR / Snapseed)
                    </p>
                    <ul className="mt-2 space-y-1 text-sm">
                      {recipe.phone.map((s) => (
                        <li key={`${recipe.id}-phone-${s.name}`}>
                          <span className="font-mono text-[var(--steel)]">{s.name}</span>: {s.move}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted)]">
                      Desktop (darktable / RT / DPP / LR)
                    </p>
                    <ul className="mt-2 space-y-1 text-sm">
                      {recipe.desktop.map((s) => (
                        <li key={`${recipe.id}-desk-${s.name}`}>
                          <span className="font-mono text-[var(--steel)]">{s.name}</span>: {s.move}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="text-sm text-[var(--ok)]">{recipe.tip}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-3xl font-semibold uppercase text-[var(--ink)]">
            Wrong capture, still saveable
          </h2>
          <p className="text-sm text-[var(--muted)]">Edit rescues when the dial wasn’t perfect</p>
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {editRescues.map((rescue) => (
            <article key={rescue.id} className="panel overflow-hidden">
              <ExampleMedia example={rescue.example} />
              <div className="space-y-2 p-4 text-sm">
                <h3 className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">
                  {rescue.title}
                </h3>
                <p>
                  <strong>Wrong:</strong> {rescue.wrong}
                </p>
                <p>
                  <strong>Saveable:</strong> {rescue.saveable}
                </p>
                <ul className="space-y-1 text-[var(--ink)]/90">
                  {rescue.moves.map((move) => (
                    <li key={move}>- {move}</li>
                  ))}
                </ul>
                <p className="text-[var(--warn)]">
                  <strong>Avoid:</strong> {rescue.avoid}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-3xl font-semibold uppercase text-[var(--ink)]">
            Export rules
          </h2>
          <p className="text-sm text-[var(--muted)]">Share, print, archive</p>
        </div>
        <div className="mt-4 overflow-x-auto border border-[var(--line)]">
          <table className="min-w-[56rem] w-full text-left text-sm">
            <thead className="bg-[var(--inverse)] text-[var(--on-inverse)]">
              <tr>
                <th className="px-3 py-3 font-medium">Use</th>
                <th className="px-3 py-3 font-medium">Size</th>
                <th className="px-3 py-3 font-medium">Format</th>
                <th className="px-3 py-3 font-medium">Sharpen</th>
                <th className="px-3 py-3 font-medium">Notes</th>
              </tr>
            </thead>
            <tbody className="bg-[var(--panel)]">
              {exportRules.map((rule) => (
                <tr key={rule.id} className="border-t border-[var(--line)] align-top">
                  <td className="px-3 py-3 font-medium text-[var(--ink)]">{rule.use}</td>
                  <td className="px-3 py-3 font-mono text-xs">{rule.size}</td>
                  <td className="px-3 py-3 font-mono text-xs">{rule.format}</td>
                  <td className="px-3 py-3 text-[var(--muted)]">{rule.sharpen}</td>
                  <td className="px-3 py-3 text-[var(--muted)]">{rule.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-3xl font-semibold uppercase text-[var(--ink)]">
            York winter / indoor pack
          </h2>
          <p className="text-sm text-[var(--muted)]">Cold parks, window softboxes, living-room lamps</p>
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {yorkEditPacks.map((pack) => (
            <article key={pack.id} className="panel overflow-hidden">
              <ExampleMedia example={pack.example} />
              <div className="space-y-3 p-4">
                <h3 className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">
                  {pack.title}
                </h3>
                <p className="text-sm text-[var(--muted)]">{pack.summary}</p>
                <p className="text-xs text-[var(--steel)]">{pack.when}</p>
                <ul className="space-y-1 text-sm">
                  {pack.moves.map((m) => (
                    <li key={`${pack.id}-${m.name}`}>
                      <span className="font-mono text-[var(--steel)]">{m.name}</span>: {m.move}
                    </li>
                  ))}
                </ul>
                <ul className="space-y-1 text-sm text-[var(--warn)]">
                  {pack.watchouts.map((w) => (
                    <li key={w}>- {w}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
