import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-[var(--line)] bg-[var(--panel)]/90 backdrop-blur-sm print:hidden">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="font-display text-2xl font-semibold text-[var(--ink)]">
          CAMERA
        </Link>
        <nav className="flex items-center gap-5 text-sm font-medium text-[var(--muted)]">
          <Link href="/" className="transition-colors hover:text-[var(--ink)]">
            Field sheet
          </Link>
          <Link href="/cards" className="transition-colors hover:text-[var(--ink)]">
            Cards
          </Link>
          <Link href="/course" className="transition-colors hover:text-[var(--ink)]">
            Course
          </Link>
          <Link href="/edit" className="transition-colors hover:text-[var(--ink)]">
            Edit
          </Link>
          <Link href="/print" className="transition-colors hover:text-[var(--ink)]">
            Print
          </Link>
        </nav>
      </div>
    </header>
  );
}
