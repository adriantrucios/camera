import type { CardScale } from "@/content/cards";

type ScaleBarProps = {
  scale: CardScale;
};

export function ScaleBar({ scale }: ScaleBarProps) {
  return (
    <div>
      <p className="text-sm font-medium text-[var(--ink)]">{scale.label}</p>
      <div className="mt-3 overflow-x-auto">
        <div className="flex min-w-[30rem] gap-px bg-[var(--line)]">
          {scale.values.map((value, index) => {
            const t = index / Math.max(scale.values.length - 1, 1);
            return (
              <div
                key={`${scale.label}-${value}`}
                className="flex flex-1 flex-col items-center bg-[var(--panel)] py-3"
              >
                <span
                  className="mb-2 h-1.5 w-full"
                  style={{
                    background: `color-mix(in srgb, var(--steel) ${Math.round(t * 85)}%, var(--accent-dim))`,
                  }}
                />
                <span className="font-mono text-[0.72rem] font-medium text-[var(--ink)]">
                  {value}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-2 flex justify-between gap-4 text-xs text-[var(--muted)]">
        <span>{scale.leftLabel}</span>
        <span className="text-right">{scale.rightLabel}</span>
      </div>
    </div>
  );
}
