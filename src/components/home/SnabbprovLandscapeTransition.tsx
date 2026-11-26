import { useId } from "react";

// Each control point is [x, upper y, lower y, interior bend]. The bend varies the
// curves between the two envelopes without changing either edge of the field.
const CONTOUR_SEGMENTS = [
  [
    [55, 10, 57, -2],
    [106, 12, 56, 1],
    [175, 36, 65, 5],
  ],
  [
    [244, 60, 84, 4],
    [285, 68, 89, -1],
    [356, 57, 92, -4],
  ],
  [
    [432, 45, 94, -6],
    [494, 21, 83, 4],
    [581, 20, 77, 6],
  ],
  [
    [661, 20, 71, 3],
    [731, 46, 83, -3],
    [802, 56, 93, -5],
  ],
  [
    [875, 62, 101, -5],
    [928, 43, 105, 4],
    [1008, 46, 93, 1],
  ],
  [
    [1114, 46, 79, -3],
    [1198, 72, 91, -2],
    [1294, 77, 96, 3],
  ],
  [
    [1382, 81, 100, 2],
    [1461, 61, 96, -3],
    [1520, 59, 88, -1],
  ],
] as const;

const CONTOUR_COUNT = 27;
const contours = Array.from({ length: CONTOUR_COUNT }, (_, index) => {
  const spread = (index / (CONTOUR_COUNT - 1)) ** 1.16;
  const interior = 4 * spread * (1 - spread);
  const curves = CONTOUR_SEGMENTS.map(
    (points) =>
      `C${points
        .map(([x, upper, lower, bend]) => {
          const y = upper + (lower - upper) * spread + bend * interior;
          return `${x} ${y.toFixed(2)}`;
        })
        .join(" ")}`,
  );
  return {
    path: `M-1 ${(33 + spread * 56).toFixed(2)} ${curves.join(" ")}`,
    opacity: (0.6 - 0.36 * spread) * (index % 3 === 0 ? 1 : 0.81),
    detail: index % 3 !== 0,
  };
});

const SIGNAL =
  "M170 51 C246 73 320 69 393 45 C451 26 512 19 581 19 C675 19 735 42 802 57 C864 71 931 90 1009 87";
const TERRAIN =
  "M-1 89 C90 53 163 52 246 58 C318 63 380 82 477 83 C567 84 639 67 724 67 C824 67 890 89 988 87 C1084 85 1155 71 1243 76 C1331 82 1379 89 1462 79 C1540 69 1606 63 1673 72 V101 H-1Z";

const RIGHT_CONTOURS = [0, 3, 6, 10, 15, 21];

function RockyRidge({ distant, stone, faces }: { distant: string; stone: string; faces: string }) {
  return (
    <g>
      <path
        fill={`url(#${distant})`}
        d="M1315 82c30 0 53-8 71-15l10-5 10 1 11-8 9 1 11-9 8 1 7-5 9 4 9 7 12-1 13 9 17 4 37 16-132 7Z"
      />
      <path
        fill={`url(#${stone})`}
        d="M1408 88c39-5 65-15 93-30l12-8 13-6 8-11 10-5 8-10 13-4 10-7 8 4 9-1 9 8 10-2 11 9 11-2 11-7 10 4 10 10 9 3v48c-50-5-84-2-129 6-49 8-92 5-136 1Z"
      />
      <path
        fill="#42353f"
        opacity=".62"
        d="M1418 87c29-8 51-16 72-26l23-11 12-6-17 18-12 4-21 10c-19 7-35 9-57 11Z"
      />
      <path
        fill={`url(#${faces})`}
        d="m1452 83 48-23 26-16 8-11 10-5 8-10 13-4-15 14-7 13-14 4-16 17Zm77-9 26-27 13-6 7-34 8 4-5 18 8 7-12 10-9 5-5 11Zm57-17 15-39 10-2 11 9-12-3-9 9 1 8Zm42-4-6-28 11-2 11-7 10 4-12 2-5 8 6 10Zm24-13 12-10 9 3v12Z"
      />
      <path
        fill="#b08b97"
        opacity=".24"
        d="m1450 81 44-16 19-15 13-6-13 16-23 9Zm69-11 21-16 16-12-7 14Zm61-14 14-18 7-20-2 18-7 11Zm54-13 8-21 12-2-11 7-3 10Z"
      />
    </g>
  );
}

function RidgeDetails() {
  return (
    <g className="snabbprov-landscape__detail" strokeLinecap="round" strokeLinejoin="round">
      <g fill="none" stroke="#51464d" strokeWidth=".78">
        <path d="M1477 69q0-8-5-12m7 11q1-10 6-15m-3 14 7-7m-20 12q-1-4-5-6m-5 9-5-2" />
        <path d="M1514 55q-1-12-9-16m9 16q1-11 6-21m19-3q0-11 4-17" />
      </g>
      <g fill="var(--snabbprov-signal)">
        <path d="M1508 43c-5 0-8-3-10-7 5-1 9 1 10 7Z" />
        <path d="M1518 38c-1-6 2-11 7-14 1 6-1 11-7 14Z" />
        <path d="M1541 18c1-6 5-10 11-12-1 6-5 11-11 12Z" />
      </g>
    </g>
  );
}

