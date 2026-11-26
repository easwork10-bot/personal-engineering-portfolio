import { useId } from "react";
import { IsometricTile } from "@/components/geometry/IsometricTile";
import "./flyttradar-backdrop.css";

const gridPatches = [
  [1568, 4, 156, 122],
  [851, 311, 164, 92],
  [1614, 350, 104, 138],
  [-42, 584, 98, 136],
  [419, 776, 116, 104],
  [1160, 777, 216, 130],
] as const;

const leftTiles = [
  [-22, 2, 59, 1, 0.88],
  [24, 46, 52, 7, 0.72],
  [-18, 53, 61, 8, 0.74],
  [-20, 80, 38, 6, 0.92],
  [1, 95, 44, 7, 0.76],
] as const;

const rightTiles = [
  [115, 11, 62, 8, 0.65],
  [66, 42, 56, 0, 0.86],
  [109, 54, 50, 6, 0.88],
  [33, 69, 73, 3, 0.64],
  [87, 79, 66, 6, 0.83],
] as const;

type EdgeTile = readonly [x: number, y: number, size: number, tone: number, opacity: number];

function DraftingMarks() {
  const id = useId();
  const grid = `${id}-grid`;
  const fade = `${id}-fade`;

  return (
    <svg
      className="fr-work-backdrop__draft"
      viewBox="0 0 1672 866"
      preserveAspectRatio="none"
      focusable="false"
    >
      <defs>
        <pattern id={grid} width="17" height="17" patternUnits="userSpaceOnUse">
          <path d="M.5 0v17M0 .5h17" fill="none" stroke="currentColor" strokeWidth=".6" />
        </pattern>
        <radialGradient id={fade}>
          <stop offset=".16" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
      </defs>
      {gridPatches.map(([x, y, width, height], index) => {
        const mask = `${id}-patch-${index}`;
        return (
          <g key={mask}>
            <mask id={mask}>
              <ellipse
                cx={x + width / 2}
                cy={y + height / 2}
                rx={width / 2}
                ry={height / 2}
                fill={`url(#${fade})`}
              />
            </mask>
            <rect
              x={x}
              y={y}
              width={width}
              height={height}
              opacity=".16"
              fill={`url(#${grid})`}
              mask={`url(#${mask})`}
            />
          </g>
        );
      })}
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M65 420h17m-8.5-10v20M1195 372h16m-8-8v16M1571 66h17m-8.5-9v19" opacity=".67" />
        <path
          d="M31 644h18m-9-10v20M99 823h16m-8-8v16M305 823h16m-8-9v18M985 372h19m-9.5-9v18M1558 350h17m-8.5-9v18M1317 822h18m-9-9v18"
          opacity=".32"
        />
      </g>
    </svg>
  );
}

function CornerTiles({
  className,
  viewBox,
  tiles,
}: {
  className: string;
  viewBox: string;
  tiles: readonly EdgeTile[];
}) {
  return (
    <svg className={className} viewBox={viewBox} focusable="false">
      {tiles.map(([x, y, size, tone, opacity]) => (
        <IsometricTile
          key={x}
          size={size}
          depth={0.5}
          tile={{ col: 0, row: 0, x, y, tone, opacity, shadow: 0 }}
        />
      ))}
    </svg>
  );
}

export function FlyttRadarBackdrop() {
  return (
    <div className="fr-work-backdrop" aria-hidden="true">
      <DraftingMarks />
      <CornerTiles className="fr-work-backdrop__left" viewBox="0 0 83 126" tiles={leftTiles} />
      <CornerTiles className="fr-work-backdrop__right" viewBox="0 0 166 135" tiles={rightTiles} />
    </div>
  );
}
