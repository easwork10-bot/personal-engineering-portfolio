import { useCopy } from "@/i18n/use-copy";
import { useId } from "react";
import "./lab-architecture.css";

type SlabName = "agents" | "models" | "mcp" | "permissions" | "foundation";
type Point = readonly [x: number, y: number];

const labels = {
  agents: { title: "Agents", caption: "", description: "Claude Code and OpenCode" },
  models: { title: "Models", caption: "", description: "Ollama and cloud language models" },
  mcp: { title: "MCP", caption: "Integrations · Tools", description: "Integrations and tools" },
  permissions: { title: "Permissions", caption: "Access control", description: "Access control" },
  foundation: {
    title: "Docker Compose",
    caption: "Host · Services · Network",
    description: "Host, services and network",
  },
} as const;

type SlabPlacement = {
  id: SlabName;
  left: number;
  top: number;
  width: number;
  height: number;
  slant: number;
};

type Box = { left: number; top: number; width: number; height: number };
type Connection = { to: Exclude<SlabName, "foundation">; path: string; socket: Point };

type Layout = {
  viewBox: string;
  brace: string;
  guides: string;
  router: Box;
  slabs: readonly SlabPlacement[];
  connections: readonly Connection[];
};

const wideLayout: Layout = {
  viewBox: "0 0 850 570",
  brace: "M465 46H667L480 313H395L211 568H24L210 293H286Z",
  guides: "M386 123 432 25H768L552 402H842M333 123H98L25 231H107M151 228 9 433H171",
  router: { left: 309, top: 93, width: 245, height: 172 },
  slabs: [
    { id: "agents", left: 45, top: 161, width: 166, height: 90, slant: 42 },
    { id: "models", left: 642, top: 161, width: 160, height: 90, slant: 40 },
    { id: "mcp", left: 166, top: 358, width: 214, height: 78, slant: 43 },
    { id: "permissions", left: 460, top: 358, width: 206, height: 78, slant: 42 },
    { id: "foundation", left: 94, top: 462, width: 600, height: 89, slant: 47 },
  ],
  connections: [
    { to: "agents", path: "M219 207H309", socket: [257, 207] },
    { to: "models", path: "M572 207H688", socket: [632, 207] },
    {
      to: "mcp",
      path: "M431 269v21c0 17-10 25-28 25h-62c-22 0-32 12-32 34v9",
      socket: [309, 353],
    },
    {
      to: "permissions",
      path: "M452 269v21c0 17 10 25 28 25h71c24 0 36 11 36 33v10",
      socket: [587, 353],
    },
  ],
};

const compactLayout: Layout = {
  viewBox: "0 0 430 421",
  brace: "M269 34H403L292 203H242L107 418H12L120 248H157Z",
  guides: "M61 81 111 9H419L372 81M230 109H71L9 203H43M86 203 6 334H117M323 234H422",
  router: { left: 106, top: 105, width: 197, height: 106 },
  slabs: [
    { id: "agents", left: 8, top: 4, width: 148, height: 50, slant: 26 },
    { id: "models", left: 245, top: 4, width: 148, height: 50, slant: 26 },
    { id: "mcp", left: 11, top: 277, width: 160, height: 56, slant: 25 },
    { id: "permissions", left: 234, top: 277, width: 160, height: 56, slant: 25 },
    { id: "foundation", left: 9, top: 356, width: 389, height: 50, slant: 23 },
  ],
  connections: [
    {
      to: "agents",
      path: "M94 55v13c0 11 6 17 16 17h28c12 0 18 6 18 17v3",
      socket: [94, 73],
    },
    {
      to: "models",
      path: "M328 55v13c0 11-7 17-18 17h-27c-13 0-20 6-20 17v3",
      socket: [328, 73],
    },
    {
      to: "mcp",
      path: "M193 213v17c0 11-7 17-20 17h-43c-18 0-27 10-27 24v6",
      socket: [103, 272],
    },
    {
      to: "permissions",
      path: "M214 213v17c0 11 7 17 20 17h64c17 0 26 10 26 24v6",
      socket: [324, 272],
    },
  ],
};

