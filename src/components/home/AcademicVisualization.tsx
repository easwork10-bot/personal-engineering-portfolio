import { useCopy } from "@/i18n/use-copy";
import { useId, useState, type PointerEvent } from "react";
import { AcademicSymbolicMarks } from "./AcademicSymbolicMarks";
import { observations, symbolicObservations, type Observation } from "./academic-observations";
import {
  arrowTip,
  atLevel,
  diagramHeight,
  diagramWidth,
  project,
  screenPath,
  svgNumber,
  symbolicLevel,
  viewLevel,
  type PlanePoint,
} from "./academic-visualization-geometry";

const vectorLevel = 254;
const axisLevel = vectorLevel + 33;
const ink = "#273644";
const red = "#e8202c";
const blue = "#46688d";
const displacementColors = { positive: "#cb1524", negative: "#1b4674" };

const callouts = [
  {
    layer: "view",
    label: "2D VIEW",
    start: [588, 194],
    end: [622, 139],
    x: 622,
    y: 124,
    width: 103,
  },
  {
    layer: "symbolic",
    label: "2D SYMBOLIC",
    start: [593, 326],
    end: [622, 295],
    x: 622,
    y: 280,
    width: 140,
  },
  {
    layer: "vector",
    label: "3D VECTOR",
    start: [595, 476],
    end: [638, 429],
    x: 638,
    y: 414,
    width: 124,
  },
] as const;

type Layer = (typeof callouts)[number]["layer"];

// The array order is also the order in which SVG planes are painted.
const layers = ["vector", "symbolic", "view"] as const satisfies readonly Layer[];

function planeVisibility(layer: Layer, selected: Layer | null) {
  if (selected === null || layer === selected) return undefined;
  const depth = layers.indexOf(layer) - layers.indexOf(selected);
  return depth < 0 ? "context" : depth === 1 ? "through" : "far";
}

const footprint: readonly PlanePoint[] = [
  [0, 0],
  [1, 0],
  [1, 1],
  [0, 1],
];

const reliefField = [
  { at: [0.29, 0.27], radius: [0.35, 0.39], weight: -0.51 },
  { at: [0.8, 0.7], radius: [0.31, 0.26], weight: -0.48 },
  { at: [0.28, 0.83], radius: [0.23, 0.19], weight: -0.38 },
  { at: [0.08, 0.53], radius: [0.246, 0.292], weight: 0.56 },
  { at: [0.52, 0.77], radius: [0.265, 0.294], weight: 0.63 },
] satisfies { at: PlanePoint; radius: PlanePoint; weight: number }[];

const axisOrigin = project([0, 1], axisLevel);
const axisXEnd = project([0.9, 1], axisLevel);
const axisYEnd = project([0, -0.24], axisLevel);
const axisZBase = project([0, -0.16], axisLevel);
const axisZEnd = project([0, -0.16], axisLevel, 366);

function sampleHeight([u, v]: PlanePoint) {
  const amplitude = reliefField.reduce((value, { at, radius, weight }) => {
    const distanceSquared = ((u - at[0]) / radius[0]) ** 2 + ((v - at[1]) / radius[1]) ** 2;

    return value + weight * Math.exp(-2.2 * distanceSquared);
  }, 0.49);

  return 7 + 49 * Math.max(0.05, Math.min(1, amplitude));
}

function Grid({
  level,
  density,
  opacity = 0.4,
}: {
  level: number;
  density: number;
  opacity?: number;
}) {
  return (
    <g className="academic-visualization__grid" fill="none" stroke="#b3a6a1" strokeWidth="0.65">
      <g opacity={opacity}>
        {Array.from({ length: density - 1 }, (_, i) => {
          const t = (i + 1) / density;

          return (
            <g key={i}>
              <polyline
                points={atLevel(
                  [
                    [t, 0],
                    [t, 1],
                  ],
                  level,
                )}
              />
              <polyline
                points={atLevel(
                  [
                    [0, t],
                    [1, t],
                  ],
                  level,
                )}
              />
            </g>
          );
        })}
      </g>
    </g>
  );
}

