// Voxel-tower artwork for the hero edges, measured on the 1672 x 941 reference.
// A tower is [x, y, layers]; layers stack bottom -> top as [material, count, opacity?].

export type VoxelMaterial =
  "red" | "dark" | "gray" | "lgray" | "pink" | "smoke" | "rose" | "crimson";
export type VoxelLayer = readonly [VoxelMaterial, number, number?];
export type VoxelTower = readonly [number, number, readonly VoxelLayer[]];
export type LooseCube = readonly [number, number, number, VoxelMaterial, number?, boolean?];

// top, left, right
export const VOXEL_PALETTE: Record<VoxelMaterial, readonly [string, string, string]> = {
  red: ["#ff3a3a", "#ee1022", "#a8000f"],
  dark: ["#707070", "#454545", "#222222"],
  gray: ["#c6c6c6", "#999999", "#666666"],
  lgray: ["#f0f0f0", "#dcdcdc", "#c4c4c4"],
  pink: ["#fde3e5", "#f9c0c6", "#f1a3ac"],
  smoke: ["#a8a8a8", "#7c7c7c", "#585858"],
  rose: ["#fcbcc3", "#f59ba6", "#ec8190"],
  crimson: ["#e0101f", "#b80016", "#820010"],
};

export interface VoxelCube {
  cx: number;
  cy: number;
  size: number;
  material: VoxelMaterial;
  opacity: number;
  /** Rigid feedback volume: every voxel of one tower and material family reacts together. */
  unit?: number;
  /** False when opaque neighbours cover every face, so the voxel gets no pointer target. */
  exposed?: boolean;
}

export type VoxelFamily = "red" | "graphite" | "glass";

export const VOXEL_FAMILY: Record<VoxelMaterial, VoxelFamily> = {
  red: "red",
  crimson: "red",
  dark: "graphite",
  gray: "graphite",
  smoke: "graphite",
  lgray: "glass",
  pink: "glass",
  rose: "glass",
};

export const isGlass = (material: VoxelMaterial) => VOXEL_FAMILY[material] === "glass";

export function buildCluster(
  ox: number,
  oy: number,
  size: number,
  towers: readonly VoxelTower[],
): VoxelCube[] {
  const w = size * 0.866;
  const h = size / 2;
  const voxels: { x: number; y: number; z: number; material: VoxelMaterial; opacity: number }[] =
    [];
  towers.forEach(([x, y, layers]) => {
    let z = 0;
    layers.forEach(([material, count, opacity = 1]) => {
      for (let i = 0; i < count; i++) voxels.push({ x, y, z: z++, material, opacity });
    });
  });
  // Opaque solids hide whatever sits behind them; translucent voxels never do.
  const opaque = new Set(
    voxels
      .filter((v) => v.opacity >= 0.85 && !isGlass(v.material))
      .map((v) => `${v.x},${v.y},${v.z}`),
  );
  const covered = (x: number, y: number, z: number) => opaque.has(`${x},${y},${z}`);
  const units = new Map<string, number>();
  return voxels
    .sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z) || a.z - b.z)
    .map((v) => {
      const key = `${v.x},${v.y},${VOXEL_FAMILY[v.material]}`;
      if (!units.has(key)) units.set(key, units.size);
      return {
        cx: ox + (v.x - v.y) * w,
        cy: oy + (v.x + v.y) * h - v.z * size,
        size,
        material: v.material,
        opacity: v.opacity,
        unit: units.get(key) ?? 0,
        // Top, +x and +y faces are the visible ones; (x+1,y+1,z+1) projects onto the same hexagon.
        exposed:
          !(
            covered(v.x, v.y, v.z + 1) &&
            covered(v.x + 1, v.y, v.z) &&
            covered(v.x, v.y + 1, v.z)
          ) && !covered(v.x + 1, v.y + 1, v.z + 1),
      };
    });
}

// Alternating red/crimson voxels with varied opacity so tall towers read as a faceted mosaic.
const mix = (n: number, from = 0): VoxelLayer[] =>
  Array.from({ length: n }, (_, i): VoxelLayer => {
    const k = i + from;
    return [k % 3 === 1 ? "crimson" : "red", 1, [1, 0.8, 0.92, 0.7][k % 4] ?? 1];
  });

