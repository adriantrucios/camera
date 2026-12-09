"use client";

import { useEffect } from "react";

/** Registers /sw.js in production so visited pages keep working without signal. */
export function ServiceWorkerRegistration() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .catch(() => {
        // Registration is a progressive enhancement; the site works without it.
      });
  }, []);

  return null;
}
