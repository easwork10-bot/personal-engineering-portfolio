import { useId } from "react";
import { IsometricTile } from "@/components/geometry/IsometricTile";
import "./snabbprov-flyttradar-transition.css";

const mapOutline =
  "M0 63 102 17q6-3 13-1l94 26 84-25q7-3 14 0l89 26 78-24q7-2 13 0l106 40q4 2 7 4-13 0-21 9l-13 15q-10 13-23 13h-47l-85 24q-6 2-13 0l-95-28-90 27q-6 2-12 0Z";
const frontEdge = "M0 63l201 60q6 2 12 0l90-27 95 28q7 2 13 0l85-24h47q13 0 23-13l13-15q8-9 21-9";
const routePoints = [
  [69, 46, false],
  [120, 77, false],
  [165, 51, false],
  [244, 59, true],
  [301, 67, false],
  [349, 66, true],
] as const;

function ApartmentBlock() {
  return (
    <g transform="translate(102 19)" stroke="#4b4847" strokeLinejoin="round" strokeWidth=".85">
      <path d="M-4 38 19 50 44 40 23 29Z" fill="#72615c" opacity=".18" stroke="none" />
      <path d="M0 0 18-9 37 0 19 9Z" fill="#f8f6f2" />
      <path d="M0 0 19 9v37L0 36Z" fill="#ded6d1" />
      <path d="M19 9 37 0v36L19 46Z" fill="#b8afab" />
      <path d="M0 0 19 9 37 0" fill="none" stroke="#fbf8f3" strokeWidth=".6" />
      {[8, 18, 28].map((row) => (
        <g key={row} fill="#777573" strokeWidth=".45">
          <path
            d={`M4 ${row}l3.5 1.7v4L4 ${row + 4}ZM11 ${row + 3.4}l3.5 1.7v4L11 ${row + 7.4}Z`}
          />
          <path
            d={`M23 ${row + 3.4}l3.5-1.8v4L23 ${row + 7.4}ZM30 ${row}l3.5-1.8v4L30 ${row + 4}Z`}
          />
        </g>
      ))}
      <path d="m15 38 3 1.5V45l-3-1.5zM19.6 39l3.3-1.7v6.5l-3.3 1.6z" fill="#8b827d" />
    </g>
  );
}

function Cottage() {
  return (
    <g transform="translate(469 36)" stroke="#6f4640" strokeLinejoin="round" strokeWidth=".9">
      <path d="m-3 37 25 13 36-13-32-13z" fill="#6e605b" opacity=".17" stroke="none" />
      <path d="m1 17 12-10 13 20v20L1 35Z" fill="#e9bcaa" />
      <path d="m26 27 24-12v20L26 47Z" fill="#f6dac4" />
      <path d="m-2 17 15-14 26-12L24 6Z" fill="#c42525" />
      <path d="m13 3 26-12 14 24-26 13Z" fill="#ee3b2f" />
      <path d="m27 28 26-13M13 3l26-12" fill="none" stroke="#973023" />
      <path
        d="m6 24 4 2v6l-4-2zM18 24l3 2v6l-3-2zM32 30l4-2v6l-4 2zM42 25l4-2v6l-4 2z"
        fill="#fdf1d7"
        strokeWidth=".7"
      />
      <path d="m13 27 4 2v14l-4-2z" fill="#a36d59" strokeWidth=".7" />
    </g>
  );
}

function MapTree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="4" cy="3" rx="13" ry="5" fill="#779044" opacity=".18" />
      <path
        d="M0 1v-15m0 6 4-5"
        fill="none"
        stroke="#706343"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M-8-25c-3-7 2-12 8-12 5-1 10 2 9 9 5 3 7 9 3 13-3 4-8 5-12 3-5 3-12 1-14-4-2-3-1-7 3-9Z"
        fill="#95a454"
        stroke="#667042"
        strokeWidth="1.2"
      />
      <path
        d="M-8-25c-3-7 2-12 8-12 4 0 7 2 8 5-6 0-10 4-9 9 3 1 3 5 1 8-5 3-11 0-11-4-1-2 0-4 3-6Z"
        fill="#afbb6c"
      />
    </g>
  );
}

function LocationPin() {
  return (
    <g transform="translate(394 72)">
      <ellipse rx="33" ry="18" fill="#f9182c" opacity=".19" />
      <ellipse rx="22" ry="11" fill="#ff2638" opacity=".25" />
      <ellipse rx="13" ry="6.5" fill="none" stroke="#f20d21" strokeOpacity=".57" />
      <ellipse rx="5.5" ry="3" fill="#d81422" opacity=".65" />
      <path
        d="M0 2C-6-10-22-25-22-41a22 22 0 1 1 44 0C22-25 6-10 0 2Z"
        fill="#fb1124"
        stroke="#ad1721"
        strokeWidth="1.25"
      />
      <path
        d="M0 2C-6-10-22-25-22-41c0-9 5-17 14-20-3 4-5 9-5 15 0 14 6 26 13 48Z"
        fill="#d70b1c"
      />
      <circle cy="-41" r="11.7" fill="#fff7f1" stroke="#b90f20" strokeWidth="1.5" />
      <circle cy="-41" r="5.8" fill="#f01124" />
    </g>
  );
}

