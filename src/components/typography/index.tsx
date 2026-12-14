import { useCopy } from "@/i18n/use-copy";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** "01 / SELECTED WORK" style chapter label. */
export function SectionLabel({
  index,
  children,
  tone = "primary",
  className,
}: {
  index?: string;
  children: ReactNode;
  tone?: "primary" | "academic" | "lab" | "inverse";
  className?: string;
}) {
  const t = useCopy();
  const toneClass = {
    primary: "text-primary",
    academic: "text-academic",
    lab: "text-lab",
    inverse: "text-primary",
  }[tone];
  return (
    <div className={cn("label-mono flex items-center gap-3", className)}>
      {index && <span className={toneClass}>{index}</span>}
      {index && <span className="h-px w-8 bg-current opacity-30" />}
      <span>{t(children)}</span>
    </div>
  );
}

export function ProjectNumber({ n, className }: { n: string; className?: string }) {
  const t = useCopy();
  return (
    <span
      aria-hidden="true"
      className={cn(
        "invisible font-display text-[5rem] font-medium leading-none tracking-normal md:text-[9rem]",
        className,
      )}
    >
      {t(n)}
    </span>
  );
}

export function Tag({ children, inverse }: { children: ReactNode; inverse?: boolean | undefined }) {
  const t = useCopy();
  return (
    <span
      className={cn(
        "label-mono rounded-xs border px-2 py-1",
        inverse ? "border-line-dark text-graphite-foreground/80" : "text-muted-foreground",
      )}
    >
      {t(children)}
    </span>
  );
}

export function Meta({ k, v, inverse }: { k: string; v: string; inverse?: boolean | undefined }) {
  const t = useCopy();
  return (
    <div>
      <div
        className={cn(
          "label-mono",
          inverse ? "text-graphite-foreground/50" : "text-muted-foreground",
        )}
      >
        {t(k)}
      </div>
      <div className="label-mono mt-1 text-[12px]">{t(v)}</div>
    </div>
  );
}
