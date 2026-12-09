import type { Metadata } from "next";
import { editRecipes, exportRules, yorkEditPacks } from "@/content/editing";
import { eventCheats, seasonPacks } from "@/content/packs";
import { fieldMeta, fieldRecipes, longExposureChecklist } from "@/content/field";

export const metadata: Metadata = {
  title: "Print Sheet",
};

export default function PrintPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-8 print:px-0 print:py-0">
      <h1 className="font-display text-4xl font-semibold uppercase text-[var(--ink)]">
        {fieldMeta.camera} Print Sheet
      </h1>
      <p className="mt-1 text-sm text-[var(--muted)]">{fieldMeta.location}</p>

      <section className="mt-6">
        <h2 className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">
          Core scenes
        </h2>
        <div className="mt-3 overflow-x-auto border border-[var(--line)]">
          <table className="min-w-full text-left text-xs">
            <thead className="bg-[var(--inverse)] text-[var(--on-inverse)]">
              <tr>
                <th className="px-2 py-2">Scene</th>
                <th className="px-2 py-2">Mode</th>
                <th className="px-2 py-2">Aperture</th>
                <th className="px-2 py-2">Shutter</th>
                <th className="px-2 py-2">ISO</th>
              </tr>
            </thead>
            <tbody className="bg-[var(--paper)]">
              {fieldRecipes.map((r) => (
                <tr key={r.id} className="border-t border-[var(--line)]">
                  <td className="px-2 py-2">{r.scene}</td>
                  <td className="px-2 py-2 font-mono">{r.mode}</td>
                  <td className="px-2 py-2 font-mono">{r.aperture}</td>
                  <td className="px-2 py-2 font-mono">{r.shutter}</td>
                  <td className="px-2 py-2 font-mono">{r.iso}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="panel p-3">
          <h2 className="font-display text-xl font-semibold uppercase">Season packs</h2>
          {seasonPacks.map((pack) => (
            <div key={pack.id} className="mt-3 border-t border-[var(--line)] pt-2">
              <p className="font-medium">{pack.title}</p>
              <p className="text-xs text-[var(--muted)]">{pack.summary}</p>
            </div>
          ))}
        </div>
        <div className="panel p-3">
          <h2 className="font-display text-xl font-semibold uppercase">Event cheats</h2>
          {eventCheats.map((event) => (
            <div key={event.id} className="mt-3 border-t border-[var(--line)] pt-2">
              <p className="font-medium">{event.title}</p>
              <p className="text-xs text-[var(--muted)]">
                {event.settings.mode} · {event.settings.aperture} · {event.settings.shutter} · ISO {event.settings.iso}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 panel p-3">
        <h2 className="font-display text-xl font-semibold uppercase">Long exposure checklist</h2>
        <ul className="mt-2 grid gap-1 text-sm md:grid-cols-2">
          {longExposureChecklist.map((item) => (
            <li key={item}>- {item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">
          Edit recipes (short)
        </h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {editRecipes.map((recipe) => (
            <div key={recipe.id} className="panel p-3">
              <p className="font-medium">{recipe.title}</p>
              <p className="text-xs text-[var(--muted)]">{recipe.summary}</p>
              <p className="mt-2 text-xs">
                Phone: {recipe.phone.map((s) => s.name).join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="font-display text-2xl font-semibold uppercase text-[var(--ink)]">
          Export cheats
        </h2>
        <div className="mt-3 overflow-x-auto border border-[var(--line)]">
          <table className="min-w-full text-left text-xs">
            <thead className="bg-[var(--inverse)] text-[var(--on-inverse)]">
              <tr>
                <th className="px-2 py-2">Use</th>
                <th className="px-2 py-2">Size</th>
                <th className="px-2 py-2">Format</th>
              </tr>
            </thead>
            <tbody className="bg-[var(--paper)]">
              {exportRules.map((rule) => (
                <tr key={rule.id} className="border-t border-[var(--line)]">
                  <td className="px-2 py-2">{rule.use}</td>
                  <td className="px-2 py-2 font-mono">{rule.size}</td>
                  <td className="px-2 py-2 font-mono">{rule.format}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-6 panel p-3">
        <h2 className="font-display text-xl font-semibold uppercase">York winter / indoor edits</h2>
        {yorkEditPacks.map((pack) => (
          <div key={pack.id} className="mt-3 border-t border-[var(--line)] pt-2">
            <p className="font-medium">{pack.title}</p>
            <p className="text-xs text-[var(--muted)]">{pack.summary}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
