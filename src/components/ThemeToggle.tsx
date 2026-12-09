"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "camera.theme";
const CHANGE_EVENT = "camera:theme-change";

type Preference = "system" | "dark" | "light";

const ORDER: Preference[] = ["system", "dark", "light"];
const LABEL: Record<Preference, string> = { system: "Auto", dark: "Night", light: "Day" };
const GLYPH: Record<Preference, string> = { system: "◐", dark: "☾", light: "☀" };

function readPreference(): Preference {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "dark" || value === "light" ? value : "system";
  } catch {
    return "system";
  }
}

/** Mirrors the inline script in the root layout, which runs before first paint. */
function applyTheme(preference: Preference) {
  const root = document.documentElement;
  if (preference === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", preference);
}

function subscribe(onStoreChange: () => void) {
  const onStorage = () => {
    applyTheme(readPreference());
    onStoreChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
  };
}

function getServerSnapshot(): Preference {
  return "system";
}

function setPreference(preference: Preference) {
  try {
    if (preference === "system") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, preference);
  } catch {
    // Storage unavailable; the choice still applies for this page view.
  }
  applyTheme(preference);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function ThemeToggle() {
  const preference = useSyncExternalStore(subscribe, readPreference, getServerSnapshot);
  const next = ORDER[(ORDER.indexOf(preference) + 1) % ORDER.length];

  return (
    <button
      type="button"
      onClick={() => setPreference(next)}
      aria-label={`Theme: ${LABEL[preference]}. Switch to ${LABEL[next].toLowerCase()}`}
      title={`Theme: ${LABEL[preference]} (click for ${LABEL[next].toLowerCase()})`}
      className="setting-chip cursor-pointer transition-colors hover:border-[var(--steel)]"
    >
      <span aria-hidden="true">{GLYPH[preference]}</span> {LABEL[preference]}
    </button>
  );
}
