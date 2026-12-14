import { useCopy } from "@/i18n/use-copy";
import { useId } from "react";

type Point = readonly [x: number, y: number];
type Surface = (u: number, v: number) => Point;
type Corners = readonly [Point, Point, Point, Point];

const referenceCorners: Corners = [
  [68, 386],
  [521, 462],
  [799, 310],
  [346, 234],
];
const transformedCorners: Corners = [
  [228, 235],
  [582, 288],
  [799, 100],
  [504, 90],
];
const samples = 24;
const topRed = "#ee1026";
const graphite = "#30363a";

function interpolate(from: number, to: number, t: number) {
  return from + (to - from) * t;
}

function project(corners: Corners, u: number, v: number): Point {
  const [nearLeft, nearRight, farRight, farLeft] = corners;
  return [
    interpolate(
      interpolate(nearLeft[0], nearRight[0], u),
      interpolate(farLeft[0], farRight[0], u),
      v,
    ),
    interpolate(
      interpolate(nearLeft[1], nearRight[1], u),
      interpolate(farLeft[1], farRight[1], u),
      v,
    ),
  ];
}

const referencePlane: Surface = (u, v) => project(referenceCorners, u, v);

const transformedPlane: Surface = (u, v) => {
  const [x, y] = project(transformedCorners, u, v);
  const crossSection = Math.sin(Math.PI * u);
  const alongSection = Math.sin(Math.PI * v);
  const frontEdgeWave = -11 * Math.sin(2 * Math.PI * u) * (1 - v) ** 2;
  const farEdgeSag = 34 * crossSection * v * v;
  const sideSag = 26 * alongSection ** 1.55 * (1 - 0.46 * crossSection);
  const centerLift = 9 * crossSection * alongSection;
  return [x, y + frontEdgeWave + farEdgeSag + sideSag - centerLift];
};

// Each intermediate sheet shows a portion of the change between the same two grids.
function intermediatePlane(progress: number): Surface {
  return (u, v) => {
    const [baseX, baseY] = referencePlane(u, v);
    const [topX, topY] = transformedPlane(u, v);
    return [interpolate(baseX, topX, progress), interpolate(baseY, topY, progress)];
  };
}

function pathPoints(sample: (progress: number) => Point) {
  return Array.from({ length: samples + 1 }, (_, index) => sample(index / samples));
}

