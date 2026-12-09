import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Offline",
};

const savedPages = [
  { href: "/", label: "Field sheet" },
  { href: "/edit", label: "Edit desk" },
  { href: "/print", label: "Print sheet" },
  { href: "/cards", label: "Cards" },
  { href: "/course", label: "Course" },
];

export default function OfflinePage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-14 sm:py-20">
      <p className="font-mono text-xs text-[var(--muted)]">No connection</p>
      <h1 className="font-display mt-2 text-5xl font-semibold uppercase tracking-tight text-[var(--ink)] sm:text-6xl">
        You’re offline
      </h1>
      <p className="mt-4 text-lg leading-7 text-[var(--muted)]">
        Pages you have opened before are still here. The main sheets are saved the first time the
        site loads, so the recipes work in the park with no signal.
      </p>
      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        {savedPages.map((page) => (
          <Link key={page.href} href={page.href} className="setting-chip">
            {page.label}
          </Link>
        ))}
      </div>
    </main>
  );
}