function Plane({
  level,
  light = false,
  outlined = false,
}: {
  level: number;
  light?: boolean;
  outlined?: boolean;
}) {
  const thickness = outlined ? 4 : light ? 2 : 3;

  return (
    <g strokeLinejoin="round">
      <polygon
        className="academic-visualization__face academic-visualization__edge"
        points={atLevel(footprint, level + thickness)}
        fill={light ? "#e8ded8" : "#ded9d6"}
        stroke={light ? "#a49e9d" : ink}
        strokeWidth={light ? 0.65 : 1.15}
      />
      <polygon
        className="academic-visualization__face academic-visualization__edge"
        points={atLevel(footprint, level)}
        fill="#fdf9f5"
        stroke={outlined ? displacementColors.negative : light ? "#c4bfbd" : "#c2c6c6"}
        strokeWidth={outlined ? 1.65 : light ? 0.8 : 1.1}
      />
      <polyline
        className="academic-visualization__edge"
        points={atLevel(
          [
            [0, 0],
            [0, 1],
            [1, 1],
          ],
          level,
        )}
        fill="none"
        stroke={outlined ? displacementColors.negative : light ? "#556473" : ink}
        strokeWidth={light ? 1 : 1.2}
      />
    </g>
  );
}

function XYDisplacement({ id, originalXY, transformedXY }: Observation) {
  const start = project(originalXY, viewLevel);
  const end = project(transformedXY, viewLevel);
  const color =
    transformedXY[0] > originalXY[0] ? displacementColors.positive : displacementColors.negative;

  return (
    <g data-academic-view-observation={id}>
      <path
        d={`M${screenPath([start, end])}`}
        fill="none"
        stroke={color}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <polygon points={arrowTip(start, end, 6, 2.9)} fill={color} />
      <circle
        className="academic-visualization__arrow-origin"
        cx={svgNumber(start[0])}
        cy={svgNumber(start[1])}
        r="2.7"
        fill={color}
      />
    </g>
  );
}

function ViewPlane() {
  return (
    <g>
      <g className="academic-visualization__material">
        <Plane level={viewLevel} />
      </g>
      <Grid level={viewLevel} density={11} opacity={0.27} />
      <g className="academic-visualization__symbols academic-visualization__xy-field">
        {observations.map((observation) => (
          <XYDisplacement key={observation.id} {...observation} />
        ))}
      </g>
    </g>
  );
}

function surfaceRelief(at: PlanePoint) {
  const [u, v] = at;
  const envelope = Math.sin(Math.PI * u) * Math.sin(Math.PI * v);
  const ripples = 4.5 * Math.sin(u * 13.1 + v * 5.7) + 3.7 * Math.cos(v * 12.5 - u * 5.6);

  return 4 + envelope * (10 + ripples + (sampleHeight(at) - 26) * 0.24);
}

function lowerSurface(at: PlanePoint) {
  return project(at, vectorLevel, surfaceRelief(at));
}

const meshInset = 0.037;
const meshSteps = Array.from({ length: 27 }, (_, i) => meshInset + (i / 26) * (1 - 2 * meshInset));
const crossSections = meshSteps.map((t) => ({
  along: screenPath(meshSteps.map((s) => lowerSurface([t, s]))),
  across: screenPath(meshSteps.map((s) => lowerSurface([s, t]))),
}));

function LowerMesh({ id }: { id: string }) {
  return (
    <g fill="none" strokeWidth=".53">
      <g stroke={`url(#${id}-mesh)`}>
        {crossSections.map(({ along, across }) => (
          <g key={along}>
            <polyline points={along} />
            <polyline points={across} />
          </g>
        ))}
      </g>
      <g stroke="#a58e89" opacity=".32">
        {meshSteps
          .filter((_, index) => index % 3 === 0)
          .map((t) => {
            const front: PlanePoint = [t, 1 - meshInset];
            const left: PlanePoint = [meshInset, t];

            return (
              <path
                key={t}
                d={`M${screenPath([project(front, vectorLevel), lowerSurface(front)])} M${screenPath([project(left, vectorLevel), lowerSurface(left)])}`}
              />
            );
          })}
      </g>
    </g>
  );
}

