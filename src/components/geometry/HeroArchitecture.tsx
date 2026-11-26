import {
  LEFT_CLUSTER,
  LEFT_GLASS_CLUSTER,
  LEFT_GLASS_TOWERS,
  LEFT_LOOSE,
  LEFT_WIRES,
  LEFT_TOWERS,
  RIGHT_CLUSTER,
  RIGHT_LOOSE,
  RIGHT_WIRES,
  RIGHT_TOWERS,
  VOXEL_PALETTE,
  buildCluster,
  isGlass,
  type LooseCube,
  type VoxelCube,
  type WireCube,
} from "./hero-voxels";
import { InteractiveSvgGroup, useTilePointer } from "./tile-interaction";
import { useProximityField, type FieldUnit } from "./proximity-field";
import type { CSSProperties } from "react";

type Side = "left" | "right";

function Cube({ cx, cy, size, material, opacity, fid, exposed }: VoxelCube & { fid?: string }) {
  const w = size * 0.866;
  const h = size / 2;
  const [top, left, right] = VOXEL_PALETTE[material];
  const glass = isGlass(material);
  const edge = glass ? "#ffffff" : undefined;
  const pts = (p: number[][]) =>
    p.map(([x = 0, y = 0]) => `${(cx + x).toFixed(1)},${(cy + y).toFixed(1)}`).join(" ");
  return (
    <g
      opacity={opacity}
      strokeLinejoin="round"
      data-fid={fid}
      data-material={material}
      data-hidden={exposed === false ? "" : undefined}
      className={glass ? "hero-cube-glass" : undefined}
      style={glass ? ({ "--edge": right } as CSSProperties) : undefined}
    >
      <polygon
        points={pts([
          [0, -size],
          [w, -h],
          [0, 0],
          [-w, -h],
        ])}
        fill={top}
        stroke={edge ?? top}
        strokeOpacity={glass ? 0.6 : 1}
        strokeWidth={glass ? ".6" : ".4"}
      />
      <polygon
        points={pts([
          [-w, -h],
          [0, 0],
          [0, size],
          [-w, h],
        ])}
        fill={left}
        stroke={edge ?? left}
        strokeOpacity={glass ? 0.6 : 1}
        strokeWidth={glass ? ".6" : ".4"}
      />
      <polygon
        points={pts([
          [0, 0],
          [w, -h],
          [w, h],
          [0, size],
        ])}
        fill={right}
        stroke={edge ?? right}
        strokeOpacity={glass ? 0.6 : 1}
        strokeWidth={glass ? ".6" : ".4"}
      />
    </g>
  );
}

function Wire({ wire: [cx, cy, size, color, opacity], fid }: { wire: WireCube; fid: string }) {
  const w = size * 0.866;
  const h = size / 2;
  const p = (x: number, y: number) => `${(cx + x).toFixed(1)} ${(cy + y).toFixed(1)}`;
  return (
    <path
      className="hero-wire"
      data-fid={fid}
      fill="none"
      stroke={color}
      strokeWidth=".7"
      strokeLinejoin="miter"
      opacity={opacity}
      d={`M${p(0, -size)}L${p(w, -h)}V${(cy + h).toFixed(1)}L${p(0, size)}L${p(-w, h)}V${(cy - h).toFixed(1)}ZM${p(-w, -h)}L${p(0, 0)}L${p(w, -h)}M${p(0, 0)}V${(cy + size).toFixed(1)}`}
    />
  );
}

const toCube = ([cx, cy, size, material, opacity = 1]: LooseCube): VoxelCube => ({
  cx,
  cy,
  size,
  material,
  opacity,
});

const hexRadius = (size: number) => size * 0.866;

/** One rigid feedback unit per tower and material family; occluded voxels add no target. */
function clusterUnits(island: string, cubes: readonly VoxelCube[]): FieldUnit[] {
  const byUnit = new Map<number, VoxelCube[]>();
  cubes.forEach((cube) =>
    byUnit.set(cube.unit ?? -1, [...(byUnit.get(cube.unit ?? -1) ?? []), cube]),
  );
  return [...byUnit].map(([unit, members]) => ({
    fid: `${island}:${unit}`,
    island,
    kind: isGlass(members[0]!.material) ? "glass" : "solid",
    pts: members.filter((c) => c.exposed).map((c) => [c.cx, c.cy, hexRadius(c.size)] as const),
  }));
}

