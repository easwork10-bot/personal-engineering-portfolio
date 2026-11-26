import { useId } from "react";

type Point = readonly [number, number];
type Plane = { origin: Point; u: Point; v: Point };
type ArchiveIllustrationCategory = "software" | "geospatial" | "data";

const ink = "#24292c";
const red = "#ee1428";
const paper = "#fcf8f2";

function project({ origin, u, v }: Plane, across: number, depth: number, height = 0): Point {
  return [
    origin[0] + across * u[0] + depth * v[0],
    origin[1] + across * u[1] + depth * v[1] - height,
  ];
}

function points(vertices: readonly Point[]) {
  return vertices.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
}

function corners(plane: Plane, rise = 0) {
  return [
    project(plane, 0, 0, rise),
    project(plane, 1, 0, rise),
    project(plane, 1, 1, rise),
    project(plane, 0, 1, rise),
  ] as const;
}

function grid(plane: Plane, across: number, deep = across) {
  const first = Array.from({ length: across + 1 }, (_, index) => {
    const u = index / across;
    return `M${points([project(plane, u, 0)])}L${points([project(plane, u, 1)])}`;
  });
  const second = Array.from({ length: deep + 1 }, (_, index) => {
    const v = index / deep;
    return `M${points([project(plane, 0, v)])}L${points([project(plane, 1, v)])}`;
  });
  return first.join("") + second.join("");
}

function slabFaces(plane: Plane, thickness: number) {
  const [left, back, right, front] = corners(plane);
  const down = ([x, y]: Point): Point => [x, y + thickness];
  return {
    top: points([left, back, right, front]),
    left: points([left, front, down(front), down(left)]),
    right: points([front, right, down(right), down(front)]),
  };
}

function CornerMarks({ path }: { path: string }) {
  return <path d={path} fill="none" stroke={red} strokeWidth="1.6" />;
}

