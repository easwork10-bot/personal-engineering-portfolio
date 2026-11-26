import { useId } from "react";

const width = 670;
const height = 350;
const cellSize = 2.25;
const terrainTop = 135;
const palettes = [
  "#494642",
  "#57544f",
  "#66625d",
  "#74716b",
  "#818078",
  "#919088",
  "#a09c94",
  "#afaba3",
  "#bfbbb3",
  "#cdcac2",
  "#dbd7cf",
  "#ebe7df",
  "#f5f1ea",
];

const slices = [
  { left: 108, top: 239, width: 105, depth: 105 },
  { left: 273, top: 185, width: 164, depth: 159 },
  { left: 495, top: 135, width: 174, depth: 181 },
] as const;

function slicePath({ left, top, width, depth }: (typeof slices)[number]) {
  return `M${left} ${top}h${width}l-${depth} ${depth}h-${width}Z`;
}

function mix(from: number, to: number, amount: number) {
  return from + (to - from) * amount;
}

function latticeValue(x: number, y: number) {
  const hash = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  const scrambled = Math.imul(hash ^ (hash >>> 13), 1274126177);
  return ((scrambled ^ (scrambled >>> 16)) >>> 0) / 4294967295;
}

function noise(x: number, y: number) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const dx = x - ix;
  const dy = y - iy;
  const smoothX = dx * dx * (3 - 2 * dx);
  const smoothY = dy * dy * (3 - 2 * dy);
  return mix(
    mix(latticeValue(ix, iy), latticeValue(ix + 1, iy), smoothX),
    mix(latticeValue(ix, iy + 1), latticeValue(ix + 1, iy + 1), smoothX),
    smoothY,
  );
}

function ridge(x: number, y: number) {
  return (1 - Math.abs(2 * noise(x, y) - 1)) ** 2;
}

function elevation(x: number, y: number) {
  // Undo part of the shear before sampling one continuous field across all three map slices.
  const east = (x + (y - terrainTop) * 0.68) / 102;
  const north = (y - terrainTop) / 73;
  const warpedEast = east + 0.58 * noise(east * 1.1 + 8, north * 1.15) - 0.29;
  const warpedNorth = north + 0.52 * noise(east * 0.84, north * 1.22 + 7) - 0.26;
  const thalweg = 1.02 + 0.24 * Math.sin(east * 1.12) + 0.19 * Math.sin(east * 2.3 + 0.42);
  const valley = Math.exp(-((warpedNorth - thalweg) ** 2) / 0.115);
  const mass = 0.48 + 0.66 * noise(east * 0.6 + 2, north * 0.7);
  const ridgedRelief =
    48 * ridge(warpedEast * 1.76, warpedNorth * 2.06) +
    20 * ridge(warpedEast * 3.47 + 8.8, warpedNorth * 4.3) +
    11.2 * ridge(warpedEast * 7.9, warpedNorth * 8.3 + 4.4) +
    5.8 * ridge(warpedEast * 13.5 + warpedNorth * 2, warpedNorth * 13.6) +
    3.2 * noise(east * 20, north * 23);
  const westernCrest = 21 * Math.exp(-((east - 3.7) ** 2 / 0.7 + (north - 2.15) ** 2 / 0.29));
  return (
    (1 - 0.71 * valley) * (mass * ridgedRelief + 39 + westernCrest) + 6 * Math.sin(east * 2 + north)
  );
}

function hillshade(x: number, y: number) {
  const slopeX = (elevation(x + 1.5, y) - elevation(x - 1.5, y)) / 3.6;
  const slopeY = (elevation(x, y + 1.5) - elevation(x, y - 1.5)) / 3.6;
  const brightness = (0.54 * slopeX + 0.61 * slopeY + 0.58) / Math.hypot(slopeX, slopeY, 1);
  return Math.max(0, Math.min(1, 0.42 + brightness * 0.63));
}

function crossesSlice(x: number, y: number) {
  return slices.some((slice) => {
    const edge = slice.left - (y - slice.top);
    return (
      y + cellSize >= slice.top &&
      y < slice.top + slice.depth &&
      x + cellSize >= edge - cellSize &&
      x <= edge + slice.width
    );
  });
}

type Point = readonly [number, number];
const cellEdges = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
] as const;

function contourLine(start: Point, end: Point) {
  return `M${start[0].toFixed(1)} ${start[1].toFixed(1)}L${end[0].toFixed(1)} ${end[1].toFixed(1)}`;
}

function contourSegments(x: number, y: number, levels: readonly number[]) {
  const corners = [
    [x, y],
    [x + cellSize, y],
    [x + cellSize, y + cellSize],
    [x, y + cellSize],
  ] as const;
  const elevations = corners.map(([cx, cy]) => elevation(cx, cy)) as [
    number,
    number,
    number,
    number,
  ];
  const minimum = Math.min(...elevations);
  const maximum = Math.max(...elevations);
  let segments = "";

  for (const level of levels) {
    if (level <= minimum || level >= maximum) continue;
    const intersections: Point[] = [];
    for (const [previous, next] of cellEdges) {
      const from = elevations[previous];
      const to = elevations[next];
      const crossesLevel = from < level !== to < level;
      if (!crossesLevel) continue;
      const fraction = (level - from) / (to - from);
      intersections.push([
        mix(corners[previous][0], corners[next][0], fraction),
        mix(corners[previous][1], corners[next][1], fraction),
      ]);
    }
    // Separate both branches of a saddle so contour lines follow the local elevation.
    const [first, second, third, fourth] = intersections;
    if (!first || !second) continue;
    if (third && fourth) {
      const centerHigh = elevation(x + cellSize / 2, y + cellSize / 2) > level;
      const firstCornerHigh = elevations[0] > level;
      segments +=
        centerHigh === firstCornerHigh
          ? contourLine(first, second) + contourLine(third, fourth)
          : contourLine(second, third) + contourLine(fourth, first);
    } else {
      segments += contourLine(first, second);
    }
  }
  return segments;
}