const looseUnits = (cubes: readonly VoxelCube[], pinned: ReadonlySet<number>): FieldUnit[] =>
  cubes.flatMap((cube, i) =>
    pinned.has(i)
      ? [
          {
            fid: `loose:${i}`,
            kind: isGlass(cube.material) ? ("glass" as const) : ("solid" as const),
            pts: [[cube.cx, cube.cy, hexRadius(cube.size)] as const],
          },
        ]
      : [],
  );

const wireUnits = (wires: readonly WireCube[]): FieldUnit[] =>
  wires.map(([cx, cy, size], i) => ({
    fid: `wire:${i}`,
    kind: "wire",
    pts: [[cx, cy, hexRadius(size)] as const],
  }));

// Loose cubes that terminate a drafting line stay put and only light up, so the line keeps its end.
const RIGHT_PINNED: ReadonlySet<number> = new Set(
  RIGHT_LOOSE.flatMap((cube, i) => (cube[5] ? [i] : [])),
);
const NONE: ReadonlySet<number> = new Set();

const SIDES = (() => {
  const left = {
    viewBox: "0 90 320 785",
    cluster: buildCluster(LEFT_CLUSTER.x, LEFT_CLUSTER.y, LEFT_CLUSTER.size, LEFT_TOWERS),
    glass: buildCluster(
      LEFT_GLASS_CLUSTER.x,
      LEFT_GLASS_CLUSTER.y,
      LEFT_GLASS_CLUSTER.size,
      LEFT_GLASS_TOWERS,
    ),
    loose: LEFT_LOOSE.map(toCube),
    wires: LEFT_WIRES,
    pinned: NONE,
  };
  const right = {
    viewBox: "1240 90 432 785",
    cluster: buildCluster(RIGHT_CLUSTER.x, RIGHT_CLUSTER.y, RIGHT_CLUSTER.size, RIGHT_TOWERS),
    glass: [] as VoxelCube[],
    loose: RIGHT_LOOSE.map(toCube),
    wires: RIGHT_WIRES,
    pinned: RIGHT_PINNED,
  };
  const withUnits = <T extends typeof left | typeof right>(side: T) => ({
    ...side,
    units: [
      ...clusterUnits("glass", side.glass),
      ...clusterUnits("main", side.cluster),
      ...wireUnits(side.wires),
      ...looseUnits(side.loose, side.pinned),
    ],
  });
  return { left: withUnits(left), right: withUnits(right) };
})();

export const HERO_SIDES = SIDES;

const ISO = Math.tan(Math.PI / 6);
type Dir = "u" | "d" | "ur" | "ul" | "dr" | "dl";