function Computer({ id }: { id: string }) {
  const floor: Plane = { origin: [18, 171], u: [206, -61], v: [106, 39] };
  const keys = Array.from({ length: 46 }, (_, index) => {
    const row = Math.floor(index / 12);
    const column = index % 12;
    return [column * 8.1 + row * 1.4, row * 5.9] as const;
  });

  return (
    <>
      <defs>
        <linearGradient id={`${id}-screen`} x2="1" y2="1">
          <stop stopColor="#202326" />
          <stop offset="1" stopColor="#3b3d3c" />
        </linearGradient>
        <linearGradient id={`${id}-body`} x2="0" y2="1">
          <stop stopColor="#e0dcd5" />
          <stop offset=".56" stopColor="#faf6ef" />
          <stop offset="1" stopColor="#f1ece4" />
        </linearGradient>
      </defs>
      <CornerMarks path="M278 19h24v23M16 140v18h21" />
      <path d="M18 171l206-61 106 39-206 61" fill="#e9ece9" fillOpacity=".3" />
      <path
        d={grid(floor, 13, 5)}
        fill="none"
        stroke="#66757c"
        strokeOpacity=".37"
        strokeWidth=".6"
      />
      <path
        d="m130 167 114-35 62 23-114 35Z"
        fill="#ff172f"
        fillOpacity=".045"
        stroke="#f1192e"
        strokeWidth=".8"
      />
      <path d="M68 37 109 17l40 16-39 21Z" fill="#fff8f3" fillOpacity=".8" />
      <g fill="none" stroke={red} strokeWidth="1">
        <path d="M68 37 109 17l40 16v40L110 95 68 78Zm0 0 42 17 39-21m-39 21v41" />
        <path d="M41 90 82 68l40 16v40l-41 22-40-17Zm0 0 40 17 41-23m-41 23v39" />
      </g>
      <path d="M68 37 110 54v41L68 78Zm-27 53 40 17v39l-40-17Z" fill={red} fillOpacity=".13" />
      <path d="M110 54 149 33v40l-39 22Zm-29 53 41-23v40l-41 22Z" fill={red} fillOpacity=".06" />

      <path d="M90 158 214 128l68 32-1 5-125 35-66-36Z" fill="#79716a" fillOpacity=".17" />
      <path
        d="M92 152 210 124l69 31v5q0 4-6 6l-114 30q-5 1-9-1l-56-31q-3-2-3-6Z"
        fill="#9a9690"
        stroke={ink}
        strokeWidth="1.5"
      />
      <path
        d="M92 152 210 124l67 29q4 2 0 4l-118 33q-6 2-11-1l-55-31q-4-2-1-6Z"
        fill={`url(#${id}-body)`}
        stroke={ink}
        strokeWidth="1.25"
      />
      <path d="M105 158q18 13 41 24m18 7 106-29" fill="none" stroke="#fffaf4" strokeWidth="1" />
      <path
        d="m100 161 10 6m2 1 8 5m3 1 6 4m42 11 8-2"
        fill="none"
        stroke={ink}
        strokeWidth="1.15"
      />
      <g transform="matrix(1,-.239,.94,.47,102,152)">
        <rect
          x="-2"
          y="4"
          width="103"
          height="28"
          rx="2"
          fill="#e4e1da"
          stroke="#7b7a76"
          strokeWidth=".65"
        />
        <g fill="#faf7f0" stroke="#797975" strokeWidth=".7">
          {keys.map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x + 1} y={y + 6} width="6.8" height="4.6" rx=".65" />
          ))}
          <rect x="38" y="30" width="29" height="4.2" rx=".8" />
          <rect x="33" y="40" width="35" height="17" rx="1.5" fill="#d0ceca" />
        </g>
      </g>

      <path
        d="M87 150 109 58q2-6 7-8l119-26q8-2 7 5l-27 94-120 32q-7 2-8-5Z"
        fill="#767973"
        stroke={ink}
        strokeWidth="1.65"
      />
      <path
        d="M91 151 113 58q1-4 6-5l115-26q5-1 4 4l-25 93-119 29Z"
        fill="#dddcd4"
        stroke={ink}
        strokeWidth="1.25"
      />
      <path
        d="M97 144 118 60l112-25-22 84Z"
        fill={`url(#${id}-screen)`}
        stroke="#1a1e1f"
        strokeWidth="1.4"
      />
      <path d="M99 142 120 62l107-24" fill="none" stroke="#696964" strokeWidth=".7" />
      <circle cx="176.5" cy="44.7" r="1" fill="#727576" />
      <path d="M128 145 182 132" fill="none" stroke="#4c4e4a" strokeWidth="1.05" />
      <g transform="matrix(.94,-.215,.22,-.86,101,141)" fill="none" strokeLinecap="square">
        <path
          d="m47 57-16-13 16-12m12-6 13 36m13-5 16-13-16-12"
          stroke="#ff3c3d"
          strokeWidth="4.1"
        />
        <path
          d="M7 84h33m-28-5h17m-14-4h8m-2-6h18m-24-7h10M83 84h24m-20-5h18m-6-7h12M5 21h16m-10-5h23m-28-6h16m57 6h28m-16-6h15"
          stroke="#f34b40"
          strokeWidth=".9"
          strokeOpacity=".77"
        />
        <path
          d="M20 72h7m-12-9h9m-9-7h7m66 15h6m-87-56h13m5 0h12m48 6h10m-1-12h7"
          stroke="#ceaca0"
          strokeWidth=".55"
          strokeOpacity=".61"
        />
      </g>
    </>
  );
}

const hills = [
  [0.65, 0.19, 33, 0.198, 0.104],
  [0.72, 0.38, 49, 0.18, 0.19],
  [0.59, 0.52, 27, 0.135, 0.11],
  [0.39, 0.26, 37, 0.2, 0.15],
  [0.38, 0.69, 29, 0.11, 0.17],
  [0.64, 0.78, 24, 0.13, 0.13],
  [0.24, 0.5, 18, 0.14, 0.13],
  [0.83, 0.66, 16, 0.11, 0.13],
] as const;

