import type { FieldPoint, FieldUnit } from "@/components/geometry/proximity-field";
import { isometricTileDimensions } from "@/components/geometry/tile-data";

export type TilePlacement = readonly [
  x: number,
  y: number,
  width: number,
  tone: number,
  opacity: number,
  depth: number,
];

type Span = readonly [start: number, end: number];

export const infrastructureTileId = ([x, y]: TilePlacement) => `${x}:${y}`;

// The top and two side faces form the slab's silhouette. Intersect
// horizontal slices with the crop and subtract the opaque foreground faces.
function sliceAt([x, y, size, , , depth]: TilePlacement, at: number): Span | null {
  const { width, topHeight, sideHeight } = isometricTileDimensions(size, depth);
  const row = at - y;
  if (row <= 0 || row >= topHeight + sideHeight) return null;
  const inset = Math.max(0, topHeight / 2 - row, row - topHeight / 2 - sideHeight);
  const halfWidth = (width / 2) * (1 - (2 * inset) / topHeight);
  return [x + width / 2 - halfWidth, x + width / 2 + halfWidth];
}

function subtract([start, end]: Span, [coverStart, coverEnd]: Span): Span[] {
  if (coverEnd <= start || coverStart >= end) return [[start, end]];
  const visible: Span[] = [];
  if (start < coverStart) visible.push([start, coverStart]);
  if (end > coverEnd) visible.push([coverEnd, end]);
  return visible;
}

export function infrastructureTileUnits(
  placements: readonly TilePlacement[],
  [left, right]: Span,
  [top, bottom]: Span,
): FieldUnit[] {
  return placements.flatMap((placement, index) => {
    const [, y, size, tone, , depth] = placement;
    const { topHeight, sideHeight } = isometricTileDimensions(size, depth);
    const start = Math.max(top, y);
    const end = Math.min(bottom, y + topHeight + sideHeight);
    if (end <= start) return [];

    const foreground = placements.slice(index + 1).filter(([, , , , opacity]) => opacity === 1);
    const points: FieldPoint[] = [];
    const slices = Math.ceil(end - start);
    for (let row = 0; row < slices; row++) {
      const at = start + ((end - start) * (row + 0.5)) / slices;
      const span = sliceAt(placement, at);
      if (!span) continue;
      const from = Math.max(left, span[0]);
      const to = Math.min(right, span[1]);
      if (to <= from) continue;

      let exposed: Span[] = [[from, to]];
      for (const tile of foreground) {
        const occupied = sliceAt(tile, at);
        if (occupied) exposed = exposed.flatMap((part) => subtract(part, occupied));
      }
      for (const [a, b] of exposed) points.push([(a + b) / 2, at, (b - a) / 2]);
    }

    return points.length
      ? [
          {
            fid: infrastructureTileId(placement),
            kind: tone === 5 || tone === 6 ? "glass" : "solid",
            pts: points,
          },
        ]
      : [];
  });
}
