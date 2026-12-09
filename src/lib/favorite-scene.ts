import { useSyncExternalStore } from "react";
import { fieldRecipes, isFieldSceneId, type FieldSceneId } from "@/content/field";

/**
 * One favourite scene shared by the field sheet picker and the edit desk.
 * Lives in localStorage; components read it through useFavoriteScene().
 */
const STORAGE_KEY = "camera.favoriteScene";
const CHANGE_EVENT = "camera:favorite-scene-change";

export const defaultSceneId: FieldSceneId = fieldRecipes[0].id;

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

export function saveFavoriteScene(id: FieldSceneId) {
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {
    // Storage unavailable (private mode, quota); the selection just won't persist.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useFavoriteScene(): FieldSceneId {
  const saved = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return saved !== null && isFieldSceneId(saved) ? saved : defaultSceneId;
}