function elevation(u: number, v: number) {
  const range = hills.reduce((height, [x, y, rise, width, depth]) => {
    const radius = Math.hypot((u - x) / width, (v - y) / depth);
    return Math.max(height, rise * Math.exp(-1.3 * radius ** 1.2));
  }, 0);
  const folds =
    1 +
    0.1 * Math.cos(u * 97 - v * 22) +
    0.07 * Math.cos(u * 170 - v * 37) +
    0.065 * Math.cos(u * 42 + v * 64);
  const edge = Math.min(1, u * 8, v * 8, (1 - u) * 8, (1 - v) * 8);
  return range * folds * edge;
}

const gray = [
  "#4e4a45",
  "#64605a",
  "#7a756e",
  "#958e84",
  "#b2aa9e",
  "#cec5b9",
  "#e7dfd2",
  "#faf4e9",
];
const terrainDetail = 27;
const contourLevels = [4, 8, 12, 16, 20, 24, 29, 34, 39];
const cellEdges = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
] as const;

type Quad<T> = readonly [T, T, T, T];

function contour(vertices: Quad<Point>, heights: Quad<number>, level: number) {
  const crossings: Point[] = [];
  for (const [a, b] of cellEdges) {
    const crossesLevel = heights[a] >= level !== heights[b] >= level;
    if (!crossesLevel) continue;
    const fraction = (level - heights[a]) / (heights[b] - heights[a]);
    crossings.push([
      vertices[a][0] + (vertices[b][0] - vertices[a][0]) * fraction,
      vertices[a][1] + (vertices[b][1] - vertices[a][1]) * fraction,
    ]);
  }
  const [a, b, c, d] = crossings;
  if (!a || !b) return "";
  if (!c || !d) return `M${points([a, b])}`;

  // The center elevation chooses connected slopes when all four edges cross a contour.
  const centerHigh = heights.reduce((sum, height) => sum + height, 0) / 4 >= level;
  const firstCornerHigh = heights[0] >= level;
  return centerHigh === firstCornerHigh
    ? `M${points([a, b])}M${points([c, d])}`
    : `M${points([a, d])}M${points([b, c])}`;
}

function relief(plane: Plane, heightScale: number) {
  const patch = 1 / terrainDetail;
  const sample = (column: number, row: number) => {
    const u = column * patch;
    const v = row * patch;
    const height = elevation(u, v);
    return { point: project(plane, u, v, height * heightScale), height };
  };
  const rows = Array.from({ length: terrainDetail + 1 }, (_, row) =>
    Array.from({ length: terrainDetail + 1 }, (_, col) => sample(col, row).point),
  );
  let contours = "";

  const faces = rows.slice(0, -1).flatMap((row, j) =>
    row.slice(0, -1).map((_, i) => {
      const u = (i + 0.5) * patch;
      const v = (j + 0.5) * patch;
      const du = elevation(u + patch * 0.35, v) - elevation(u - patch * 0.35, v);
      const dv = elevation(u, v + patch * 0.35) - elevation(u, v - patch * 0.35);
      const light = (du * 1.1 - 0.76 * dv + 0.8) / Math.hypot(du, dv, 1.7);
      const base = elevation(u, v) < 9 ? 6.2 : 4.65;
      const shade = Math.max(0, Math.min(gray.length - 1, Math.round(base + 2.55 * light)));
      const a = sample(i, j);
      const b = sample(i + 1, j);
      const c = sample(i + 1, j + 1);
      const d = sample(i, j + 1);
      const patchCorners = [a.point, b.point, c.point, d.point] as const;
      const heights = [a.height, b.height, c.height, d.height] as const;
      const low = Math.min(...heights);
      const high = Math.max(...heights);
      for (const level of contourLevels) {
        if (level > low && level <= high) contours += contour(patchCorners, heights, level);
      }
      return { shade, outline: `M${points(patchCorners)}Z`, depth: project(plane, u, v)[1] };
    }),
  );

  faces.sort((a, b) => a.depth - b.depth);
  const bands: { shade: number; outline: string }[] = [];
  for (const face of faces) {
    const previous = bands.at(-1);
    if (previous?.shade === face.shade) previous.outline += face.outline;
    else bands.push({ shade: face.shade, outline: face.outline });
  }

  const folds = rows
    .filter((_, index) => index % 2 === 0)
    .map((row, j) => {
      const inner = row.slice(2, -2);
      const ridge = inner.some((_, i) => elevation((i + 2) * patch, j * 2 * patch) > 16);
      return ridge ? `M${points(inner)}` : "";
    })
    .join("");

  return { bands, folds, contours };
}