function svgPath(points: readonly Point[], close = false) {
  return (
    points
      .map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`)
      .join("") + (close ? "Z" : "")
  );
}

function mesh(surface: Surface) {
  const boundary = svgPath(
    [
      ...pathPoints((u) => surface(u, 0)),
      ...pathPoints((v) => surface(1, v)).slice(1),
      ...pathPoints((u) => surface(1 - u, 1)).slice(1),
      ...pathPoints((v) => surface(0, 1 - v)).slice(1, -1),
    ],
    true,
  );
  // The 12 × 8 grid shares its intersection samples in both directions.
  const horizontal = Array.from({ length: 7 }, (_, index) =>
    svgPath(pathPoints((u) => surface(u, (index + 1) / 8))),
  ).join("");
  const vertical = Array.from({ length: 11 }, (_, index) =>
    svgPath(pathPoints((v) => surface((index + 1) / 12, v))),
  ).join("");
  return { boundary, interior: horizontal + vertical };
}

const meshes = {
  reference: mesh(referencePlane),
  first: mesh(intermediatePlane(0.37)),
  second: mesh(intermediatePlane(0.66)),
  transformed: mesh(transformedPlane),
};

const referenceTarget = referencePlane(0.29, 0.26);
const transformedTarget = transformedPlane(0.47, 0.57);
const frontAnchor = referencePlane(0.68, 0);
const anchorPoints = [
  ...referenceCorners.slice(0, 3),
  ...transformedCorners,
  frontAnchor,
  [93, 267],
] as const;

function SurfaceMesh({
  shape,
  fill,
  outline,
  grid,
  outlineWidth,
}: {
  shape: (typeof meshes)["reference"];
  fill: string;
  outline: string;
  grid: string;
  outlineWidth: number;
}) {
  return (
    <g strokeLinejoin="round">
      <path d={shape.boundary} fill={fill} />
      <path d={shape.interior} fill="none" stroke={grid} strokeWidth=".72" />
      <path d={shape.boundary} fill="none" stroke={outline} strokeWidth={outlineWidth} />
    </g>
  );
}

export function AcademicDeviationDiagram() {
  const t = useCopy();
  const id = useId();
  const paper = `${id}-reference-paper`;
  const redSurface = `${id}-transformed-surface`;
  const castShadow = `${id}-cast-shadow`;
  const redExtension = `${id}-mesh-extension`;
  const arrowhead = `${id}-red-arrow`;
  const measurementArrowhead = `${id}-measurement-arrow`;
  const panelEdge = `${id}-plate`;
  const origin = { x: referenceTarget[0], y: referenceTarget[1] };
  const destination = { x: transformedTarget[0], y: transformedTarget[1] };
  const arrow = `M${origin.x} ${origin.y - 17}C${origin.x + 20} 255 349 202 ${destination.x - 28} ${destination.y + 2}`;
  const plate =
    "M143 47H386Q394 47 389 55L372 84Q369 90 360 90H125Q115 90 119 81L133 55Q137 47 143 47Z";

  return (
    <svg
      viewBox="0 0 860 530"
      width="860"
      height="530"
      role="img"
      aria-labelledby={`${id}-title ${id}-description`}
    >
      <title id={`${id}-title`}>{t("Coordinate transformation deviation")}</title>
      <desc id={`${id}-description`}>
        {t(
          "A schematic shows a curved red grid above a reference plane and two intermediate grids. A dashed red arrow connects the reference point to its transformed position.",
        )}
      </desc>
      <defs>
        <linearGradient id={paper} x1="0" x2=".2" y1="1" y2="0">
          <stop stopColor="#fffdf9" />
          <stop offset="1" stopColor="#e8e5e1" stopOpacity=".82" />
        </linearGradient>
        <linearGradient id={redSurface} x1="0" x2="1" y1="1" y2="0">
          <stop stopColor="#fff5f1" stopOpacity=".91" />
          <stop offset=".47" stopColor="#ffdedb" stopOpacity=".76" />
          <stop offset=".86" stopColor="#ffc1c5" stopOpacity=".65" />
          <stop offset="1" stopColor="#ffe6e1" stopOpacity=".8" />
        </linearGradient>
        <linearGradient id={redExtension}>
          <stop stopColor={topRed} stopOpacity="0" />
          <stop offset="1" stopColor={topRed} />
        </linearGradient>
        <linearGradient id={panelEdge} x1="0" x2=".12" y1="0" y2="1">
          <stop stopColor="#fffcf8" />
          <stop offset="1" stopColor="#f8f2ef" />
        </linearGradient>
        <filter id={castShadow} x="-12%" y="-35%" width="124%" height="170%">
          <feGaussianBlur stdDeviation="11" />
        </filter>
        <marker
          id={arrowhead}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path d="M0 0 10 5 0 10l2-5Z" fill={topRed} />
        </marker>
        <marker
          id={measurementArrowhead}
          viewBox="0 0 8 8"
          refX="6"
          refY="4"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0 8 4 0 8l2.5-4Z" fill="#535a5e" />
        </marker>
      </defs>

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M131 273C227 214 315 149 411 164M209 285a270 220 0 0 1 475-169M241 424c44 79 280 75 440 17 49-18 92-50 91-89"
          stroke="#929ba0"
          strokeDasharray="4 3.5"
          opacity=".58"
        />
        <path d="M481 0v136M777 349h-22M772 343v12" stroke="#a6a2a0" opacity=".53" />
        <path d="M14 49h26M27 36v26" stroke={graphite} strokeWidth="1.5" />
        <path d="M111 156h23M122 145v22" stroke="#9aa2a6" strokeWidth="1.15" />
        <path d="M40 151v-43h42M811 470h40v-37" stroke={topRed} strokeWidth="2.2" />
        <path d="M840 385h19M850 375v20" stroke="#ef6774" />
        <path d="M639 497h80" stroke="#ef8490" />
      </g>

      <g>
        <path d={plate} transform="translate(4 9)" fill="#bd6b70" opacity=".14" />
        <path d={plate} fill={`url(#${panelEdge})`} stroke="#34373b" strokeWidth="1.2" />
        <path d="M352 56h7l-8 11h-7Zm-10 16h7l-8 11h-7Z" fill="#fa5969" />
        <path d="M362 56h8l-8 11h-8Zm-10 16h8l-8 11h-8Z" fill="#ec142b" />
        <path d="M373 56h9l-8 11h-9Zm-10 16h9l-8 11h-9Z" fill="#d70922" />
      </g>

      <path
        d={meshes.reference.boundary}
        transform="translate(0 13)"
        fill="#544641"
        opacity=".16"
        filter={`url(#${castShadow})`}
      />
      <SurfaceMesh
        shape={meshes.reference}
        fill={`url(#${paper})`}
        grid="#a8adb0"
        outline={graphite}
        outlineWidth={1.7}
      />
      <g fill="none" stroke="#687175" strokeWidth="1" strokeDasharray="4 4">
        <path d="M68 386v70m0-10h119M93 267v119M228 235v76M799 100v210M582 288v218" />
        <path d={`M${frontAnchor[0]} ${frontAnchor[1]}V507`} />
        <path d={`M${frontAnchor[0]} ${frontAnchor[1]} ${destination.x} 345V${destination.y}`} />
      </g>

      <SurfaceMesh
        shape={meshes.first}
        fill="#fcf8f4a8"
        grid="#b5b1b17a"
        outline="#aeb0b1"
        outlineWidth={0.9}
      />
      <SurfaceMesh
        shape={meshes.second}
        fill="#efdcd8a1"
        grid="#c1a9a968"
        outline="#b1a6a5"
        outlineWidth={0.9}
      />
      <path
        d="M93 275C141 273 185 242 228 235M105 317C144 321 185 313 229 311"
        fill="none"
        stroke={`url(#${redExtension})`}
        strokeWidth="1"
        opacity=".72"
      />
      <SurfaceMesh
        shape={meshes.transformed}
        fill={`url(#${redSurface})`}
        grid="#ef8790"
        outline={topRed}
        outlineWidth={1.55}
      />

      <g fill="none" stroke="#535a5e" strokeWidth="1">
        <path d="M826 145h19M826 239h19" />
        <path
          d="M835 148v88"
          markerStart={`url(#${measurementArrowhead})`}
          markerEnd={`url(#${measurementArrowhead})`}
        />
        <path
          d={`M${frontAnchor[0] + 3} 498H579`}
          markerStart={`url(#${measurementArrowhead})`}
          markerEnd={`url(#${measurementArrowhead})`}
        />
      </g>

      <path d={arrow} fill="none" stroke="#fff9f5" strokeWidth="6.2" />
      <path
        d={arrow}
        fill="none"
        stroke={topRed}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeDasharray="10 6"
        markerEnd={`url(#${arrowhead})`}
      />
      <g transform={`translate(${origin.x} ${origin.y}) skewX(-16)`}>
        <ellipse rx="34" ry="19" fill="#fffdfa" stroke="#92989a" strokeWidth="1.05" />
        <path d="M-3-11H3V-3H14V3H3V11H-3V3H-14V-3H-3Z" fill={graphite} />
      </g>
      <g transform={`translate(${destination.x} ${destination.y}) skewX(-16)`}>
        <path
          d="M-37-19v-9h9m56 0h9v9m0 29v9h-9m-56 0h-9v-9"
          fill="none"
          stroke={graphite}
          strokeWidth="1.45"
        />
        <ellipse rx="29" ry="19" fill="#fffaf7" stroke={topRed} strokeWidth="1" />
        <path d="M-3-11H3V-3H14V3H3V11H-3V3H-14V-3H-3Z" fill={topRed} />
      </g>
      <g fill="#fffaf7" stroke={graphite} strokeWidth="1.5">
        {anchorPoints.map(([x, y]) => (
          <circle key={`${x},${y}`} cx={x} cy={y} r="4.1" />
        ))}
      </g>

      <g fill="none" strokeWidth="1.55">
        <path d="M709 51v5m9-5v5m9-5v5m9-5v5m9-5v5m9-5v5m9-5v5m9-5v5" stroke="#b9b6b5" />
        <path
          d="M781 51v5m10-5v5m10-5v5m10-5v5M39 485v5m10-5v5m10-5v5m10-5v5m10-5v5m10-5v5m10-5v5"
          stroke={topRed}
        />
      </g>
      <path
        d="M712 486h12l-16 15h-11Zm18 0h12l-16 15h-11Zm18 0h12l-16 15h-11Zm18 0h12l-16 15h-11Zm18 0h12l-16 15h-11Z"
        fill={topRed}
      />
    </svg>
  );
}