/** The route leaving the workflow becomes the first mark on the FlyttRadar map. */
export function SnabbprovFlyttRadarTransition() {
  const id = useId();
  const clip = `${id}-map-clip`;
  const paper = `${id}-map-paper`;
  const shade = `${id}-map-shade`;

  return (
    <div className="sp-flytt-handoff" aria-hidden="true">
      <svg className="sp-flytt-handoff__map" viewBox="0 0 600 147" focusable="false">
        <defs>
          <clipPath id={clip}>
            <path d={mapOutline} />
          </clipPath>
          <linearGradient id={paper} x2=".72" y2="1">
            <stop stopColor="#fdf9f5" />
            <stop offset="1" stopColor="#eee1db" />
          </linearGradient>
          <filter id={shade} x="-20%" y="-60%" width="140%" height="220%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>

        <ellipse
          cx="299"
          cy="102"
          rx="242"
          ry="28"
          fill="#984752"
          opacity=".25"
          filter={`url(#${shade})`}
        />
        <path
          d={frontEdge}
          fill="none"
          stroke="#7f6a6f"
          strokeWidth="4"
          transform="translate(0 2)"
        />
        <path d={mapOutline} fill={`url(#${paper})`} />
        <g clipPath={`url(#${clip})`}>
          <path d="M107 15 209 42 212 126 111 95Z" fill="#ecd9d1" opacity=".57" />
          <path d="M300 14 396 43 405 127 303 96Z" fill="#f0ddd3" opacity=".52" />
          <path d="M480 17 599 62 543 101 496 100Z" fill="#faede4" opacity=".72" />
          <path
            d="M433 88q29-30 51-32l30-1 40 15-12 10-29-3-29 11-25 1-16 7Z"
            fill="#d9e0b4"
            opacity=".77"
          />
          <path
            d="M25 86 111 50l104 27 86-29 109 36 78-28 73 22M70 105l44-28 98 25 89-30 106 33 84-29 46 13M105 11l11 87m93-56 3 86M300 14l3 85m93-59 10 88m73-115 17 91"
            fill="none"
            stroke="#fffdf9"
            strokeWidth="3"
            strokeLinejoin="round"
            opacity=".85"
          />
          <path
            d="m72 53 83-21m-112 48 64-28m39 53 18-73m20 80 9-60m55 61 11-56m16 48-2-74M326 89l9-63m-1 35 62-18m-50 69 17-70m72 68 9-81m-16 58 54-20m41 26 14-42m-28 5 58 15"
            fill="none"
            stroke="#fffaf6"
            strokeWidth="1.05"
            opacity=".92"
          />
        </g>
        <path d={mapOutline} fill="none" stroke="#9b8d87" strokeWidth="1" strokeLinejoin="round" />
        <path
          d="M0 63l201 60q6 2 12 0m283-23h47q13 0 23-13l13-15q8-9 21-9"
          fill="none"
          stroke="var(--handoff-red)"
          strokeWidth="2.35"
        />

        <path
          d="M0 63 69 46l51 31 45-26 79 8 57 8 48-1 45 6"
          fill="none"
          stroke="#fc2336"
          strokeWidth="1.6"
          strokeDasharray="9 5"
          strokeLinecap="round"
        />
        {routePoints.map(([x, y, filled]) => (
          <g key={x}>
            <ellipse cx={x} cy={y} rx="7.3" ry="4.7" fill="#fa2736" opacity=".2" />
            <ellipse
              cx={x}
              cy={y}
              rx={filled ? 6.1 : 5.6}
              ry={filled ? 4.5 : 3.4}
              fill={filled ? "#fb1225" : "#fff8f2"}
              stroke="#f42436"
              strokeWidth="1"
            />
            {!filled && <ellipse cx={x} cy={y} rx="2.05" ry="1.4" fill="#f6192a" />}
          </g>
        ))}

        <ApartmentBlock />
        <IsometricTile
          size={34}
          depth={0.45}
          tile={{ col: 0, row: 0, x: 197, y: 67, tone: 5, opacity: 1, shadow: 0.76 }}
        />
        <MapTree x={534} y={55} />
        <Cottage />
        <MapTree x={451} y={83} scale={0.92} />
        <LocationPin />
      </svg>
    </div>
  );
}
