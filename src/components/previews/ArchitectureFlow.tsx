import { Fragment } from "react";
import { cn } from "@/lib/utils";

export type FlowNode = { k: string; v?: string; highlight?: boolean };

/** Horizontal (desktop) / vertical (mobile) rectangular node chain. */
export function ArchitectureFlow({
  nodes,
  inverse,
  accent = "primary",
}: {
  nodes: FlowNode[];
  inverse?: boolean | undefined;
  accent?: "primary" | "lab";
}) {
  const hl =
    accent === "lab"
      ? "bg-lab text-primary-foreground border-lab"
      : "bg-primary text-primary-foreground border-primary";
  return (
    <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
      {nodes.map((n, i) => (
        <Fragment key={n.k}>
          <div
            className={cn(
              "flex-1 rounded-xs border p-4 md:min-h-[110px]",
              inverse ? "border-line-dark" : "bg-surface",
              n.highlight && hl,
            )}
          >
            <div className="label-mono flex justify-between">
              <span>{n.k}</span>
              <span className="opacity-50">0{i + 1}</span>
            </div>
            {n.v && <div className="mt-3 text-sm opacity-80 md:mt-6">{n.v}</div>}
          </div>
          {i < nodes.length - 1 && (
            <span
              className={cn(
                "label-mono self-center",
                inverse ? "opacity-50" : "text-muted-foreground",
              )}
            >
              <span className="hidden md:inline">→</span>
              <span className="md:hidden">↓</span>
            </span>
          )}
        </Fragment>
      ))}
    </div>
  );
}