const cream = "#f6e3c8";
const red = "#e51d32";
const outline = "#080e12";
const coords = (points: readonly Point[]) => points.map((point) => point.join(",")).join(" ");
const paint = (id: string, name: string) => `url(#${id}-${name})`;

function ArtMaterials({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-cream`} x2="0.84" y2="1">
        <stop stopColor="#f8ead8" />
        <stop offset=".55" stopColor="#f7e4cb" />
        <stop offset="1" stopColor="#efd8ba" />
      </linearGradient>
      <linearGradient id={`${id}-brace`} x2=".82" y2=".96">
        <stop stopColor="#8b1420" />
        <stop offset=".48" stopColor="#c61728" />
        <stop offset="1" stopColor="#e72337" />
      </linearGradient>
      <linearGradient id={`${id}-red-side`} x2=".84" y2=".8">
        <stop stopColor="#a91626" />
        <stop offset="1" stopColor="#e62539" />
      </linearGradient>
      <pattern id={`${id}-paper`} width="100" height="61" patternUnits="userSpaceOnUse">
        <path
          d="m-12 52 38-35m-24 17 23-16m5 8 16-14m-6 15 11-10m-5 31 18-19m-17 26 31-24m-2 2 18-17m-5 24 16-15M-4 17l16-11m60-5-9 7m22 43 17-15m-13 25 23-19M-6 67l34-27"
          fill="none"
          stroke="#ae8c72"
          strokeWidth=".55"
          opacity=".38"
        />
        <path
          d="m2 55 13-9m9 0 22-15m21-19 17-8m-39 3-10 4m-3 4 3-2m27 34 12-9m17 12-11 11m-40-6 14-9m33-24 13-11"
          fill="none"
          stroke="#957566"
          strokeWidth=".47"
          opacity=".33"
        />
        <path
          d="M7 10h1m9 28h1m18-8h1m14 18h1m3-30h1m13 18h1m20 18h1m7-29h1M40 59h1"
          stroke="#b58d71"
          strokeWidth=".62"
          opacity=".6"
        />
      </pattern>
      <pattern
        id={`${id}-underside`}
        width="7"
        height="17"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(36)"
      >
        <path d="M.6 0v17M4 0v17" stroke="#f5dec2" strokeWidth="1.22" />
        <path d="M2 3v5m4 2v5" stroke="#d2b593" strokeWidth=".66" />
      </pattern>
      <pattern
        id={`${id}-red-hatch`}
        width="8"
        height="12"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(39)"
      >
        <path d="M1.5 0v12M5 2v10" stroke="#4a101a" strokeWidth="1.06" />
        <path d="M3 1v8M7 0v5m0 2v5" stroke="#ff6570" strokeWidth=".6" />
        <path d="M0 9h2M4 4h2" stroke="#160f16" strokeWidth=".6" />
      </pattern>
    </defs>
  );
}

function Slab({
  artId,
  placement,
  compact,
}: {
  artId: string;
  placement: SlabPlacement;
  compact: boolean;
}) {
  const t = useCopy();
  const { id, left, top, width, height, slant } = placement;
  const { title, caption, description } = labels[id];
  const foundation = id === "foundation";
  const depth = compact ? 11 : foundation ? 19 : 15;
  const returnX = compact ? 2 : 4;
  const y = top + height;
  const right = left + width;
  const upperRight = right + slant;
  const middle = left + (width + slant) / 2;
  const topFace = coords([
    [left + slant, top],
    [upperRight, top],
    [right, y],
    [left, y],
  ]);
  const shadowFace = coords([
    [left, y],
    [right, y],
    [upperRight, top],
    [upperRight + returnX, top + depth],
    [right + returnX, y + depth],
    [left + returnX, y + depth],
  ]);
  const titleSize = foundation ? (compact ? 22 : 31) : compact ? 21 : caption ? 25 : 29;
  const titleY = top + height * (caption ? 0.45 : 0.57);
  const slashX = left + width * 0.84;

  return (
    <g
      className="lab-architecture__node"
      data-lab-node={id}
      role="group"
      tabIndex={0}
      aria-label={t(`${t(title)}. ${t(description)}.`)}
    >
      <polygon points={shadowFace} fill="#02070b" opacity=".46" transform="translate(3 5)" />
      <polygon points={shadowFace} fill="#1a1c20" stroke={outline} strokeWidth="2.5" />
      <polygon points={shadowFace} fill={paint(artId, "underside")} />
      <path
        d={`M${left},${y}l${returnX},${depth}H${right + returnX}L${upperRight + returnX},${top + depth}L${upperRight},${top}`}
        fill="none"
        stroke="#f4dfbf"
        strokeWidth="1.2"
      />
      <path
        d={`M${right},${y}l${returnX},${depth}`}
        fill="none"
        stroke="#ead0ae"
        strokeWidth=".85"
      />
      <polygon points={topFace} fill={paint(artId, "cream")} stroke={outline} strokeWidth="2.3" />
      <polygon points={topFace} fill={paint(artId, "paper")} />
      {foundation && !compact && <Slashes x={slashX} y={top + 34} scale={1.3} />}
      <text
        x={middle}
        y={titleY}
        className="lab-architecture__name"
        fontSize={titleSize}
        textAnchor="middle"
      >
        {t(title)}
      </text>
      {caption && (
        <text
          x={middle}
          y={titleY + (compact ? 17 : 23)}
          className="lab-architecture__caption"
          fontSize={compact ? 14 : foundation ? 21 : 18}
          textAnchor="middle"
        >
          {t(caption)}
        </text>
      )}
      <polygon className="lab-architecture__focus" points={topFace} />
    </g>
  );
}

function Slashes({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="#ce1830">
      <path d="M0 20 17 0h17L16 20Zm29 0L46 0h17L45 20Zm29 0L75 0h17L74 20Z" />
    </g>
  );
}

function Router({
  artId,
  placement,
  compact,
}: {
  artId: string;
  placement: Box;
  compact: boolean;
}) {
  const t = useCopy();
  const { left, top, width, height } = placement;
  const right = left + width;
  const bottom = top + height;
  const center = left + width / 2;
  const inset = compact ? 6 : 10;
  const depth = compact ? 19 : 27;
  const side = `M${right},${top}l${depth},${depth}v${height}l-${depth},-${depth}Z`;
  const underside = `M${left},${bottom}H${right}l${depth},${depth}H${left + depth}Z`;
  const face = `M${left + inset},${top}H${right}V${bottom}H${left}V${top + inset}Z`;
  const headlineY = top + (compact ? 53 : 86);

  return (
    <g
      className="lab-architecture__node"
      data-lab-node="router"
      role="group"
      tabIndex={0}
      aria-label={t("OmniRoute. OpenAI-compatible API for local and cloud routing.")}
    >
      <path
        d={`${face}${side}${underside}`}
        fill="#02070b"
        opacity=".5"
        transform="translate(5 7)"
      />
      <path d={side} fill={paint(artId, "red-side")} stroke={outline} strokeWidth="2.35" />
      <path d={underside} fill="#c51e33" stroke={outline} strokeWidth="2.35" />
      <path d={`${side}${underside}`} fill={paint(artId, "red-hatch")} />
      <path
        d={`M${left},${bottom}l${depth},${depth}H${right + depth}V${top + depth}l-${depth},-${depth}`}
        fill="none"
        stroke="#f2b09e"
        strokeWidth="1.1"
      />
      <path d={face} fill={paint(artId, "cream")} stroke={outline} strokeWidth="2.4" />
      <path d={face} fill={paint(artId, "paper")} />
      <Slashes
        x={right - (compact ? 68 : 121)}
        y={top + (compact ? 9 : 17)}
        scale={compact ? 0.59 : 0.96}
      />
      <text
        x={center}
        y={headlineY}
        className="lab-architecture__name"
        fontSize={compact ? 29 : 43}
        textAnchor="middle"
      >
        OmniRoute
      </text>
      <text
        x={center}
        y={headlineY + (compact ? 22 : 33)}
        className="lab-architecture__caption"
        fontSize={compact ? 15 : 20}
        textAnchor="middle"
      >
        <tspan x={center}>{t("OpenAI-compatible API")}</tspan>
        <tspan x={center} dy={compact ? 17 : 22}>
          {t("(local / cloud routing)")}
        </tspan>
      </text>
      <path className="lab-architecture__focus" d={face} />
    </g>
  );
}

function Cable({ connection, compact }: { connection: Connection; compact: boolean }) {
  const { to, path } = connection;
  const width = compact ? 4 : 6;

  return (
    <g data-lab-link={to} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} stroke="#040a10" strokeWidth={width + 6} />
      <path d={path} className="lab-architecture__cable" stroke={cream} strokeWidth={width} />
      <path d={path} stroke="#b7806d" strokeWidth="1" opacity=".44" transform="translate(0 1.25)" />
      <path
        d={path}
        className="lab-architecture__cable-signal"
        stroke={red}
        strokeWidth={width}
        pathLength="100"
        strokeDasharray="9 82 9"
      />
    </g>
  );
}

function ArchitectureArt({ compact = false }: { compact?: boolean }) {
  const t = useCopy();
  const id = useId();
  const layout = compact ? compactLayout : wideLayout;

  return (
    <svg
      className={`lab-architecture__art lab-architecture__art--${compact ? "compact" : "wide"}`}
      viewBox={layout.viewBox}
      role="group"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
    >
      <title id={`${id}-title`}>{t("AI lab architecture")}</title>
      <desc id={`${id}-description`}>
        {t(
          "Coding agents connect to OmniRoute, which routes requests to local and cloud models. MCP integrations and permission controls sit above a Docker Compose foundation.",
        )}
      </desc>
      <ArtMaterials id={id} />
      <g aria-hidden="true">
        <path
          d={layout.guides}
          fill="none"
          stroke="#edd4ba"
          strokeWidth="1.1"
          strokeDasharray="7 4"
          opacity=".7"
        />
        <path d={layout.brace} fill="#270d17" opacity=".52" transform="translate(5 5)" />
        <path d={layout.brace} fill={paint(id, "brace")} stroke="#f0243a" strokeWidth="1.5" />
        <path d={layout.brace} fill={paint(id, "red-hatch")} opacity=".74" />
      </g>
      <Router artId={id} placement={layout.router} compact={compact} />
      <g aria-hidden="true" pointerEvents="none">
        {layout.connections.map((connection) => (
          <Cable key={connection.to} connection={connection} compact={compact} />
        ))}
      </g>
      {layout.slabs.map((placement) => (
        <Slab artId={id} key={placement.id} placement={placement} compact={compact} />
      ))}
      <g aria-hidden="true" pointerEvents="none">
        {layout.connections.map(({ to, socket: [x, y] }) => (
          <g key={to} data-lab-link={to}>
            <circle cx={x} cy={y} r={compact ? 7 : 11} fill="#080f15" />
            <circle
              cx={x}
              cy={y}
              r={compact ? 5.1 : 8}
              className="lab-architecture__socket"
              fill={red}
              stroke={cream}
              strokeWidth={compact ? 1.8 : 2.7}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function LabArchitecture() {
  return (
    <div className="lab-architecture">
      <ArchitectureArt />
      <ArchitectureArt compact />
    </div>
  );
}
