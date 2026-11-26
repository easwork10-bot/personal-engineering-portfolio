import { useId } from "react";

type TerrainPoint = readonly [x: number, y: number];

const ridges = [
  { x: 777, width: 82, y: 34, depth: 0.12, spread: 0.34 },
  { x: 956, width: 89, y: 39, depth: 0.12, spread: 0.39 },
  { x: 1170, width: 55, y: 46, depth: 0.64, spread: 0.36 },
  { x: 1347, width: 86, y: 29, depth: 0.25, spread: 0.33 },
  { x: 1586, width: 51, y: 55, depth: 0.67, spread: 0.36 },
  { x: 1694, width: 74, y: 35, depth: 0.18, spread: 0.37 },
] as const;

const foothills = [
  "M1228 105c30-4 54-14 73-26l16-6 9-10 9 3 12-7 13 8 13-4 15 1 23-12 9 1 10-10 9-4 11-12 15-8 24 16 15 6 11 10 14 3 12 11 25 9 19 13-36 8-71 6-129 9-118-3Z",
  "M1228 105c29-6 56-15 73-26l16-6 9-10 9 3 12-7 13 8 13-4 15 1 23-12 9 1 10-10 9-4 11-12 15-8-13 21-13 12-5 13-11 1-18 11-24 10-38 10-58 13Z",
  "M1333 112l20-9 16-12 10-10 13-7 11-13 17-8 10-10 9-4 11-12 15-8-11 20-2 14-13 10-7 15-15 7-12 12-22 8-25 7Z",
  "M1465 19l24 16 15 6 11 10 14 3 12 11 25 9 19 13-36 8-45 2-19-13-11-15-8-19-12-11Z",
  "M1228 105l43-14 30-12 16-6 9-10 9 3 12-7 13 8-8 8-14 10-8 7-30 14-27 4Z",
] as const;

const ridgeEtching = [
  [1326, 63, 1248, 106],
  [1347, 59, 1270, 111],
  [1411, 52, 1323, 111],
  [1439, 39, 1360, 113],
  [1465, 19, 1395, 110],
  [1465, 19, 1519, 104],
  [1489, 35, 1554, 101],
  [1515, 51, 1580, 91],
] as const;

function bell(value: number) {
  return Math.exp(-(value ** 2));
}

function projectTerrain(fraction: number, depth: number): TerrainPoint {
  const x = 592 + 1144 * fraction;
  const elevation = ridges.reduce(
    (height, ridge) =>
      height +
      ridge.y * bell((x - ridge.x) / ridge.width) * bell((depth - ridge.depth) / ridge.spread),
    0,
  );
  const drift = (Math.sin(fraction * Math.PI * 3) * 11 - 33) * depth;
  const baseline = 56 + 67 * depth + Math.sin(fraction * Math.PI * 2) * (4 + depth * 5);
  return [x + drift, baseline - elevation];
}