type SpatialSample = {
  at: PlanePoint;
  lean: PlanePoint;
  height: number;
  color: string;
  softness: number;
  minor: boolean;
};

const vectorPalette = ["#253a50", "#4c6781", "#315372", "#6b7586", "#20303d"];
const redVectors = [
  { at: [0.29, 0.27], lean: [0.005, -0.004], height: 47 },
  { at: [0.19, 0.79], lean: [0.002, -0.002], height: 53 },
  { at: [0.58, 0.88], lean: [0.006, -0.004], height: 52 },
] satisfies { at: PlanePoint; lean: PlanePoint; height: number }[];

const spatialSamples: SpatialSample[] = [
  ...Array.from({ length: 14 * 13 }, (_, i) => {
    const column = i % 14;
    const row = Math.floor(i / 14);
    const at: PlanePoint = [
      0.07 + column * 0.0655 + Math.sin(i * 2.83) * 0.024,
      0.079 + row * 0.0712 + Math.cos(i * 1.83 + column * 0.39) * 0.025,
    ];
    const phase = row * 1.73 + column * 2.89;
    const scale = 0.38 + 0.54 * (0.5 + 0.5 * Math.sin(phase + 0.9));

    return {
      at,
      lean: [Math.sin(phase * 1.23) * 0.007, Math.cos(phase) * 0.005] as const,
      height: 5 + sampleHeight(at) * scale + (i % 17 === 0 ? 13 : 0),
      color: vectorPalette[(i + row * 3) % vectorPalette.length] ?? ink,
      softness: 0.56 + 0.38 * (0.5 + 0.5 * Math.cos(phase * 0.53)),
      minor: Math.cos(i * 5 + row * 1.8) > 0.77,
    };
  }).filter(
    ({ at }) =>
      !redVectors.some(
        ({ at: center }) => Math.hypot(at[0] - center[0], at[1] - center[1]) < 0.052,
      ),
  ),
  ...redVectors.map((sample) => ({ ...sample, color: red, softness: 1, minor: false })),
].sort((a, b) => lowerSurface(a.at)[1] - lowerSurface(b.at)[1]);

function SpatialVector({ at, lean, color, height, softness, minor }: SpatialSample) {
  const point = lowerSurface(at);
  const tip = project([at[0] + lean[0], at[1] + lean[1]], vectorLevel, surfaceRelief(at) + height);
  const [x, y] = point;
  const [tipX, tipY] = tip;
  const emphasized = color === red;

  if (minor) {
    return (
      <g fill={color} opacity={svgNumber(softness * 0.6)}>
        <circle cx={svgNumber(x)} cy={svgNumber(y)} r=".9" />
        {height > 24 && (
          <circle cx={svgNumber((x + tipX) / 2)} cy={svgNumber((y + tipY) / 2)} r=".72" />
        )}
      </g>
    );
  }

  return (
    <g opacity={svgNumber(softness)}>
      <path
        d={`M${screenPath([point, tip])}`}
        fill="none"
        stroke={color}
        strokeWidth={emphasized ? 2.45 : height > 32 ? 1.3 : 0.92}
      />
      {emphasized ? (
        <circle
          cx={svgNumber(tipX)}
          cy={svgNumber(tipY)}
          r="3.35"
          fill={color}
          stroke="#9f2029"
          strokeWidth=".75"
        />
      ) : (
        <polygon points={arrowTip(point, tip, height > 30 ? 3.6 : 2.6, 1.1)} fill={color} />
      )}
      <circle
        cx={svgNumber(x)}
        cy={svgNumber(y)}
        r={emphasized ? 1.9 : 0.85}
        fill={color}
        opacity=".72"
      />
    </g>
  );
}