export function SnabbprovLandscapeTransition() {
  const id = useId();
  const field = `${id}-contours`;
  const signal = `${id}-signal`;
  const wash = `${id}-wash`;
  const graphiteLine = `${id}-graphite`;
  const distant = `${id}-distant-ridge`;
  const stone = `${id}-stone`;
  const faces = `${id}-faces`;
  const foothill = `${id}-foothill`;

  return (
    <svg className="snabbprov-landscape" viewBox="0 0 1672 94" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={field} x2="1672" gradientUnits="userSpaceOnUse">
          <stop stopColor="#817780" stopOpacity=".43" />
          <stop offset="8%" stopColor="#857a82" stopOpacity=".78" />
          <stop offset="18%" stopColor="#b4828a" stopOpacity=".36" />
          <stop offset="33%" stopColor="#ee5b69" stopOpacity=".82" />
          <stop offset="47%" stopColor="#e57480" stopOpacity=".72" />
          <stop offset="59%" stopColor="#514850" stopOpacity=".91" />
          <stop offset="73%" stopColor="#776e76" stopOpacity=".62" />
          <stop offset="84%" stopColor="#ce7885" stopOpacity=".31" />
          <stop offset="91%" stopColor="#ce7885" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={signal} x1="170" x2="1009" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ff6470" stopOpacity="0" />
          <stop offset="28%" stopColor="var(--snabbprov-signal)" />
          <stop offset="86%" stopColor="var(--snabbprov-signal)" />
          <stop offset="100%" stopColor="var(--snabbprov-signal)" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={wash} cx="62%" cy="44%" r="49%">
          <stop stopColor="#e97887" stopOpacity=".18" />
          <stop offset="100%" stopColor="#e97887" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={graphiteLine} x1="781" x2="1308" gradientUnits="userSpaceOnUse">
          <stop stopColor="#673e48" stopOpacity="0" />
          <stop offset="31%" stopColor="#3b3037" stopOpacity=".88" />
          <stop offset="65%" stopColor="#453941" stopOpacity=".76" />
          <stop offset="100%" stopColor="#69565e" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={distant} x2="0" y1="43" y2="85" gradientUnits="userSpaceOnUse">
          <stop stopColor="#625668" stopOpacity=".9" />
          <stop offset="66%" stopColor="#826b79" stopOpacity=".58" />
          <stop offset="100%" stopColor="#b78d99" stopOpacity=".07" />
        </linearGradient>
        <linearGradient id={stone} x2="0" y1="7" y2="86" gradientUnits="userSpaceOnUse">
          <stop stopColor="#28252d" />
          <stop offset="45%" stopColor="#504550" />
          <stop offset="85%" stopColor="#967681" stopOpacity=".52" />
          <stop offset="100%" stopColor="#a7828f" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={faces} x2="0" y1="10" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6d606f" stopOpacity=".55" />
          <stop offset="67%" stopColor="#958191" stopOpacity=".39" />
          <stop offset="100%" stopColor="#b08b97" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={foothill} x1="1250" x2="1672" gradientUnits="userSpaceOnUse">
          <stop stopColor="#dd818e" stopOpacity="0" />
          <stop offset="40%" stopColor="#db7787" stopOpacity=".31" />
          <stop offset="75%" stopColor="#ef9ba3" stopOpacity=".67" />
          <stop offset="100%" stopColor="#ef9ba3" stopOpacity=".36" />
        </linearGradient>
      </defs>

      <path d={`${SIGNAL} C834 104 385 110 170 51Z`} fill={`url(#${wash})`} />
      <g fill="none" stroke={`url(#${field})`}>
        {contours.map(({ path, opacity, detail }) => (
          <path
            key={path}
            d={path}
            opacity={opacity}
            className={detail ? "snabbprov-landscape__detail" : undefined}
            strokeWidth=".73"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
      <path
        d={SIGNAL}
        fill="none"
        stroke={`url(#${signal})`}
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M781 58 C856 62 921 44 1008 46 C1114 46 1205 75 1308 78"
        fill="none"
        stroke={`url(#${graphiteLine})`}
        strokeWidth="1.95"
        vectorEffect="non-scaling-stroke"
      />
      <RockyRidge distant={distant} stone={stone} faces={faces} />
      <g fill="none" stroke={`url(#${foothill})`}>
        {RIGHT_CONTOURS.map((rise) => (
          <path
            key={rise}
            className="snabbprov-landscape__detail"
            d={`M1250 ${80 + rise * 0.25} C1392 ${94 + rise * 0.16} 1557 ${44 + rise * 1.19} 1673 ${47 + rise}`}
            strokeWidth=".8"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
      <RidgeDetails />
      <path d={TERRAIN} fill="var(--graphite)" />
    </svg>
  );
}
