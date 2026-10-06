import { cn } from "@/lib/utils";

/** Dark system map for the AI lab: agents → MCP / router → local + cloud models. */
export function AiLabMap() {
  const box = "rounded-xs border border-line-dark p-4";
  return (
    <div className="grid gap-3 md:grid-cols-[1fr_auto_1.1fr_auto_1fr] md:items-stretch">
      <div className="flex flex-col gap-3">
        <div className="label-mono text-graphite-foreground/50">Agents</div>
        {["Claude Code", "OpenCode"].map((a) => (
          <div key={a} className={box}>
            <div className="label-mono">{a}</div>
            <div className="mt-2 text-sm opacity-60">Coding agent</div>
          </div>
        ))}
      </div>
      <Arrow />
      <div className="flex flex-col gap-3">
        <div className="label-mono text-graphite-foreground/50">Control</div>
        <div className={cn(box, "border-primary bg-primary text-primary-foreground")}>
          <div className="label-mono flex justify-between">
            <span>OmniRoute</span>
            <span className="opacity-60">Router</span>
          </div>
          <div className="mt-6 text-sm">OpenAI-compatible API · local / cloud routing</div>
        </div>
        <div className={box}>
          <div className="label-mono flex justify-between">
            <span>MCP</span>
            <span className="opacity-50">Tools</span>
          </div>
          <div className="mt-2 text-sm opacity-60">Integrations · permissions · instructions</div>
        </div>
      </div>
      <Arrow />
      <div className="flex flex-col gap-3">
        <div className="label-mono text-graphite-foreground/50">Models</div>
        <div className={box}>
          <div className="label-mono">Ollama</div>
          <div className="mt-2 text-sm opacity-60">Local models</div>
        </div>
        <div className={cn(box, "border-dashed")}>
          <div className="label-mono">Cloud LLMs</div>
          <div className="mt-2 text-sm opacity-60">Hosted providers</div>
        </div>
      </div>
      <div className="label-mono mt-2 flex flex-wrap gap-x-6 gap-y-2 border-t border-line-dark pt-4 text-graphite-foreground/60 md:col-span-5">
        <span>Host / Ubuntu + Docker Compose</span>
        <span>Access / Tailscale (private)</span>
        <span>Security / permissions & secret handling</span>
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <span className="label-mono self-center text-graphite-foreground/40">
      <span className="hidden md:inline">→</span>
      <span className="md:hidden">↓</span>
    </span>
  );
}
