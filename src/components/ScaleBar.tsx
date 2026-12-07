import type { CardScale } from "@/content/cards";

type ScaleBarProps = {
  scale: CardScale;
};

export function ScaleBar({ scale }: ScaleBarProps) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
        {scale.label}
      </p>
      <div className="mt-3 overflow-x-auto">
        <div className="flex min-w-[28rem] gap-1">
          {scale.values.map((value, index) => (
            <div
              key={`${scale.label}-${value}`}
              className="flex flex-1 flex-col items-center gap-2"
            >
              <div
                className="h-2 w-full rounded-sm"
                style={{
                  background: `color-mix(in srgb, var(--accent) ${Math.round((index / (scale.values.length - 1)) * 70)}%, var(--paper-deep))`,
                }}
              />
              <span className="font-mono text-[0.7rem] text-[var(--ink)]">{value}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex justify-between gap-4 text-xs text-[var(--muted)]">
        <span>{scale.leftLabel}</span>
        <span className="text-right">{scale.rightLabel}</span>
      </div>
    </div>
  );
}
