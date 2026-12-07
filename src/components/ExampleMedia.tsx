import Image from "next/image";
import type { ExampleAsset } from "@/content/examples";
import { resolveExample } from "@/content/examples";

type ExampleMediaProps = {
  example: ExampleAsset;
  priority?: boolean;
  className?: string;
};

export function ExampleMedia({ example, priority = false, className = "" }: ExampleMediaProps) {
  const resolved = resolveExample(example);

  return (
    <figure className={`overflow-hidden border border-[var(--line)] bg-[var(--panel)] ${className}`}>
      <div className="relative aspect-[4/3] w-full bg-[var(--shell)]">
        <Image
          src={resolved.src}
          alt={resolved.alt}
          fill
          priority={priority}
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 480px"
        />
      </div>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-t border-[var(--line)] px-3 py-2">
        <span className="text-sm text-[var(--ink)]">{resolved.caption}</span>
        <span className="font-mono text-[0.65rem] uppercase tracking-wide text-[var(--muted)]">
          {resolved.kind === "photo" ? "Your R50" : "Illustration"}
        </span>
      </figcaption>
    </figure>
  );
}
