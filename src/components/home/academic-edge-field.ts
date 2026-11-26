import type { VoxelCube } from "@/components/geometry/hero-voxels";
import type { FieldPoint, FieldUnit } from "@/components/geometry/proximity-field";

export type AcademicEdgeVolume =
  | (VoxelCube & { loose?: boolean })
  | (Pick<VoxelCube, "cx" | "cy" | "size" | "opacity"> & { material: "wire"; color?: string });

type Span = readonly [left: number, right: number];

export const edgeVolumeId = ({ cx, cy, size, material }: AcademicEdgeVolume) =>
  `${cx}:${cy}:${size}:${material}`;

const isOpaque = ({ material, opacity }: AcademicEdgeVolume) =>
  (material === "red" || material === "crimson") && opacity >= 0.9;

// Isometric top, left and right faces form one hexagon in screen coordinates.
function crossSection({ cx, cy, size }: AcademicEdgeVolume, y: number): Span | null {
  const distance = Math.abs(y - cy);
  if (distance >= size) return null;
  const halfWidth = Math.min(size, 2 * (size - distance)) * 0.866;
  return [cx - halfWidth, cx + halfWidth];
}

function subtract([left, right]: Span, [coverLeft, coverRight]: Span): Span[] {
  if (coverRight <= left || coverLeft >= right) return [[left, right]];
  const exposed: Span[] = [];
  if (left < coverLeft) exposed.push([left, coverLeft]);
  if (right > coverRight) exposed.push([coverRight, right]);
  return exposed;
}

function exposedRegions(
  volume: AcademicEdgeVolume,
  foreground: readonly AcademicEdgeVolume[],
  [clipLeft, clipRight]: Span,
) {
  const points: FieldPoint[] = [];
  // Sample the exposed face spans, including narrow slices along either clipped edge.
  for (const fraction of [-0.92, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 0.92]) {
    const y = volume.cy + volume.size * fraction;
    const span = crossSection(volume, y);
    if (!span) continue;
    const left = Math.max(span[0], clipLeft);
    const right = Math.min(span[1], clipRight);
    if (right <= left) continue;
    let visible: Span[] = [[left, right]];
    for (const cover of foreground) {
      const coverSpan = crossSection(cover, y);
      if (coverSpan) visible = visible.flatMap((segment) => subtract(segment, coverSpan));
    }
    for (const [start, end] of visible) {
      points.push([(start + end) / 2, y, Math.min((end - start) / 2, volume.size * 0.22)]);
    }
  }
  return points;
}

export function academicEdgeUnits(
  volumes: readonly AcademicEdgeVolume[],
  visibleSpan: Span,
): FieldUnit[] {
  return volumes.flatMap((volume, index) => {
    if ("exposed" in volume && volume.exposed === false) return [];
    const points = exposedRegions(volume, volumes.slice(index + 1).filter(isOpaque), visibleSpan);
    if (!points.length) return [];

    const fid = edgeVolumeId(volume);
    const { material } = volume;
    return [
      {
        fid,
        ...("loose" in volume && volume.loose ? { island: fid } : {}),
        kind:
          material === "wire"
            ? "wire"
            : material === "red" || material === "crimson"
              ? "solid"
              : "glass",
        pts: points,
      },
    ];
  });
}