// Main left mass: red staircase over graphite that fades to pale glass.
export const LEFT_TOWERS: readonly VoxelTower[] = [
  [-1, 0, [["dark", 3, 0.5], ["gray", 1, 0.3], ...mix(5)]],
  [0, 0, [["dark", 3, 0.85], ["gray", 1, 0.3], ...mix(6, 1)]],
  [1, 0, [["dark", 1, 0.85], ["dark", 1, 0.6], ["gray", 1, 0.4], ["gray", 1, 0.3], ...mix(5, 2)]],
  [2, 0, [["dark", 1, 0.85], ["dark", 1, 0.6], ["gray", 1, 0.4], ["gray", 1, 0.25], ...mix(4, 3)]],
  [
    3,
    0,
    [
      ["lgray", 2, 0.26],
      ["gray", 1, 0.26],
      ["pink", 1, 0.3],
    ],
  ],
  [4, 0, [["lgray", 3, 0.22]]],
  [
    5,
    0,
    [
      ["lgray", 2, 0.28],
      ["pink", 1, 0.35],
    ],
  ],
  [0, -1, [["dark", 2, 0.5], ["gray", 1, 0.25], ...mix(5, 2), ["pink", 1, 0.4]]],
  [1, -1, [["dark", 2, 0.5], ["gray", 1, 0.25], ...mix(5, 0), ["pink", 1, 0.4]]],
  [2, -1, [["dark", 2, 0.4], ["gray", 1, 0.25], ["pink", 1, 0.3], ...mix(3, 1), ["pink", 1, 0.35]]],
  [
    3,
    -1,
    [
      ["lgray", 3, 0.2],
      ["pink", 1, 0.3],
    ],
  ],
  [
    4,
    -1,
    [
      ["lgray", 2, 0.26],
      ["pink", 2, 0.35],
    ],
  ],
  [
    0,
    1,
    [
      ["dark", 3, 0.9],
      ["gray", 1, 0.4],
    ],
  ],
  [
    1,
    1,
    [
      ["dark", 3, 0.9],
      ["gray", 2, 0.3],
    ],
  ],
  [
    2,
    1,
    [
      ["dark", 2, 0.8],
      ["gray", 2, 0.3],
      ["lgray", 1, 0.28],
    ],
  ],
  [
    3,
    1,
    [
      ["smoke", 1, 0.75],
      ["gray", 1, 0.4],
      ["lgray", 1, 0.25],
    ],
  ],
  [4, 1, [["lgray", 2, 0.28]]],
  [5, 1, [["lgray", 1, 0.22]]],
  [
    1,
    2,
    [
      ["dark", 2, 0.9],
      ["gray", 1, 0.3],
    ],
  ],
  [
    2,
    2,
    [
      ["dark", 1, 0.85],
      ["gray", 2, 0.3],
    ],
  ],
  [
    3,
    2,
    [
      ["gray", 1, 0.3],
      ["lgray", 1, 0.26],
    ],
  ],
  [4, 2, [["lgray", 1, 0.28]]],
  [
    2,
    3,
    [
      ["gray", 1, 0.28],
      ["lgray", 1, 0.22],
    ],
  ],
  [3, 3, [["lgray", 1, 0.22]]],
];
// Pale rose glass block at the lower-left edge.
export const LEFT_GLASS_TOWERS: readonly VoxelTower[] = [
  [0, 0, [["pink", 3, 0.65]]],
  [1, 0, [["pink", 2, 0.4]]],
  [2, 0, [["pink", 1, 0.3]]],
  [
    0,
    1,
    [
      ["pink", 2, 0.4],
      ["lgray", 1, 0.3],
    ],
  ],
  [1, 1, [["pink", 2, 0.45]]],
  [0, 2, [["pink", 1, 0.35]]],
];

