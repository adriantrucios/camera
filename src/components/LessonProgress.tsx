"use client";

import { setLessonDone, useDoneLessons } from "@/lib/lesson-progress";

type SlugProps = { slug: string };

/** Button on a lesson page: marks it done, or undoes that. */
export function LessonDoneToggle({ slug }: SlugProps) {
  const done = useDoneLessons().has(slug);

  return (
    <button
      type="button"
      onClick={() => setLessonDone(slug, !done)}
      aria-pressed={done}
      className={`setting-chip cursor-pointer transition-colors ${
        done ? "border-[var(--ok)] text-[var(--ok)]" : "hover:border-[var(--steel)]"
      }`}
    >
      {done ? "✓ Lesson done · tap to undo" : "Mark lesson done"}
    </button>
  );
}

/** Small check box beside a lesson in the outline. */
export function LessonDoneMark({ slug }: SlugProps) {
  const done = useDoneLessons().has(slug);

  return (
    <span
      role="img"
      aria-label={done ? "Done" : "Not done yet"}
      className={`mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center border text-xs ${
        done
          ? "border-[var(--ok)] bg-[var(--ok)] text-[var(--paper)]"
          : "border-[var(--line)] text-transparent"
      }`}
    >
      ✓
    </span>
  );
}

/** Count and bar for the outline page. */
export function CourseProgress({ slugs }: { slugs: string[] }) {
  const done = useDoneLessons();
  const count = slugs.filter((slug) => done.has(slug)).length;
  const percent = slugs.length > 0 ? Math.round((count / slugs.length) * 100) : 0;

  return (
    <div className="panel mt-8 p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-mono text-xs text-[var(--muted)]">Progress · saved on this device</p>
        <p className="text-sm text-[var(--ink)]">
          {count} of {slugs.length} lessons done
        </p>
      </div>
      <div
        className="mt-2 h-1.5 w-full bg-[var(--line)]"
        role="progressbar"
        aria-label="Lessons done"
        aria-valuemin={0}
        aria-valuemax={slugs.length}
        aria-valuenow={count}
      >
        <div className="h-full bg-[var(--ok)] transition-[width]" style={{ width: `${percent}%` }} />
      </div>
      {slugs.length > 0 && count === slugs.length ? (
        <p className="mt-2 text-sm text-[var(--ok)]">All done. Go shoot the practice again in new light.</p>
      ) : null}
    </div>
  );
}