function VectorPlane({ id }: { id: string }) {
  return (
    <g>
      <g className="academic-visualization__material">
        <polygon points={atLevel(footprint, vectorLevel + 22)} fill="#d4c2b6" opacity=".17" />
        <polygon points={atLevel(footprint, vectorLevel + 13)} fill="#dfcec2" opacity=".25" />
        <Plane level={vectorLevel} light />
      </g>
      <Grid level={vectorLevel} density={19} opacity={0.18} />
      <g className="academic-visualization__vectors">
        <LowerMesh id={id} />
        {spatialSamples.map((sample) => (
          <SpatialVector key={sample.at.join()} {...sample} />
        ))}
      </g>
    </g>
  );
}

function DiagramDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-guide-arc`} x1="365" x2="652" gradientUnits="userSpaceOnUse">
        <stop stopColor={red} stopOpacity="0" />
        <stop offset=".19" stopColor={red} stopOpacity=".14" />
        <stop offset=".42" stopColor={red} />
        <stop offset=".88" stopColor={red} />
        <stop offset="1" stopColor={red} stopOpacity=".3" />
      </linearGradient>
      <linearGradient
        id={`${id}-mesh`}
        x1="0"
        y1="395"
        x2="0"
        y2="623"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#756d77" stopOpacity=".12" />
        <stop offset=".43" stopColor="#756d77" stopOpacity=".43" />
        <stop offset=".76" stopColor="#82747b" stopOpacity=".47" />
        <stop offset="1" stopColor="#a78a80" stopOpacity=".38" />
      </linearGradient>
      {(
        [
          ["x", axisXEnd],
          ["y", axisYEnd],
        ] as const
      ).map(([axis, [x, y]]) => (
        <linearGradient
          id={`${id}-axis-${axis}`}
          key={axis}
          x1={axisOrigin[0]}
          y1={axisOrigin[1]}
          x2={x}
          y2={y}
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#617686" stopOpacity=".32" />
          <stop offset=".27" stopColor="#495d6e" stopOpacity=".46" />
          <stop offset=".72" stopColor="#283744" stopOpacity=".86" />
          <stop offset="1" stopColor="#171d25" />
        </linearGradient>
      ))}
      <marker
        id={`${id}-arrow`}
        viewBox="0 0 10 8"
        markerWidth="7"
        markerHeight="6"
        refX="8"
        refY="4"
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path d="M0 0 10 4 0 8z" fill="#171d25" />
      </marker>
    </defs>
  );
}

function SpatialGuides({ id }: { id: string }) {
  const lowerCorner = project([0, 0], vectorLevel);
  const frontCorner = project([0, 1], vectorLevel);

  return (
    <g>
      <path
        d="M365 97 C447-35 603-26 652 114"
        fill="none"
        stroke={`url(#${id}-guide-arc)`}
        strokeWidth="1.35"
        strokeDasharray="1.5 7"
        strokeLinecap="round"
      />
      <g stroke="#61717e" strokeWidth="1" strokeDasharray="4 4" fill="none">
        <path d="M118 184V540 M566 132V500 M393 113V295" />
        <path
          d={`M${screenPath([axisZBase, lowerCorner])} M${screenPath([frontCorner, axisOrigin])} M${axisZBase[0]},397 115,360`}
          opacity=".47"
        />
      </g>
      <path
        d="m118 184 96-50m-96 238v86m454-28v28"
        fill="none"
        stroke={red}
        strokeWidth=".85"
        opacity=".74"
      />
      <g fill="none" strokeWidth="1.3" markerEnd={`url(#${id}-arrow)`}>
        <path d={`M${screenPath([axisZBase, axisZEnd])}`} stroke="#262d36" />
        <path d={`M${screenPath([axisOrigin, axisXEnd])}`} stroke={`url(#${id}-axis-x)`} />
        <path d={`M${screenPath([axisOrigin, axisYEnd])}`} stroke={`url(#${id}-axis-y)`} />
      </g>
      <g
        fill="#171d25"
        className="academic-visualization__axis-labels"
        fontFamily="var(--font-mono)"
        fontWeight="600"
        fontSize="17"
      >
        <text x={axisZEnd[0] - 5} y={axisZEnd[1] - 11}>
          Z
        </text>
        <text x={axisYEnd[0] - 21} y={axisYEnd[1] + 15}>
          Y
        </text>
        <text x={axisXEnd[0] + 12} y={axisXEnd[1] + 6}>
          X
        </text>
        <circle cx={axisZBase[0]} cy={axisZBase[1]} r="2" />
        <circle cx={axisOrigin[0]} cy={axisOrigin[1]} r="1.8" fill={blue} />
      </g>
      <g fill={red}>
        <rect x="114" y="180" width="8" height="8" rx="1" />
        <rect x={axisZBase[0] - 4} y="393" width="8" height="8" rx="1" />
        <path d={`M${axisZBase[0] - 8} 272h16m-8-8v16`} stroke={red} strokeWidth="1.2" />
        <circle cx="566" cy="132" r="1.65" />
      </g>
    </g>
  );
}