function createRelief() {
  const shadePaths = palettes.map(() => "");
  const contourLevels = [20, 35, 50, 65, 80, 95];
  let contours = "";

  for (let y = terrainTop; y < height; y += cellSize) {
    let runStart = 0;
    let activeShade = -1;
    for (let x = 0; x < width + cellSize; x += cellSize) {
      const visible = x < width && crossesSlice(x, y);
      const shade = visible
        ? Math.round(hillshade(x + cellSize / 2, y + cellSize / 2) * (palettes.length - 1))
        : -1;
      if (shade !== activeShade) {
        if (activeShade >= 0) {
          const runLength = (x - runStart) / cellSize;
          const gridX = runStart / cellSize;
          const gridY = (y - terrainTop) / cellSize;
          shadePaths[activeShade] += `M${gridX} ${gridY}h${runLength}v1h-${runLength}Z`;
        }
        runStart = x;
        activeShade = shade;
      }
      if (visible) contours += contourSegments(x, y, contourLevels);
    }
  }
  return { shadePaths, contours };
}

const { shadePaths, contours } = createRelief();
const redSlice = "M519 232h103l-103 111H416Z";

export function AcademicTerrainRelief() {
  const id = useId();
  const crop = `${id}-terrain-crop`;
  const veil = `${id}-terrain-veil`;
  const red = `${id}-terrain-red`;
  const arc = `${id}-terrain-arc`;
  const soften = `${id}-terrain-soften`;
  const grain = `${id}-terrain-grain`;

  return (
    <svg
      aria-hidden="true"
      className="academic-terrain-relief"
      focusable="false"
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
    >
      <defs>
        <clipPath id={crop}>
          {slices.map((slice) => (
            <path key={slice.left} d={slicePath(slice)} />
          ))}
        </clipPath>
        <filter id={soften} x="-2%" y="-4%" width="104%" height="108%">
          <feGaussianBlur stdDeviation=".76" />
        </filter>
        <filter id={grain} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="2" seed="21" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <linearGradient id={veil} x1="0" x2="1" y1=".2" y2="1">
          <stop stopColor="#f8f2ec" stopOpacity=".3" />
          <stop offset="1" stopColor="#f8f2ec" stopOpacity=".88" />
        </linearGradient>
        <linearGradient id={red} x1="0" x2="1" y1="1" y2="0">
          <stop stopColor="#ec112a" stopOpacity=".22" />
          <stop offset="1" stopColor="#ff2033" stopOpacity=".6" />
        </linearGradient>
        <linearGradient id={arc} gradientUnits="userSpaceOnUse" x1="376" y1="122" x2="522" y2="7">
          <stop stopColor="#fa1b32" stopOpacity=".02" />
          <stop offset=".45" stopColor="#fa1b32" stopOpacity=".55" />
          <stop offset="1" stopColor="#ff162b" />
        </linearGradient>
      </defs>

      <g fill="none">
        <path
          d="M376 122C407 36 464 1 515 3c61 2 107 48 123 105 6 22 7 45 3 62"
          stroke={`url(#${arc})`}
          strokeWidth="1.2"
        />
        <path
          d="M435 158c24-48 51-72 78-71 23 0 45 11 60 29"
          stroke="#211f1e"
          strokeDasharray="1 7"
          strokeLinecap="round"
          strokeWidth="2"
        />
        <path d="M600 47h31m-15.5-16v32" stroke="#171717" strokeWidth="2.1" />
      </g>

      <g clipPath={`url(#${crop})`}>
        <path d="M0 135H670V350H0Z" fill="#a09c94" />
        <g filter={`url(#${soften})`} shapeRendering="crispEdges">
          <g transform={`translate(0 ${terrainTop}) scale(${cellSize})`}>
            {shadePaths.map((path, index) => (
              <path key={palettes[index]} d={path} fill={palettes[index]} />
            ))}
          </g>
        </g>
        <path d={contours} fill="none" stroke="#f9f5ee" strokeOpacity=".6" strokeWidth=".56" />
        <path
          d="M0 135H670V350H0Z"
          filter={`url(#${grain})`}
          opacity=".33"
          style={{ mixBlendMode: "soft-light" }}
        />
        <path d={slicePath(slices[0])} fill={`url(#${veil})`} />
      </g>

      <g fill="none" stroke="#373532" strokeWidth=".72">
        {slices.map((slice, index) => (
          <path key={slice.left} d={slicePath(slice)} opacity={index === 0 ? 0.23 : 0.64} />
        ))}
      </g>
      <path d={redSlice} fill={`url(#${red})`} stroke="#f22438" strokeWidth="1.1" />
      <path d="M323 333v6m8-6v6m8-6v6m8-6v6" stroke="#847c76" strokeOpacity=".4" />
    </svg>
  );
}