const geoPlane: Plane = { origin: [31, 83], u: [124, -36], v: [122, 43] };
const dataPlane: Plane = { origin: [19, 158], u: [150, -46], v: [139, 46] };
const geographicRelief = relief(geoPlane, 1.07);
const scannedRelief = relief(dataPlane, 1.29);

function Terrain({ source }: { source: typeof geographicRelief }) {
  return (
    <g strokeLinejoin="round">
      {source.bands.map(({ outline, shade }, index) => (
        <path key={index} d={outline} fill={gray[shade]} stroke={gray[shade]} strokeWidth=".53" />
      ))}
      <path
        d={source.contours}
        fill="none"
        stroke="#514d48"
        strokeWidth=".42"
        strokeOpacity=".48"
      />
      <path d={source.folds} fill="none" stroke="#fff7ec" strokeWidth=".46" strokeOpacity=".48" />
    </g>
  );
}

function below(plane: Plane, distance: number): Plane {
  return { ...plane, origin: [plane.origin[0], plane.origin[1] + distance] };
}

function Board({ plane, fill = paper }: { plane: Plane; fill?: string }) {
  const face = slabFaces(plane, 3.8);
  return (
    <g stroke={ink} strokeWidth="1.35" strokeLinejoin="round">
      <polygon points={face.left} fill="#bab2a7" />
      <polygon points={face.right} fill="#e2dcd3" />
      <polygon points={face.top} fill={fill} />
    </g>
  );
}

const mapGrid = below(geoPlane, 42);
const referenceGrid = below(geoPlane, 80);
const dataCells = [
  [0, 0, "#fbd2cc"],
  [1, 0, "#f3a39c"],
  [2, 0, "#f9aaa7"],
  [4, 0, "#f6a5a1"],
  [1, 1, "#e92b32"],
  [2, 1, "#ef6463"],
  [3, 1, "#ed3540"],
  [4, 1, "#f25055"],
  [0, 2, "#fbc5bd"],
  [2, 2, "#f79893"],
  [3, 2, "#e60c22"],
  [4, 2, "#f56d67"],
  [1, 3, "#f7a8a1"],
  [2, 3, "#fab6a9"],
  [4, 3, "#f27971"],
] as const;

function Geography() {
  return (
    <>
      <CornerMarks path="M38 47V24h27M248 24h27v22M24 177v20h22m208 0h22v-20" />
      <path
        d="M151 88v92m-83-101v89m171-86v92"
        stroke="#8d8a84"
        strokeDasharray="2 4"
        strokeWidth=".75"
      />
      <Board plane={referenceGrid} fill="#f0ebe4" />
      <path
        d={grid(referenceGrid, 7)}
        fill="none"
        stroke="#786f65"
        strokeOpacity=".58"
        strokeWidth=".67"
      />
      <path
        d="m65 175 122-36m-90 48 124-36"
        fill="none"
        stroke="#4f4c46"
        strokeOpacity=".35"
        strokeWidth=".55"
      />
      <Board plane={mapGrid} />
      {dataCells.map(([x, y, fill]) => {
        const across = (x + 0.18) / 5.3;
        const deep = (y + 0.65) / 5.15;
        const tile = [
          project(mapGrid, across, deep),
          project(mapGrid, across + 0.169, deep),
          project(mapGrid, across + 0.169, deep + 0.155),
          project(mapGrid, across, deep + 0.155),
        ];
        return <polygon key={`${x}-${y}`} points={points(tile)} fill={fill} />;
      })}
      <path
        d={grid(mapGrid, 6, 5)}
        fill="none"
        stroke="#ea7b76"
        strokeOpacity=".56"
        strokeWidth=".72"
      />
      <Board plane={geoPlane} />
      <Terrain source={geographicRelief} />
      <path
        d="m83 100 84-25m-15 29 46-12"
        fill="none"
        stroke="#ed3b3a"
        strokeWidth="1"
        strokeDasharray="5 3 2 3"
        strokeOpacity=".57"
      />
      <path
        d="M182 59q-14-16-14-27a14 14 0 0 1 28 0q0 9-14 27Z"
        fill="#e41429"
        stroke={ink}
        strokeWidth="1.9"
      />
      <path d="M170 33a12 12 0 0 1 12-12" fill="none" stroke="#ff8280" strokeWidth="1" />
      <circle cx="182" cy="32" r="6.75" fill={paper} stroke={ink} strokeWidth="1.05" />
    </>
  );
}