function traceTerrain(
  pointAt: (progress: number) => TerrainPoint,
  count: number,
  start = 0,
  end = 1,
) {
  return Array.from({ length: count + 1 }, (_, index) => {
    const [x, y] = pointAt(start + ((end - start) * index) / count);
    return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join("");
}

const contourRows = Array.from({ length: 13 }, (_, index) => {
  const depth = index / 12;
  return traceTerrain((fraction) => projectTerrain(fraction, depth), 108);
});

const contourColumns = Array.from({ length: 59 }, (_, index) => {
  const fraction = index / 58;
  return traceTerrain((depth) => projectTerrain(fraction, depth), 22);
}).join("");

const crestSegments = [
  { depth: 0.04, start: 0, end: 0.248, ink: "graphite" },
  { depth: 0.08, start: 0.229, end: 0.5, ink: "red" },
  { depth: 0.67, start: 0.333, end: 0.67, ink: "foreground" },
  { depth: 0.66, start: 0.645, end: 0.995, ink: "foreground" },
] as const;

const crestPaths = crestSegments.map(({ depth, start, end, ink }) => ({
  ink,
  path: traceTerrain((fraction) => projectTerrain(fraction, depth), 62, start, end),
}));

const etchingPaths = ridgeEtching
  .map(([x, y, footX, footY]) => {
    return Array.from({ length: 9 }, (_, index) => {
      const spread = index - 4;
      const headX = x + spread * 1.38;
      const headY = y + Math.abs(spread) * 1.2;
      const endX = footX + spread * 3.9;
      const middleX = headX * 0.57 + endX * 0.43;
      const middleY = headY * 0.46 + footY * 0.54;
      return `M${headX.toFixed(1)} ${headY.toFixed(1)}Q${(headX - spread * 1.4).toFixed(1)} ${middleY.toFixed(1)} ${middleX.toFixed(1)} ${(middleY + 4).toFixed(1)}T${endX.toFixed(1)} ${footY}`;
    }).join("");
  })
  .join("");

export function AcademicArchiveTerrain() {
  const id = useId();
  const wireInk = `${id}-wire-ink`;
  const mountainInk = `${id}-mountain-ink`;
  const mountainClip = `${id}-mountain-clip`;
  const mountainFade = `${id}-mountain-fade`;
  const edgeInk = `${id}-edge-ink`;
  const foregroundInk = `${id}-foreground-ink`;
  const wireFade = `${id}-wire-fade`;
  const crestInk = {
    graphite: "#757f81",
    red: "#e51a31",
    foreground: `url(#${foregroundInk})`,
  };

  return (
    <svg
      className="academic-archive__terrain"
      viewBox="0 0 1672 132"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={wireInk} gradientUnits="userSpaceOnUse" x1="592" x2="1672">
          <stop stopColor="#6c797c" stopOpacity=".04" />
          <stop offset=".16" stopColor="#6c797c" stopOpacity=".36" />
          <stop offset=".25" stopColor="#9b6261" stopOpacity=".24" />
          <stop offset=".34" stopColor="#ec122c" stopOpacity=".66" />
          <stop offset=".59" stopColor="#eb2a40" stopOpacity=".55" />
          <stop offset=".75" stopColor="#777b79" stopOpacity=".28" />
          <stop offset=".9" stopColor="#ef122d" stopOpacity=".76" />
          <stop offset="1" stopColor="#ef122d" stopOpacity=".55" />
        </linearGradient>
        <linearGradient id={mountainInk} x2=".44" y2="1">
          <stop stopColor="#646269" />
          <stop offset=".38" stopColor="#a7a49f" />
          <stop offset="1" stopColor="#f7f0ec" />
        </linearGradient>
        <linearGradient id={mountainFade} x2="0" y2="1">
          <stop offset=".45" stopColor="white" />
          <stop offset="1" stopColor="black" />
        </linearGradient>
        <linearGradient id={edgeInk}>
          <stop stopColor="#f51830" stopOpacity=".75" />
          <stop offset=".49" stopColor="#f51830" stopOpacity=".27" />
          <stop offset="1" stopColor="#f51830" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={foregroundInk} gradientUnits="userSpaceOnUse" x1="932" x2="1730">
          <stop stopColor="#e51a31" stopOpacity="0" />
          <stop offset=".16" stopColor="#e51a31" stopOpacity=".34" />
          <stop offset=".29" stopColor="#e51a31" />
          <stop offset=".47" stopColor="#e51a31" stopOpacity=".8" />
          <stop offset=".58" stopColor="#e51a31" stopOpacity=".52" />
          <stop offset=".78" stopColor="#e51a31" />
          <stop offset="1" stopColor="#e51a31" stopOpacity=".82" />
        </linearGradient>
        <linearGradient id={wireFade} gradientUnits="userSpaceOnUse" x2="0" y2="132">
          <stop offset=".56" stopColor="white" />
          <stop offset=".88" stopColor="#aaa" />
          <stop offset="1" stopColor="black" />
        </linearGradient>
        <clipPath id={mountainClip}>
          <path d={foothills[0]} />
        </clipPath>
        <mask id={`${id}-relief-mask`}>
          <path d="M1218 12h376v107h-376Z" fill={`url(#${mountainFade})`} />
        </mask>
        <mask
          id={`${id}-wire-mask`}
          maskUnits="userSpaceOnUse"
          x="550"
          y="0"
          width="1185"
          height="132"
        >
          <path d="M550 0h1185v132H550Z" fill={`url(#${wireFade})`} />
        </mask>
      </defs>

      <g fill="none" stroke={`url(#${edgeInk})`} strokeWidth=".88">
        <path d="M-11 105C20 95 42 77 64 78c31 1 51 23 95 30 27 5 43 4 68 7" />
        <path opacity=".62" d="M-11 117C20 108 42 91 64 92c31 1 52 21 94 28 26 4 44 5 69 8" />
        <path opacity=".34" d="M-11 127C20 120 43 103 64 104c31 1 52 20 94 27 26 4 44 5 69 8" />
      </g>

      <g transform="translate(0 23)" mask={`url(#${id}-relief-mask)`}>
        <path d={foothills[0]} fill="#e4deda" stroke="#363636" strokeWidth="1.45" />
        <path d={foothills[1]} fill="#efe9e3" />
        <path d={foothills[2]} fill={`url(#${mountainInk})`} opacity=".77" />
        <path d={foothills[3]} fill="#aaa6a4" opacity=".72" />
        <path d={foothills[4]} fill={`url(#${mountainInk})`} opacity=".59" />
        <g clipPath={`url(#${mountainClip})`} fill="none" stroke="#4f4b4b" strokeWidth=".67">
          <path d={etchingPaths} opacity=".69" />
          <path
            d="M1258 98l59-25 9-10m-15 29 22-14 14-19m29 44 22-18 15-8 26-38m-38 68 18-12 14-14 14-20 10-12 8-30m1 4 10 32 16 18 18 7m-5-36 18 24 19 8 23 10"
            opacity=".83"
          />
        </g>
        <path
          d="M1228 105c30-4 54-14 73-26l16-6 9-10 9 3 12-7 13 8 13-4 15 1 23-12 9 1 10-10 9-4 11-12 15-8 24 16 15 6 11 10 14 3 12 11 25 9 19 13"
          stroke="#38363a"
          strokeWidth="1.38"
          fill="none"
        />
      </g>

      <g fill="none" mask={`url(#${id}-wire-mask)`}>
        <g stroke={`url(#${wireInk})`} strokeWidth=".78">
          {contourRows.map((path, index) => (
            <path key={path} d={path} opacity={0.69 - index * 0.025} />
          ))}
          <path d={contourColumns} opacity=".52" />
        </g>
        <g strokeWidth="1.25">
          {crestPaths.map(({ path, ink }) => (
            <path key={path} d={path} stroke={crestInk[ink]} opacity=".87" />
          ))}
        </g>
      </g>

      <g fill="none" stroke="#838b8c" strokeWidth=".8" opacity=".38">
        <path d="M26 0v132M0 24h60M0 50h60M0 77h60M0 103h52M1641 0v108M1618 23h54M1617 49h55M1608 78h64" />
        <path d="M1613 20v66" opacity=".46" />
      </g>
      <path d="M63 18h22m-11-11v22" stroke="#ec1830" strokeWidth="1.28" />
      <path d="M1058 22h30m-15-15v30" stroke="#363e42" strokeWidth="1.3" />
    </svg>
  );
}
