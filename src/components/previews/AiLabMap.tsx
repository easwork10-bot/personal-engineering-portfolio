import { useCopy } from "@/i18n/use-copy";
import { Fragment, memo, useId, useState } from "react";
import { cn } from "@/lib/utils";
import "./ai-lab-map.css";

const groups = [
  {
    name: "Agents",
    panels: [
      { name: "Claude Code", description: "Coding agent" },
      { name: "OpenCode", description: "Coding agent" },
    ],
  },
  {
    name: "Control",
    panels: [
      {
        name: "OmniRoute",
        description: "OpenAI-compatible API · local / cloud routing",
        qualifier: "Router",
      },
      { name: "MCP", description: "Integrations · permissions · instructions", qualifier: "Tools" },
    ],
  },
  {
    name: "Models",
    panels: [
      { name: "Ollama", description: "Local models" },
      { name: "Cloud LLMs", description: "Hosted providers" },
    ],
  },
] as const;

type Panel = (typeof groups)[number]["panels"][number];
type PanelName = Panel["name"];

const supportRows = [
  ["Host", "Ubuntu + Docker Compose"],
  ["Access", "Tailscale (private)"],
  ["Security", "permissions & secret handling"],
];

/** Dark system map for the AI lab: agents → MCP / router → local + cloud models. */
export function AiLabMap({ variant = "default" }: { variant?: "default" | "feature" }) {
  const t = useCopy();
  const feature = variant === "feature";
  const [selected, select] = useState<PanelName>("OmniRoute");
  const group = feature ? "ai-lab-map__group" : "flex flex-col gap-3";
  const groupLabel = feature ? "ai-lab-map__label" : "text-graphite-foreground/50";
  const map = (
    <div
      className={
        feature
          ? "ai-lab-map__layout"
          : "grid gap-3 md:grid-cols-[1fr_auto_1.1fr_auto_1fr] md:items-stretch"
      }
    >
      {groups.map(({ name, panels }, index) => (
        <Fragment key={name}>
          {index > 0 && <Arrow feature={feature} />}
          <div className={group}>
            <div className={cn("label-mono", groupLabel)}>{t(name)}</div>
            {panels.map((panel) => (
              <SystemPanel
                key={panel.name}
                panel={panel}
                onSelect={feature ? select : undefined}
                selected={feature && panel.name === selected}
              />
            ))}
          </div>
        </Fragment>
      ))}
      <div
        className={cn(
          "label-mono",
          feature
            ? "ai-lab-map__support"
            : "mt-2 flex flex-wrap gap-x-6 gap-y-2 border-t border-line-dark pt-4 text-graphite-foreground/60 md:col-span-5",
        )}
      >
        {supportRows.map(([label, value]) => (
          <span key={label}>
            {t(label)} {t(feature ? <span className="ai-lab-map__separator">/</span> : "/")}{" "}
            {t(value)}
          </span>
        ))}
      </div>
    </div>
  );

  return feature ? <div className="ai-lab-map--feature">{map}</div> : map;
}

const SystemPanel = memo(function SystemPanel({
  panel,
  onSelect,
  selected,
}: {
  panel: Panel;
  onSelect: ((name: PanelName) => void) | undefined;
  selected: boolean;
}) {
  const t = useCopy();
  const descriptionId = useId();
  const interactive = !!onSelect;
  const router = panel.name === "OmniRoute";
  const qualifier = "qualifier" in panel ? panel.qualifier : undefined;
  const content = (
    <>
      <span className={cn("label-mono flex justify-between", interactive && "gap-2")}>
        <span>{t(panel.name)}</span>
        {qualifier && (
          <span
            className={interactive ? "ai-lab-map__qualifier" : router ? "opacity-60" : "opacity-50"}
          >
            {t(qualifier)}
          </span>
        )}
      </span>
      <span
        id={interactive ? descriptionId : undefined}
        className={cn(
          "block",
          interactive
            ? "ai-lab-map__description"
            : router
              ? "mt-6 text-sm"
              : "mt-2 text-sm opacity-60",
        )}
      >
        {t(panel.description)}
      </span>
    </>
  );

  return onSelect ? (
    <button
      type="button"
      className="ai-lab-map__panel"
      aria-label={t(panel.name)}
      aria-describedby={descriptionId}
      aria-pressed={selected}
      onClick={() => onSelect(panel.name)}
    >
      {content}
    </button>
  ) : (
    <div
      className={cn(
        "rounded-xs border border-line-dark p-4",
        router && "border-primary bg-primary text-primary-foreground",
        panel.name === "Cloud LLMs" && "border-dashed",
      )}
    >
      {content}
    </div>
  );
});

function Arrow({ feature }: { feature: boolean }) {
  if (feature) {
    return (
      <svg
        className="ai-lab-map__arrow"
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M3 9h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <span className="label-mono self-center text-graphite-foreground/40">
      <span className="hidden md:inline">→</span>
      <span className="md:hidden">↓</span>
    </span>
  );
}