function DiagramCallouts({ selected, hovered }: { selected: Layer | null; hovered: Layer | null }) {
  const t = useCopy();
  return (
    <g>
      <g fill={red}>
        <rect x="115" y="442" width="6" height="8" rx="1" />
        <rect x="563" y="407" width="5" height="5" rx="1" />
        <path d="m326 690 37 14 36-19" fill="none" stroke={red} strokeWidth="2.5" />
        {Array.from({ length: 15 }, (_, i) => (
          <circle key={i} cx={85 + (i % 5) * 12} cy={651 + Math.floor(i / 5) * 11} r="1" />
        ))}
      </g>
      {callouts.map(({ layer, label, start, end, x, y, width }, i) => (
        <g
          key={layer}
          className="academic-visualization__callout"
          data-emphasis={selected === layer ? "selected" : hovered === layer ? "hover" : undefined}
        >
          <path
            d={`M${start.join(",")} ${end.join(",")}`}
            fill="none"
            stroke="#344653"
            strokeWidth="1.15"
          />
          <circle cx={start[0]} cy={start[1]} r="2" fill="#293846" />
          <rect
            x={x}
            y={y}
            width={width}
            height="32"
            rx="5"
            fill="#fdf9f6"
            stroke={i === 1 ? "#a4aaac" : "#344653"}
            strokeWidth="1.1"
          />
          <text
            className="academic-visualization__callout-label"
            x={x + width / 2}
            y={y + 21}
            textAnchor="middle"
            fill="#1a2127"
            fontFamily="var(--font-mono)"
            fontSize="15"
            fontWeight="600"
          >
            {t(label)}
          </text>
        </g>
      ))}
      <g transform="translate(671 455)" fill="none" stroke="#536978" strokeWidth="1">
        <path d="m0 8 16-8 16 8v19l-16 8-16-8zM0 8l16 8 16-8M16 16v19" />
        <path d="m16 0 16 8v19" stroke={red} />
      </g>
    </g>
  );
}