// Main right mass: red staircase over graphite, rose glass behind, pale gray in front.
export const RIGHT_TOWERS: readonly VoxelTower[] = [
  [-2, 0, [["pink", 3, 0.22]]],
  [-2, -1, [["pink", 4, 0.2]]],
  [-1, 0, [["pink", 4, 0.28]]],
  [
    -1,
    -1,
    [
      ["pink", 5, 0.26],
      ["pink", 1, 0.2],
    ],
  ],
  [-1, -2, [["pink", 5, 0.24]]],
  [
    0,
    -3,
    [
      ["dark", 3, 0.8],
      ["red", 3, 0.95],
      ["pink", 2, 0.3],
    ],
  ],
  [
    0,
    -2,
    [
      ["dark", 3, 0.85],
      ["red", 3],
      ["pink", 2, 0.3],
    ],
  ],
  [
    0,
    -1,
    [
      ["dark", 3, 0.9],
      ["red", 3],
      ["pink", 2, 0.3],
    ],
  ],
  [
    0,
    0,
    [
      ["dark", 3, 0.95],
      ["red", 3],
    ],
  ],
  [
    -1,
    1,
    [
      ["dark", 2, 0.5],
      ["gray", 1, 0.4],
      ["red", 1],
    ],
  ],
  [
    -2,
    1,
    [
      ["lgray", 2, 0.35],
      ["pink", 1, 0.3],
    ],
  ],
  [
    0,
    1,
    [
      ["gray", 2, 0.5],
      ["red", 1, 0.9],
    ],
  ],
  [
    1,
    0,
    [
      ["gray", 1, 0.4],
      ["dark", 2, 0.9],
      ["gray", 1, 0.45],
    ],
  ],
  [
    1,
    -1,
    [
      ["gray", 1, 0.4],
      ["dark", 2, 0.9],
      ["pink", 1, 0.3],
    ],
  ],
  [
    2,
    0,
    [
      ["lgray", 1, 0.3],
      ["dark", 1, 0.8],
    ],
  ],
  [
    2,
    -1,
    [
      ["lgray", 1, 0.3],
      ["gray", 1, 0.4],
      ["dark", 1, 0.75],
    ],
  ],
  [
    1,
    1,
    [
      ["lgray", 1, 0.3],
      ["gray", 1, 0.4],
      ["dark", 1, 0.8],
    ],
  ],
  [2, 1, [["lgray", 1, 0.26]]],
  [0, 2, [["lgray", 2, 0.35]]],
];

export const LEFT_CLUSTER = { x: 20, y: 384, size: 34 } as const;
export const LEFT_GLASS_CLUSTER = { x: 36, y: 670, size: 36 } as const;
export const RIGHT_CLUSTER = { x: 1553, y: 625, size: 44 } as const;

export const LEFT_LOOSE: readonly LooseCube[] = [
  [121, 233, 38, "red", 0.96],
  [63, 445, 40, "dark", 0.95],
  [202, 316, 26, "red"],
  [186, 509, 13, "red"],
  [175, 707, 15, "red"],
  [84, 562, 32, "smoke"],
  [137, 547, 14, "smoke", 0.85],
  [99, 793, 19, "smoke", 0.6],
  [118, 142, 22, "rose", 0.6],
  [141, 151, 15, "rose", 0.55],
];

export const RIGHT_LOOSE: readonly LooseCube[] = [
  [1617, 146, 21, "smoke", 0.75],
  [1518, 242, 28, "smoke"],
  [1600, 265, 23, "red"],
  [1443, 382, 22, "red"],
  [1293, 474, 29, "rose", 0.85],
  [1334, 577, 22, "rose", 0.85],
  [1423, 516, 15, "red"],
  [1483, 705, 34, "gray", 0.6],
  [1580, 793, 24, "red", 0.82],
  [1535, 852, 13, "red", 0.68],
  [1618, 669, 7, "red", 1, true],
  [1543, 751, 9, "red", 1, true],
];

// Outline-only cuboids: [cx, cy, size, color, opacity].
export type WireCube = readonly [number, number, number, string, number];

export const LEFT_WIRES: readonly WireCube[] = [
  [122, 318, 36, "#fe1029", 0.42],
  [149, 672, 26, "#fe1029", 0.4],
  [97, 722, 9, "#8b8788", 0.5],
];

export const RIGHT_WIRES: readonly WireCube[] = [
  [1409, 510, 64, "#fe1029", 0.45],
  [1480, 788, 9, "#8b8788", 0.55],
];
