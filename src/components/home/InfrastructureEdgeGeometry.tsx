import { useEffect, useRef } from "react";
import { IsometricTile } from "@/components/geometry/IsometricTile";
import { createProximityField } from "@/components/geometry/proximity-field";
import { useTilePointer } from "@/components/geometry/tile-interaction";
import {
  infrastructureTileId,
  infrastructureTileUnits,
  type TilePlacement,
} from "./infrastructure-edge-field";

// The palettes and projection are shared with Kinetic Edge; this composition
// uses broader slabs and places the supporting row behind the colored faces.
const upperLeft: readonly TilePlacement[] = [
  [-28, -6, 46, 5, 0.54, 0.22],
  [-20, 21, 43, 6, 0.52, 0.23],
  [-19, 59, 41, 5, 0.64, 0.24],
  [-14, 85, 43, 6, 0.61, 0.24],
  [9, 17, 45, 2, 1, 0.27],
  [-25, 40, 44, 1, 0.94, 0.29],
  [9, 59, 45, 6, 0.98, 0.28],
  [45, 81, 45, 8, 0.96, 0.29],
  [9, 104, 45, 5, 0.93, 0.26],
  [-24, 123, 43, 5, 0.72, 0.24],
];

// The equal-size pale supports descend by one projected half-face in each
// direction. The darker pieces cap that stepped mass and the reds mark its ends.
const lowerRight: readonly TilePlacement[] = [
  [183, 39, 45, 5, 0.6, 0.24],
  [160.5, 50.9, 45, 5, 0.83, 0.25],
  [138, 62.9, 45, 6, 0.73, 0.26],
  [115.5, 74.8, 45, 5, 0.61, 0.25],
  [160.5, 74.8, 45, 5, 0.76, 0.24],
  [138, 86.8, 45, 5, 0.89, 0.24],
  [177, 20, 39, 3, 0.62, 0.21],
  [148, 4, 43, 2, 1, 0.25],
  [105, 36, 42, 8, 0.98, 0.29],
  [79, 76, 43, 9, 0.94, 0.29],
  [10, 65, 35, 2, 0.91, 0.2],
];

function EdgeTiles({ placements }: { placements: readonly TilePlacement[] }) {
  return placements.map((placement) => {
    const [x, y, width, tone, opacity, depth] = placement;
    const id = infrastructureTileId(placement);
    return (
      <g
        key={id}
        data-fid={id}
        opacity={opacity}
        className={tone === 5 || tone === 6 ? "infra-edge-geometry__stone" : undefined}
      >
        <IsometricTile
          size={width}
          depth={depth}
          tile={{ col: 0, row: 0, x, y, tone, opacity: 1, shadow: 0.35 }}
        />
      </g>
    );
  });
}

function buildField(svg: SVGSVGElement, section: DOMRect, placements: readonly TilePlacement[]) {
  const matrix = svg.getScreenCTM?.();
  if (!matrix) return null;

  const bounds = svg.getBoundingClientRect();
  const inverse = matrix.inverse();
  const start = new DOMPoint(
    Math.max(0, bounds.left, section.left),
    Math.max(bounds.top, section.top),
  ).matrixTransform(inverse);
  const end = new DOMPoint(
    Math.min(document.documentElement.clientWidth, bounds.right, section.right),
    Math.min(bounds.bottom, section.bottom),
  ).matrixTransform(inverse);
  const units = infrastructureTileUnits(placements, [start.x, end.x], [start.y, end.y]);
  return createProximityField(svg, units);
}

export function InfrastructureEdgeGeometry() {
  const { ref: leftRef, x, y } = useTilePointer();
  const rightRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const left = leftRef.current;
    const right = rightRef.current;
    const section = left?.closest("section");
    if (!left || !right || !section) return;

    let leftField: ReturnType<typeof buildField> = null;
    let rightField: ReturnType<typeof buildField> = null;
    const rebuild = () => {
      const bounds = section.getBoundingClientRect();
      leftField?.dispose();
      rightField?.dispose();
      leftField = buildField(left, bounds, upperLeft);
      rightField = buildField(right, bounds, lowerRight);
    };
    rebuild();
    const resize = typeof ResizeObserver === "function" ? new ResizeObserver(rebuild) : null;
    resize?.observe(section);

    let frame: number | null = null;
    const sync = () => {
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        const leftX = x.get();
        const leftY = y.get();
        leftField?.update(leftX, leftY);
        const leftMatrix = left.getScreenCTM?.();
        const rightMatrix = right.getScreenCTM?.();
        if (!rightField || !leftMatrix || !rightMatrix) return;
        // Both edges share the section's pointer even when their SVG scales differ.
        const point = new DOMPoint(leftX, leftY)
          .matrixTransform(leftMatrix)
          .matrixTransform(rightMatrix.inverse());
        rightField.update(point.x, point.y);
      });
    };
    const stopX = x.on("change", sync);
    const stopY = y.on("change", sync);

    return () => {
      stopX();
      stopY();
      resize?.disconnect();
      if (frame !== null) cancelAnimationFrame(frame);
      leftField?.dispose();
      rightField?.dispose();
    };
  }, [leftRef, x, y]);

  return (
    <div className="infra-edge-geometry" aria-hidden="true">
      <svg
        ref={leftRef}
        className="infra-edge-geometry__left"
        viewBox="0 0 100 148"
        preserveAspectRatio="xMinYMin meet"
        focusable="false"
      >
        <EdgeTiles placements={upperLeft} />
      </svg>
      <svg
        ref={rightRef}
        className="infra-edge-geometry__right"
        viewBox="0 0 206 120"
        preserveAspectRatio="xMaxYMin meet"
        focusable="false"
      >
        <EdgeTiles placements={lowerRight} />
      </svg>
    </div>
  );
}