export function AcademicVisualization() {
  const t = useCopy();
  const id = useId();
  const [selected, setSelected] = useState<Layer | null>(null);
  const [hovered, setHovered] = useState<Layer | null>(null);
  const [hoveredObservation, setHoveredObservation] = useState<string | null>(null);
  const [focusedObservation, setFocusedObservation] = useState<string | null>(null);
  const [pinnedObservation, setPinnedObservation] = useState<string | null>(null);
  const activeObservation = hoveredObservation ?? focusedObservation ?? pinnedObservation;

  function toggle(layer: Layer) {
    setSelected((current) => (current === layer ? null : layer));
    setHoveredObservation(null);
    setFocusedObservation(null);
    setPinnedObservation(null);
  }

  const preview = (layer: Layer, event: PointerEvent) => {
    if (event.pointerType === "mouse") setHovered(layer);
  };
  const endPreview = () => setHovered(null);
  const planes = {
    vector: { level: vectorLevel, content: <VectorPlane id={id} /> },
    symbolic: {
      level: symbolicLevel,
      content: (
        <g>
          <g className="academic-visualization__material">
            <Plane level={symbolicLevel} light outlined />
          </g>
          <Grid level={symbolicLevel} density={11} opacity={0.29} />
          <AcademicSymbolicMarks
            activeObservation={activeObservation}
            interacting={activeObservation !== null}
          />
        </g>
      ),
    },
    view: { level: viewLevel, content: <ViewPlane /> },
  };

  return (
    <div className="academic-visualization__frame">
      <svg
        className="academic-visualization"
        viewBox={`0 0 ${diagramWidth} ${diagramHeight}`}
        width={diagramWidth}
        height={diagramHeight}
        role="img"
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-description`}
        focusable="false"
      >
        <title id={`${id}-title`}>{t("Three ways to visualize coordinate uncertainty")}</title>
        <desc id={`${id}-description`}>
          {t(
            "The top plane shows XY displacement arrows with a dot at each starting position. Red means positive X displacement and navy means negative X displacement. Four of the same observations appear on the middle plane. Filled blue dots mark original XY positions and red rings mark transformed positions. Dotted guides link original positions to signed Z deviations from a fixed zero reference beginning at the plane origin. The bottom plane shows spatial vectors. All values are schematic.",
          )}
        </desc>
        <DiagramDefs id={id} />
        <SpatialGuides id={id} />
        {layers.map((layer) => {
          const { level, content } = planes[layer];
          const points = atLevel(footprint, level);
          return (
            <g
              key={layer}
              className="academic-visualization__plane"
              data-academic-layer={layer}
              data-emphasis={
                selected === layer ? "selected" : hovered === layer ? "hover" : undefined
              }
              data-visibility={planeVisibility(layer, selected)}
            >
              {content}
              <polygon
                points={points}
                className="academic-visualization__surface"
                data-academic-surface={layer}
                fill="transparent"
                aria-hidden="true"
                onClick={() => toggle(layer)}
                onPointerEnter={(event) => preview(layer, event)}
                onPointerLeave={endPreview}
                onPointerCancel={endPreview}
              />
            </g>
          );
        })}
        <DiagramCallouts selected={selected} hovered={hovered} />
      </svg>
      {callouts.map(({ layer, label, x, y, width }) => (
        <button
          key={layer}
          type="button"
          className="academic-visualization__control"
          data-academic-control={layer}
          style={{
            left: `${(100 * (x + width / 2)) / diagramWidth}%`,
            top: `${(100 * (y + 16)) / diagramHeight}%`,
            width: `${(100 * width) / diagramWidth}%`,
          }}
          aria-label={t(label)}
          aria-pressed={selected === layer}
          onClick={() => toggle(layer)}
          onPointerEnter={(event) => preview(layer, event)}
          onPointerLeave={endPreview}
          onPointerCancel={endPreview}
        />
      ))}
      {selected === "symbolic" &&
        symbolicObservations.map(({ id, originalXY, transformedXY, zDeviation }) => {
          const [x, y] = project(originalXY, symbolicLevel);
          const [endX, endY] = project(transformedXY, symbolicLevel);
          const sign = zDeviation > 0 ? "positive" : zDeviation < 0 ? "negative" : "zero";

          return (
            <button
              key={id}
              type="button"
              className="academic-visualization__observation-control"
              data-academic-observation-control={id}
              style={{
                left: `${(50 * (x + endX)) / diagramWidth}%`,
                top: `${(50 * (y + endY)) / diagramHeight}%`,
                width: `${(100 * (Math.abs(endX - x) + 13)) / diagramWidth}%`,
                height: `${(100 * (Math.abs(endY - y) + 13)) / diagramHeight}%`,
              }}
              aria-label={t("Observation {id}, {sign} Z deviation", { id, sign: t(sign) })}
              aria-pressed={pinnedObservation === id}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setHoveredObservation(id);
              }}
              onPointerLeave={() => setHoveredObservation(null)}
              onPointerCancel={() => setHoveredObservation(null)}
              onFocus={(event) => {
                if (!event.currentTarget.matches(":focus-visible")) return;
                setHoveredObservation(null);
                setFocusedObservation(id);
              }}
              onBlur={() => setFocusedObservation(null)}
              onClick={() => setPinnedObservation((previous) => (previous === id ? null : id))}
            />
          );
        })}
    </div>
  );
}
