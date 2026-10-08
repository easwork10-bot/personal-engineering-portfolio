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
      <span>{children}</span>
    </div>
  );
}

export function ProjectNumber({ n, className }: { n: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "invisible font-display text-[5rem] font-medium leading-none tracking-normal md:text-[9rem]",
        className,
      )}
    >
      {n}
    </span>
  );
}

export function Tag({ children, inverse }: { children: ReactNode; inverse?: boolean | undefined }) {
  return (
    <span
      className={cn(
        "label-mono rounded-xs border px-2 py-1",
        inverse ? "border-line-dark text-graphite-foreground/80" : "text-muted-foreground",
      )}
    >
      {children}
    </span>
  );
}

export function Meta({ k, v, inverse }: { k: string; v: string; inverse?: boolean | undefined }) {
  return (
    <div>
      <div
        className={cn(
          "label-mono",
          inverse ? "text-graphite-foreground/50" : "text-muted-foreground",
        )}
      >
        {k}
      </div>
      <div className="label-mono mt-1 text-[12px]">{v}</div>
    </div>
  );
}
