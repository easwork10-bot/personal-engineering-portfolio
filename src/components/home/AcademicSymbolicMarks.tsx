import { symbolicObservations, type SymbolicSample } from "./academic-observations";
import {
  arrowTip,
  project,
  screenPath,
  svgNumber,
  symbolicLevel,
  type ScreenPoint,
} from "./academic-visualization-geometry";

const navy = "#28496b";
const blue = "#256496";
const red = "#c72033";
const paper = "#fdf9f5";
const transformedRadius = 4.35;

// Anchor the schematic reference at the plane origin and terminate it on the opposite edge.
const baselineStart = project([0, 0], symbolicLevel);
const baselineEnd = project([0.93, 1], symbolicLevel);
const baselineX = baselineEnd[0] - baselineStart[0];
const baselineY = baselineEnd[1] - baselineStart[1];
const baselineLength = Math.hypot(baselineX, baselineY);
const deviationScale = 28;
const positiveDeviationDirection: ScreenPoint = [
  baselineY / baselineLength,
  -baselineX / baselineLength,
];

function SymbolicObservation({
  observation,
  emphasis,
}: {
  observation: SymbolicSample;
  emphasis: "active" | "subdued" | undefined;
}) {
  const { id, originalXY, transformedXY, zDeviation, referencePosition } = observation;
  const original = project(originalXY, symbolicLevel);
  const transformed = project(transformedXY, symbolicLevel);
  const [x, y] = transformed;
  const dx = x - original[0];
  const dy = y - original[1];
  const displacement = Math.hypot(dx, dy);
  const arrowEnd: ScreenPoint = [
    x - (transformedRadius * dx) / displacement,
    y - (transformedRadius * dy) / displacement,
  ];

  const station: ScreenPoint = [
    baselineStart[0] + baselineX * referencePosition,
    baselineStart[1] + baselineY * referencePosition,
  ];
  const marker: ScreenPoint = [
    station[0] + positiveDeviationDirection[0] * zDeviation * deviationScale,
    station[1] + positiveDeviationDirection[1] * zDeviation * deviationScale,
  ];
  const markerX = svgNumber(marker[0]);
  const markerY = svgNumber(marker[1]);
  const sign = zDeviation > 0 ? "positive" : zDeviation < 0 ? "negative" : "zero";
  const markerColor = sign === "positive" ? red : sign === "negative" ? navy : "#465665";

  return (
    <g
      className="academic-visualization__observation"
      data-academic-observation={id}
      data-emphasis={emphasis}
      data-z-deviation={zDeviation}
    >
      <path
        className="academic-visualization__observation-guide"
        d={`M${screenPath([original, marker])}`}
        fill="none"
        stroke="#617685"
        strokeWidth="1.2"
        strokeDasharray=".5 3"
        strokeLinecap="round"
        opacity=".78"
      />
      <g
        className="academic-visualization__observation-z-marker"
        data-z-sign={sign}
        stroke={markerColor}
        strokeWidth="1.55"
      >
        {sign !== "zero" && (
          <>
            <path d={`M${screenPath([station, marker])}`} fill="none" />
            <circle cx={svgNumber(station[0])} cy={svgNumber(station[1])} r="2.2" fill={paper} />
          </>
        )}
        <circle cx={markerX} cy={markerY} r="6.2" fill={paper} />
        <g transform={`translate(${markerX} ${markerY})`} fill="none" strokeLinecap="round">
          {sign === "zero" ? (
            <ellipse rx="1.75" ry="2.5" />
          ) : (
            <path d={sign === "positive" ? "M-2.5 0h5M0-2.5v5" : "M-2.5 0h5"} />
          )}
        </g>
      </g>
      <g className="academic-visualization__observation-xy">
        <path
          d={`M${screenPath([original, arrowEnd])}`}
          fill="none"
          stroke={navy}
          strokeWidth="1.9"
        />
        <polygon points={arrowTip(original, arrowEnd, 5.8, 2.8)} fill={navy} />
        <circle cx={svgNumber(original[0])} cy={svgNumber(original[1])} r="4.15" fill={blue} />
        <circle
          cx={svgNumber(x)}
          cy={svgNumber(y)}
          r={transformedRadius}
          fill={paper}
          stroke={red}
          strokeWidth="1.9"
        />
      </g>
    </g>
  );
}

export function AcademicSymbolicMarks({
  activeObservation,
  interacting,
}: {
  activeObservation: string | null;
  interacting: boolean;
}) {
  return (
    <g className="academic-visualization__symbols academic-visualization__symbolic-marks">
      <path
        className="academic-visualization__zero-reference"
        d={`M${screenPath([baselineStart, baselineEnd])}`}
        fill="none"
        stroke={red}
        strokeWidth="1.55"
        strokeDasharray="6 3.5"
        strokeLinecap="round"
      />
      <circle cx={baselineStart[0]} cy={baselineStart[1]} r="2.45" fill={red} />
      {symbolicObservations.map((observation) => (
        <SymbolicObservation
          key={observation.id}
          observation={observation}
          emphasis={
            interacting ? (activeObservation === observation.id ? "active" : "subdued") : undefined
          }
        />
      ))}
    </g>
  );
}
