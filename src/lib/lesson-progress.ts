import { useMemo, useSyncExternalStore } from "react";

/** Lessons marked done, kept on this device in localStorage as a JSON array of slugs. */
const STORAGE_KEY = "camera.lessonsDone";
const CHANGE_EVENT = "camera:lessons-done-change";
const EMPTY = "[]";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
  };
}

function getSnapshot(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? EMPTY;
  } catch {
    return EMPTY;
  }
}

function getServerSnapshot(): string {
  return EMPTY;
}

function parse(raw: string): string[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function setLessonDone(slug: string, done: boolean) {
  const current = new Set(parse(getSnapshot()));
  if (done) current.add(slug);
  else current.delete(slug);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(current)));
  } catch {
    // Storage unavailable; the change still shows for this page view.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useDoneLessons(): ReadonlySet<string> {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return useMemo(() => new Set(parse(raw)), [raw]);
}
