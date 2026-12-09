"use client";

import { Suspense, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ExampleMedia } from "@/components/ExampleMedia";
import { getEditRecipesForScene, getFieldRecipe, getSceneFlow } from "@/content/editing";
import { fieldRecipes, isFieldSceneId } from "@/content/field";
import { saveFavoriteScene, useFavoriteScene } from "@/lib/favorite-scene";

const defaultChecklist = [
  "Cull for sharp eyes first",
  "Small global exposure/WB fixes only",
  "Crop distractions before heavy editing",
  "Export for share size last",
];

/** Honours /edit?scene=<id> links from the field sheet, then tidies the URL. */
function SceneFromQuery() {
  const requested = useSearchParams().get("scene");

  useEffect(() => {
    if (requested && isFieldSceneId(requested)) {
      saveFavoriteScene(requested);
      window.history.replaceState(window.history.state, "", window.location.pathname);
    }
  }, [requested]);

  return null;
}

export function EditSceneFlow() {
  const sceneId = useFavoriteScene();
  const field = getFieldRecipe(sceneId);
  const edits = useMemo(() => getEditRecipesForScene(sceneId), [sceneId]);
  const flow = getSceneFlow(sceneId);

  if (!field) return null;

  return (
    <section className="panel overflow-hidden">
      <Suspense fallback={null}>
        <SceneFromQuery />
      </Suspense>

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
              onChange={(e) => {
                const next = e.target.value;
                if (isFieldSceneId(next)) saveFavoriteScene(next);
              }}
              className="ml-2 border border-[var(--line)] bg-[var(--paper)] px-2 py-1 text-sm text-[var(--ink)]"
            >
              {fieldRecipes.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.scene}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="mt-2 text-xs text-[var(--muted)]">
          Same pick as the field sheet favourite — change it here or there.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1.1fr_1fr]">
        <ExampleMedia example={edits[0]?.example ?? field.example} />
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
            {edits.length > 0 ? (
              <div className="space-y-5">
                {edits.length > 1 ? (
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {edits.length} recipes fit this scene. Pick the one that matches the light you had.
                  </p>
                ) : null}
                {edits.map((edit) => (
                  <div key={edit.id}>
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
                            <li key={`${edit.id}-phone-${s.name}`}>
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
                            <li key={`${edit.id}-desk-${s.name}`}>
                              <span className="font-mono text-[var(--steel)]">{s.name}</span>: {s.move}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-[var(--ok)]">{edit.tip}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm text-[var(--muted)]">
                No dedicated recipe yet — use gentle Exposure / Highlights / Shadows, then export.
              </p>
            )}
          </div>

          <div>
            <p className="font-mono text-xs text-[var(--steel)]">3 · Finish checklist</p>
            <ul className="mt-2 space-y-2 text-sm text-[var(--ink)]/90">
              {(flow?.checklist ?? defaultChecklist).map((item) => (
                <li key={item} className="border border-[var(--line)] bg-[var(--paper)] px-3 py-2">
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
