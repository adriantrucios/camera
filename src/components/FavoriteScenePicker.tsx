"use client";

import { useMemo, useSyncExternalStore } from "react";
import { fieldRecipes } from "@/content/field";

const STORAGE_KEY = "camera.favoriteScene";
const CHANGE_EVENT = "camera:favorite-scene-change";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
  };
}

function getSnapshot(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerSnapshot(): string | null {
  return null;
}

function saveScene(id: string) {
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {
    // Storage unavailable (private mode, quota); the selection just won't persist.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function FavoriteScenePicker() {
  const saved = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const sceneId =
    saved && fieldRecipes.some((r) => r.id === saved) ? saved : (fieldRecipes[0]?.id ?? "");

  const recipe = useMemo(
    () => fieldRecipes.find((item) => item.id === sceneId) ?? fieldRecipes[0],
    [sceneId],
  );

  if (!recipe) return null;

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
            onChange={(e) => saveScene(e.target.value)}
            className="ml-2 border border-[var(--line)] bg-white px-2 py-1 text-sm text-[var(--ink)]"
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
    </section>
  );
}