// Builds a line that only runs along the cube axes: vertical or exactly 30 degrees.
function trace(x: number, y: number, ...segs: readonly (readonly [Dir, number])[]) {
  let d = `M${x} ${y}`;
  for (const [dir, n] of segs) {
    if (dir === "u") y -= n;
    else if (dir === "d") y += n;
    else {
      x += dir.endsWith("r") ? n : -n;
      y += dir.startsWith("u") ? -n * ISO : n * ISO;
    }
    d += `L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

function hexNode(x: number, y: number, r = 5) {
  const w = r * 0.866;
  return `M${x} ${y - r}L${(x + w).toFixed(1)} ${y - r / 2}V${y + r / 2}L${x} ${y + r}L${(x - w).toFixed(1)} ${y + r / 2}V${y - r / 2}Z`;
}

function Drafting({ side }: { side: Side }) {
  return (
    <g fill="none" stroke="#fe1029" strokeWidth=".8" strokeLinecap="butt" strokeLinejoin="miter">
      {side === "left" ? (
        <>
          <path opacity=".5" d={trace(204, 168, ["d", 44], ["dl", 51])} />
          <path opacity=".4" strokeDasharray="9 5" d={trace(210, 165, ["ur", 53])} />
          <path
            stroke="#777475"
            opacity=".35"
            strokeDasharray="4 3"
            d={trace(-4, 779, ["ur", 88])}
          />
          <path opacity=".5" d={trace(-4, 607, ["ur", 31], ["dr", 58], ["d", 48], ["dl", 89])} />
          <path opacity=".55" d={trace(85, 653, ["ur", 52], ["u", 28], ["dl", 25])} />
          <path strokeWidth="2.300" d="M197 168H211M204 161V175M142 477H156M149 470V484" />
          <path strokeWidth="2" opacity=".85" d="M85 653L95 647.200" />
          <g fill="#fe1029" stroke="none">
            <circle cx="153" cy="295.500" r="2.600" />
            <circle cx="85" cy="653" r="2.400" />
            <circle cx="95" cy="647.200" r="2" />
            <circle cx="135" cy="690" r="1.700" opacity=".7" />
          </g>
        </>
      ) : (
        <>
          <path opacity=".55" d="M1409.500 445V337.500" />
          <path opacity=".5" strokeDasharray="7 5" d={trace(1409.5, 337.5, ["ur", 88])} />
          <path opacity=".5" strokeDasharray="6 4" d={trace(1354, 441.6, ["ur", 55.5])} />
          <path opacity=".65" d={trace(1443, 341, ["ur", 127])} />
          <path opacity=".3" d="M1443 341V356" />
          <path
            stroke="#787475"
            opacity=".4"
            strokeDasharray="4 4"
            d={trace(1618, 205, ["ur", 72])}
          />
          <path
            stroke="#787475"
            opacity=".7"
            strokeWidth="2.600"
            strokeLinecap="round"
            d={trace(1544, 207.5, ["ur", 9])}
          />
          <path
            stroke="#787475"
            opacity=".4"
            strokeDasharray="5 4"
            d={trace(1380, 712, ["ur", 96])}
          />
          <path opacity=".5" d={trace(1625, 663, ["ur", 65])} />
          <path opacity=".55" d={trace(1617, 668, ["d", 39], ["dl", 75])} />
          <path opacity=".5" strokeDasharray="7 5" d={trace(1542, 750.3, ["dl", 56])} />
          <path opacity=".5" d={trace(1476, 656.6, ["ur", 36])} />
          <path opacity=".3" d={trace(1412.5, 661, ["ur", 28.5])} />
          <path opacity=".3" d={trace(1610, 692, ["dl", 113])} />
          <path opacity=".4" d="M1542 750.300V777" />
          <path strokeWidth="2.500" d="M1347.500 408H1362.500M1355 400.500V415.500" />
          <path strokeWidth="2.800" d="M1560.500 174H1577.500M1569 165.500V182.500" />
          <g fill="#fe1029" stroke="none">
            <circle cx="1570" cy="267.700" r="1.500" opacity=".8" />
            <circle cx="1409.500" cy="379.500" r="1.100" opacity=".7" />
            <circle cx="1409.500" cy="409.500" r="1.300" opacity=".8" />
            <circle cx="1617" cy="707" r="2.800" />
            <circle cx="1580" cy="728.400" r="1.800" opacity=".8" />
            <circle cx="1476" cy="656.600" r="1.600" opacity=".7" />
            <path d={hexNode(1617, 668)} />
            <path d={hexNode(1542, 750.3)} />
          </g>
          <g fill="#787475" stroke="none">
            <circle cx="1618" cy="205" r="1.500" />
            <circle cx="1544" cy="207.500" r="2.400" opacity=".7" />
          </g>
        </>
      )}
    </g>
  );
}
export function HeroArchitecture({ side }: { side: Side }) {
  const { viewBox, cluster, glass, loose, wires, pinned, units } = SIDES[side];
  const pointer = useTilePointer();
  useProximityField(pointer, pointer.ref, units);
  const wash = side === "left" ? { cx: 20, cy: 240, r: 230 } : { cx: 1640, cy: 400, r: 300 };
  return (
    <svg ref={pointer.ref} viewBox={viewBox} aria-hidden="true">
      <defs>
        <radialGradient id={`hero-wash-${side}`}>
          <stop offset="0" stopColor="#ff4f5e" stopOpacity=".22" />
          <stop offset=".6" stopColor="#ff8d98" stopOpacity=".1" />
          <stop offset="1" stopColor="#ff8d98" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={wash.cx} cy={wash.cy} r={wash.r} fill={`url(#hero-wash-${side})`} />
      <g data-layer="glass-cluster" data-island="glass">
        {glass.map((cube, i) => (
          <Cube key={i} {...cube} fid={`glass:${cube.unit}`} />
        ))}
      </g>
      <g data-layer="voxel-cluster" data-island="main">
        {cluster.map((cube, i) => (
          <Cube key={i} {...cube} fid={`main:${cube.unit}`} />
        ))}
      </g>
      <Drafting side={side} />
      <g data-layer="wire-cubes">
        {wires.map((wire, i) => (
          <Wire key={i} wire={wire} fid={`wire:${i}`} />
        ))}
      </g>
      <g data-layer="loose-cubes">
        {loose.map((cube, i) =>
          pinned.has(i) ? (
            <g key={i}>
              <Cube {...cube} fid={`loose:${i}`} />
            </g>
          ) : (
            <InteractiveSvgGroup key={i} centerX={cube.cx} centerY={cube.cy} pointer={pointer}>
              <Cube {...cube} />
            </InteractiveSvgGroup>
          ),
        )}
      </g>
    </svg>
  );
}