const cubePlane: Plane = { origin: [196, 177], u: [57, -21], v: [43, 17] };
const cubeRise = 83;
const solarPlane: Plane = { origin: [134, 33], u: [145, -48], v: [18, 22] };

function SolarPanel({ start, size }: { start: number; size: number }) {
  const base = project(solarPlane, start, 0.12);
  const plane: Plane = {
    origin: base,
    u: [size * solarPlane.u[0], size * solarPlane.u[1]],
    v: [solarPlane.v[0] * 0.63, solarPlane.v[1] * 0.63],
  };
  return (
    <>
      <polygon
        points={points(corners(plane))}
        fill="#353837"
        stroke={ink}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d={grid(plane, 4, 2)} fill="none" stroke="#d5d2c8" strokeWidth=".72" />
      <path
        d={`M${points([project(plane, 0.055, 0.12), project(plane, 0.947, 0.12)])}`}
        fill="none"
        stroke="#a4a199"
        strokeWidth=".5"
      />
    </>
  );
}

function ScanVolume() {
  const top = corners(cubePlane, cubeRise);
  const floor = corners(cubePlane);
  const layers = Array.from({ length: 5 }, (_, index) => {
    const z = 11 + index * 12;
    const vertices = Array.from({ length: 12 }, (_, step) => {
      const u = step / 11;
      return project(cubePlane, u, 0.98, z + Math.sin(u * 9.3 + index * 0.36) * 4.5);
    });
    const back = Array.from({ length: 12 }, (_, step) => {
      const u = 1 - step / 11;
      return project(cubePlane, u, 0.07, z + Math.sin(u * 8.2 + 0.55 + index * 0.32) * 4.5);
    });
    return { outline: points([...vertices, ...back]), edge: points(vertices) };
  });

  return (
    <g strokeLinejoin="round">
      <polygon
        points={points([floor[0], floor[1], top[1], top[0]])}
        fill="#fb3b4b"
        fillOpacity=".07"
      />
      <polygon
        points={points([floor[1], floor[2], top[2], top[1]])}
        fill="#f11e2d"
        fillOpacity=".14"
      />
      {layers.map(({ outline, edge }, index) => (
        <g key={index}>
          <polygon
            points={outline}
            fill="#fb343d"
            fillOpacity={0.27 - index * 0.022}
            stroke="#f52d35"
            strokeWidth=".55"
            strokeOpacity=".48"
          />
          <polyline
            points={edge}
            fill="none"
            stroke="#fff5ee"
            strokeOpacity=".78"
            strokeWidth=".77"
          />
        </g>
      ))}
      <polygon
        points={points([floor[0], floor[3], top[3], top[0]])}
        fill="#fe2738"
        fillOpacity=".08"
      />
      <polygon
        points={points([floor[3], floor[2], top[2], top[3]])}
        fill="#fa333b"
        fillOpacity=".08"
      />
      <polygon
        points={points(top)}
        fill="#f94a55"
        fillOpacity=".09"
        stroke={ink}
        strokeWidth=".8"
      />
      <path
        d={`M${points([top[0], floor[0], floor[3], floor[2], top[2]])}M${points([top[3], floor[3]])}M${points([top[1], floor[1]])}`}
        fill="none"
        stroke="#d8353c"
        strokeWidth=".77"
        strokeOpacity=".87"
      />
    </g>
  );
}

