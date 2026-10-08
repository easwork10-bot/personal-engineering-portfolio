import type { CSSProperties } from "react";

/**
 * Engineering Marginalia — decorative technical annotations for outer gutters.
 * Purely additive: aria-hidden, pointer-events none, absolute (no layout impact).
 * Hidden below xl; content sits only at section edges.
 */
type Fragment = {
  lines: string[];
  /** positioning inside the parent section */
  pos: CSSProperties;
  /** connect lines with ↓ arrows */
  chain?: boolean;
  strong?: boolean;
  /** index of a line to mark with a tiny red anchor dot */
  anchor?: number;
  align?: "left" | "right";
};

const VARIANTS: Record<"home" | "snabbprov" | "flyttradar" | "lab", Fragment[]> = {
  home: [
    {
      lines: ["commit", "CI", "lint", "typecheck", "build"],
      chain: true,
      anchor: 0,
      pos: { left: 18, top: "38%" },
    },
    {
      lines: ["GET /api/work", "200 OK", "application/json"],
      pos: { right: 20, top: "18%" },
      align: "right",
    },
    {
      lines: ["async () =>", "  await Promise<T>"],
      strong: true,
      pos: { right: 24, bottom: "14%" },
      align: "right",
    },
  ],
  snabbprov: [
    {
      lines: ["worker", "Redis lock", "provider API", "snapshot", "diff", "notify"],
      chain: true,
      anchor: 1,
      pos: { left: 16, top: "30%" },
    },
    {
      lines: ["request", "CORS", "Zod", "Express", "PostgreSQL"],
      chain: true,
      pos: { right: 18, top: "22%" },
      align: "right",
    },
    {
      lines: ["WHERE id = $1", "AND user_id = $2"],
      strong: true,
      pos: { left: 20, bottom: "8%" },
    },
    {
      lines: ["HttpOnly", "SameSite", "Secure", "bcrypt(12)"],
      pos: { right: 22, bottom: "10%" },
      align: "right",
    },
  ],
  flyttradar: [
    {
      lines: ["source[]", "adapter", "normalize()", "domain model"],
      chain: true,
      anchor: 2,
      pos: { left: 16, top: "28%" },
    },
    {
      lines: ["event", "signal", "score"],
      chain: true,
      pos: { right: 20, top: "24%" },
      align: "right",
    },
    {
      lines: ["lat", "lon", "zoom", "cluster", "MapLibre"],
      pos: { right: 22, bottom: "10%" },
      align: "right",
    },
    { lines: ["REST · OpenAPI · Alembic"], strong: true, pos: { left: 20, bottom: "8%" } },
  ],
  lab: [
    {
      lines: ["Cloudflare Tunnel", "reverse proxy", "Authentik", "container"],
      chain: true,
      anchor: 0,
      pos: { left: 16, top: "28%" },
    },
    {
      lines: ["MCP", "tools[]", "permissions"],
      pos: { right: 20, top: "22%" },
      align: "right",
    },
    { lines: ["localhost:3000", ":443", "healthcheck"], strong: true, pos: { right: 22, bottom: "10%" }, align: "right" },
  ],
};

export function EngineeringMarginalia({ variant }: { variant: keyof typeof VARIANTS }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden select-none overflow-hidden xl:block"
    >
      {VARIANTS[variant].map((f, i) => (
        <div
          key={i}
          className="absolute font-mono text-[10px] leading-[1.5] text-foreground"
          style={{ ...f.pos, opacity: f.strong ? 0.1 : 0.06, textAlign: f.align ?? "left" }}
        >
          {f.lines.map((l, j) => (
            <div key={j}>
              <div
                className={`flex items-center gap-1.5 ${f.align === "right" ? "justify-end" : ""}`}
              >
                {f.anchor === j && (
                  <span className="inline-block size-1 rounded-full bg-primary" style={{ opacity: 6 }} />
                )}
                <span className="whitespace-pre">{l}</span>
              </div>
              {f.chain && j < f.lines.length - 1 && (
                <div
                  className={`my-0.5 flex ${f.align === "right" ? "justify-end pr-1" : "pl-1"}`}
                >
                  <span className="block h-2.5 w-px bg-foreground" />
                </div>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
