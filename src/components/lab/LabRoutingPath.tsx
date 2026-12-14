import { useCopy, useLocale } from "@/i18n/use-copy";
import type { CSSProperties } from "react";
import { AI_LAB } from "@/content/portfolio";
import "./lab-routing-path.css";

type Point = readonly [x: number, y: number];
type Segment = { path: string; red?: boolean };

const wide = { width: 1510, height: 104 };
const compact = { width: 60, height: 390 };

const stages = [
  { area: 0, line: "Local /", node: [142, 24], label: [85, 55], compactX: 21 },
  { area: 1, line: "Coding", node: [352, 20], label: [327, 53], compactX: 34 },
  { area: 3, line: "MCP", node: [570, 35], label: [498, 55], compactX: 18 },
  { area: 2, line: "OpenAI-", node: [777, 28], label: [741, 56], compactX: 32 },
  { area: 5, line: "", node: [1009, 55], label: [974, 77], compactX: 19 },
  { area: 6, line: "Secret", node: [1186, 20], label: [1152, 56], compactX: 35 },
  { area: 8, line: "Multi-agent", node: [1375, 41], label: [1327, 63], compactX: 21 },
] as const;

const swedishStageLines = [
  ["Routning till", "lokala och moln-LLM:er"],
  ["Kodagenter"],
  ["MCP-", "integrationer"],
  ["OpenAI-", "kompatibla API:er"],
  ["Behörigheter"],
  ["Hantering av", "hemligheter"],
  ["Experiment med", "flera agenter"],
] as const;

const horizontalSegments: readonly Segment[] = [
  { path: "M14 44h13c23 0 24-20 50-20h65" },
  { path: "M142 24h16c27 0 23 28 53 28h20" },
  { path: "M231 52h22c26 0 31-42 61-42h14c8 0 13 10 24 10", red: true },
  { path: "M352 20c67 0 107-13 165-13h17c22 0 22 28 36 28" },
  { path: "M570 35c9 5 16 19 42 19h57c27 0 28-26 56-26h52" },
  { path: "M777 28c46 0 83-7 125-7h16c25 0 28 34 49 34h42", red: true },
  { path: "M1009 55h57c26 0 34-35 63-35h57" },
  { path: "M1186 20c35 0 58-6 88-6h5", red: true },
  { path: "M1279 14c22 0 23 27 47 27h49" },
  { path: "M1375 41c43 0 75-7 117-7", red: true },
];

const compactY = (index: number) => 29 + index * 53;
const verticalNodes = stages.map(({ compactX }, index): Point => [compactX, compactY(index)]);
const verticalPoints: readonly Point[] = [[21, 10], ...verticalNodes, [21, 378]];
const verticalSegments = verticalPoints.slice(1).map(([x, y], index): Segment => {
  const [startX, startY] = verticalPoints[index]!;
  const middleY = (startY + y) / 2;

  return {
    path: `M${startX} ${startY}C${startX} ${middleY} ${x} ${middleY} ${x} ${y}`,
    red: [2, 4, 6, 7].includes(index),
  };
});

function RoutingTrace({ vertical = false }: { vertical?: boolean }) {
  const { width, height } = vertical ? compact : wide;
  const segments = vertical ? verticalSegments : horizontalSegments;
  const nodes: readonly Point[] = vertical
    ? [verticalPoints[0]!, ...verticalNodes]
    : [[14, 44], ...stages.map(({ node }) => node)];
  const trace = segments.map(({ path }) => path).join(" ");
  const arrow = vertical ? "M15 371l6 9 6-9-6 3Z" : "M1480 22l21 12-21 12 5-12Z";

  return (
    <svg
      className={`lab-routing-path__trace lab-routing-path__trace--${vertical ? "compact" : "wide"}`}
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path className="lab-routing-path__shadow" d={trace} />
      <path className="lab-routing-path__runner" d={trace} />
      <g className="lab-routing-path__wire">
        {segments.map(({ path, red }) => (
          <path key={path} d={path} className={red ? "lab-routing-path__red" : undefined} />
        ))}
      </g>
      <path className="lab-routing-path__arrow" d={arrow} />
      {nodes.map(([x, y]) => (
        <g key={`${x}:${y}`} transform={`translate(${x} ${y})`}>
          <circle className="lab-routing-path__socket" r={vertical ? 9 : 12} />
          <circle className="lab-routing-path__ring" r={vertical ? 6.6 : 9} />
          <circle className="lab-routing-path__core" r={vertical ? 4.3 : 6} />
        </g>
      ))}
    </svg>
  );
}

export function LabRoutingPath() {
  const t = useCopy();
  const swedish = useLocale() === "sv";
  return (
    <div className="lab-routing-path">
      <div className="lab-routing-path__layout">
        <RoutingTrace />
        <RoutingTrace vertical />
        <ol
          className="lab-routing-path__stages"
          role="list"
          aria-label={t("AI lab routing pathway")}
        >
          {stages.map(({ area, line, label: [x, y] }, index) => {
            const title = AI_LAB.areas[area] ?? "";
            const [first, second] = swedish
              ? swedishStageLines[index]!
              : line
                ? [title.slice(0, line.length), title.slice(line.length)]
                : [title];

            return (
              <li
                key={title}
                className="lab-routing-path__stage"
                style={
                  {
                    "--stage-x": `${(x * 100) / wide.width}%`,
                    "--stage-y": `${(y * 100) / wide.height}%`,
                    "--stage-compact-y": `${(compactY(index) * 100) / compact.height}%`,
                  } as CSSProperties
                }
              >
                {t(first)}
                {second && <span>{second}</span>}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