function Satellite({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-beam`} x2="0" y2="1">
          <stop stopColor="#ff172c" stopOpacity=".43" />
          <stop offset="1" stopColor="#ff3443" stopOpacity=".02" />
        </linearGradient>
      </defs>
      <CornerMarks path="M30 125H7v21m280-79h23v22" />
      <Board plane={dataPlane} fill="#f6f1e7" />
      <path
        d={grid(dataPlane, 9, 7)}
        fill="none"
        stroke="#6f655b"
        strokeOpacity=".35"
        strokeWidth=".59"
      />
      <Terrain source={scannedRelief} />
      <path d="M113 56 76 143l82 27Z" fill={`url(#${id}-beam)`} />
      <path
        d="M113 56 76 143m37-87 4 98m-4-98 45 114m-45-114 30 109m-30-109-26 92"
        fill="none"
        stroke="#f23f41"
        strokeWidth=".69"
        strokeOpacity=".67"
      />
      <path
        d="m79 147 51-13 49 15-53 15Z"
        fill="#fa1829"
        fillOpacity=".11"
        stroke="#f13c41"
        strokeOpacity=".64"
        strokeWidth=".75"
      />
      <ScanVolume />
      <g fill="#e5e0d7" stroke={ink} strokeWidth="1.15" strokeLinejoin="round">
        <path d="M42 154v-15m-2-8-7 11 5-1-6 7 7-1-7 7 9-2 9 2-7-7 6 1-7-7 6 1Z" />
        <path d="M58 145v-13m-1-14-6 11 4-1-5 7 5-1-5 7 7-1 7 1-5-7 5 1-5-7 4 1Z" />
      </g>
      <g transform="translate(-29 4)">
        <path d="M100 51l18-8m28-7 19-9" fill="none" stroke={ink} strokeWidth="3.5" />
        <path d="M100 51l18-8m28-7 19-9" fill="none" stroke="#b2afa6" strokeWidth="1.65" />
        <SolarPanel start={-0.7} size={0.5} />
        <SolarPanel start={0.135} size={0.48} />
        <path
          d="m105 28 23-11 26 14-25 11Z"
          fill="#f9f5ef"
          stroke={ink}
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="m105 28 24 14v22l-24-16Z"
          fill="#bfbdb5"
          stroke={ink}
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="m129 42 25-11v21l-25 12Z"
          fill="#686863"
          stroke={ink}
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="m110 30 18 10 18-8-19-10Zm-1 4v13l14 9V42Z"
          fill="#e1ded5"
          stroke="#8f8c85"
          strokeWidth=".66"
        />
        <path
          d="m106 44 8-4 7 5-8 4m35-12 1 10-14 6"
          fill="none"
          stroke="#353938"
          strokeWidth=".8"
        />
        <ellipse
          cx="142"
          cy="52.5"
          rx="7.3"
          ry="9"
          transform="rotate(28 142 52.5)"
          fill="#aaa49a"
          stroke={ink}
          strokeWidth="1.2"
        />
        <ellipse
          cx="142"
          cy="52.5"
          rx="4.7"
          ry="6"
          transform="rotate(28 142 52.5)"
          fill="#363838"
          stroke="#d6d0c2"
          strokeWidth=".6"
        />
        <ellipse cx="142" cy="52.5" rx="2.35" ry="3.3" transform="rotate(28 142 52.5)" fill={red} />
      </g>
    </>
  );
}

export function AcademicArchiveIllustration({
  category,
}: {
  category: ArchiveIllustrationCategory;
}) {
  const id = useId();

  return (
    <svg
      className="academic-archive__illustration"
      viewBox="0 0 332 212"
      width="332"
      height="212"
      aria-hidden="true"
      focusable="false"
    >
      {category === "software" && <Computer id={id} />}
      {category === "geospatial" && <Geography />}
      {category === "data" && <Satellite id={id} />}
    </svg>
  );
}
