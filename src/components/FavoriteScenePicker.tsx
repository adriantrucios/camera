"use client";

import Link from "next/link";
import { useMemo } from "react";
import { fieldRecipes, isFieldSceneId } from "@/content/field";
import { saveFavoriteScene, useFavoriteScene } from "@/lib/favorite-scene";

export function FavoriteScenePicker() {
  const sceneId = useFavoriteScene();

  const recipe = useMemo(
    () => fieldRecipes.find((item) => item.id === sceneId) ?? fieldRecipes[0],
    [sceneId],
  );

  return (
    <section className="panel p-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-[var(--muted)]">Today’s scene</p>
          <h2 className="font-display mt-1 text-3xl font-semibold uppercase text-[var(--ink)]">
            Favorite
          </h2>
        </div>
        <label className="text-sm text-[var(--muted)]">
          Pick scene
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

      <div className="mt-4 grid gap-2 sm:grid-cols-4">
        <span className="setting-chip">{recipe.mode}</span>
        <span className="setting-chip">{recipe.aperture}</span>
        <span className="setting-chip">{recipe.shutter}</span>
        <span className="setting-chip">ISO {recipe.iso}</span>
      </div>
      <p className="mt-3 text-sm text-[var(--muted)]">{recipe.notes}</p>
      <p className="mt-1 text-xs text-[var(--steel)]">{recipe.r50}</p>
      <Link
        href={`/edit?scene=${recipe.id}`}
        className="mt-3 inline-block text-sm text-[var(--steel)] underline-offset-2 hover:underline"
      >
        Edit this scene
      </Link>
    </section>
  );
}
