"use client";

import { useMemo, useState } from "react";
import { ExampleMedia } from "@/components/ExampleMedia";
import {
  editRecipes,
  getEditRecipeForScene,
  getFieldRecipe,
  getSceneFlow,
  sceneEditFlows,
} from "@/content/editing";

const selectableIds = Array.from(
  new Set([
    ...editRecipes.map((r) => r.sceneId),
    ...sceneEditFlows.map((f) => f.sceneId),
  ]),
);

export function EditSceneFlow() {
  const [sceneId, setSceneId] = useState(selectableIds[0] ?? "baby-window");

  const field = useMemo(() => getFieldRecipe(sceneId), [sceneId]);
  const edit = useMemo(() => getEditRecipeForScene(sceneId), [sceneId]);
  const flow = useMemo(() => getSceneFlow(sceneId), [sceneId]);

  const options = useMemo(
    () =>
      selectableIds
        .map((id) => getFieldRecipe(id))
        .filter((r): r is NonNullable<typeof r> => Boolean(r)),
    [],
  );

  if (!field) return null;

  return (
    <section className="panel overflow-hidden">
      <div className="border-b border-[var(--line)] p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs text-[var(--muted)]">Camera + edit + checklist</p>
            <h2 className="font-display mt-1 text-3xl font-semibold uppercase text-[var(--ink)]">
              Edit this scene
            </h2>
          </div>
          <label className="text-sm text-[var(--muted)]">
            Scene
            <select
              value={sceneId}
              onChange={(e) => setSceneId(e.target.value)}
              className="ml-2 border border-[var(--line)] bg-white px-2 py-1 text-sm text-[var(--ink)]"
            >
              {options.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.scene}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.1fr_1fr]">
        <ExampleMedia example={edit?.example ?? field.example} />
        <div className="space-y-5 p-4 sm:p-5">
          <div>
            <p className="font-mono text-xs text-[var(--steel)]">1 · Capture</p>
            <h3 className="font-display mt-1 text-2xl font-semibold uppercase text-[var(--ink)]">
              {field.scene}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="setting-chip">{field.mode}</span>
              <span className="setting-chip">{field.aperture}</span>
              <span className="setting-chip">{field.shutter}</span>
              <span className="setting-chip">ISO {field.iso}</span>
            </div>
            <p className="mt-3 text-sm text-[var(--muted)]">{field.notes}</p>
            <p className="mt-1 text-xs text-[var(--steel)]">{field.r50}</p>
          </div>

          <div>
            <p className="font-mono text-xs text-[var(--steel)]">2 · Edit</p>
            {edit ? (
              <>
                <h3 className="font-display mt-1 text-xl font-semibold uppercase text-[var(--ink)]">
                  {edit.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--muted)]">{edit.summary}</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted)]">
                      Android
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-[var(--ink)]/90">
                      {edit.phone.map((s) => (
                        <li key={`flow-phone-${s.name}`}>
                          <span className="font-mono text-[var(--steel)]">{s.name}</span>: {s.move}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted)]">
                      Desktop RAW
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-[var(--ink)]/90">
                      {edit.desktop.map((s) => (
                        <li key={`flow-desk-${s.name}`}>
                          <span className="font-mono text-[var(--steel)]">{s.name}</span>: {s.move}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="mt-3 text-sm text-[var(--ok)]">{edit.tip}</p>
              </>
            ) : (
              <p className="mt-2 text-sm text-[var(--muted)]">
                No dedicated recipe yet — use gentle Exposure / Highlights / Shadows, then export.
              </p>
            )}
          </div>

          <div>
            <p className="font-mono text-xs text-[var(--steel)]">3 · Finish checklist</p>
            <ul className="mt-2 space-y-2 text-sm text-[var(--ink)]/90">
              {(flow?.checklist ?? [
                "Cull for sharp eyes first",
                "Small global exposure/WB fixes only",
                "Crop distractions before heavy editing",
                "Export for share size last",
              ]).map((item) => (
                <li key={item} className="border border-[var(--line)] bg-white px-3 py-2">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
