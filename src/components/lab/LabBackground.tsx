import { useId } from "react";
import "./lab-background.css";

const crosshairs = [
  { x: "2.45%", y: "8.4%" },
  { x: "48.1%", y: "10.1%" },
  { x: "97.3%", y: "14.3%" },
  { x: "5.55%", y: "69.4%" },
  { x: "95.9%", y: "71.4%" },
];

export function LabDraftingBackdrop() {
  return (
    <div className="lab-drafting-backdrop" aria-hidden="true">
      {crosshairs.map(({ x, y }) => (
        <svg
          key={x}
          className="lab-drafting-backdrop__crosshair"
          viewBox="0 0 100 100"
          style={{ left: x, top: y }}
          focusable="false"
        >
          <path d="M2 50h96M50 2v96" opacity=".17" />
          <path d="M27 50h46M50 27v46" opacity=".64" />
          <circle cx="50" cy="50" r="1.2" fill="currentColor" opacity=".78" stroke="none" />
        </svg>
      ))}
    </div>
  );
}

const skyline =
  "M-4 34 23 26 73 2 121 22 172 35 207 48 255 62 309 82 356 72 414 53 455 64 510 81 565 70 630 91 688 76 737 65 792 78 836 67 865 54 915 43 966 31 1010 49 1057 60 1104 70 1156 80 1210 68 1267 53 1299 40 1342 52 1381 62 1431 53 1495 37 1541 45 1574 26 1629 6 1676 24";

const lightContours = [
  "M-4 83 29 71 73 53 120 45 172 35 205 52 219 75 229 91",
  "M294 89 309 82 338 90 379 99 412 110M417 54l57 17 38 13 19 3 34-17 38 11 26 10",
  "M604 101l26-10 41 13 28 5 33 12M753 91l39-13 28 7 31 13 38 9",
  "M1038 63l19-3 47 10 53 10 35 11 36 7 46 18M1157 80l53-12 24-5 33-10",
  "M1328 90l31-12 22-16 50-9 64-16 46 8 24 17 35 1 29-57",
];

const etchedContours = [
  "M1 62l23-20 30-12 19-28m-58 83 45-26 21-19 40-18m-60 68 16-19 26-14 27-14m23 12-22 26-25 16-26 25m75-64-10 15-16 14m36-15-45 33m88-5-34 20",
  "M187 54l28 10 19 12 53 18m-87-31 25 12 15 13 26 12 39 8m36-30-15 11-38 15m69-22-34 18-12 14m72-33-36 24-10 13m63-49-24 19-17 17m66-16-21 14-18 9",
  "M425 68l40 14 23 9 35 9m-48-17-15 13-18 9m47-9-21 20m69-20 25-12 23-3m-35 18-27 11m53-19 26 11 25 14m28-7 37-25 47-14m-105 43 39-22 31-12m17 30 34-12 36-13",
  "M817 82l42-13 26-10 28-7 53-21m-122 61 43-7 40-15 29-17m5 6-49 36-38 13m57-4 43-17 26-9 42-16m-34 19 35-13 35-1m-10 10 41 12 41 6m-64-7-35 16-19 10",
  "M1150 92l31-12 27-4 17-5 53-21m-62 48 35-20 19-5 27-20m-50 51 29-22 23-12 35-12m-37 38 20-12 23-9 17-6m-29 40 29-13 24-13 30-14m-27 28 41-21 28-9",
  "M1425 94l40-13 21-20 9-24m-23 50-16 13-30 17m58-14 25-17 14-19 21-21m-4 49 31-26 20-16 38-46m-17 56 22-21 23-14m-56 63 24-17 26-12 25-25m-37 65 36-30m-126 29 35-13 12-12",
];

const redFaces = [
  { d: "M172 35 242 57 306 82 372 106 299 95 213 89 193 57Z", angle: -36 },
  { d: "M966 31 1009 49 1049 61 1008 68 950 78 885 99 922 66Z", angle: 48 },
  { d: "M1495 37 1475 60 1455 92 1387 92 1347 97 1407 68 1431 53Z", angle: 35 },
];

export function LabMountains() {
  const id = useId();
  const terrain = `${id}-terrain`;

  return (
    <svg
      className="lab-mountains"
      viewBox="0 0 1672 120"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={terrain} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#19222a" />
          <stop offset=".82" stopColor="#101820" />
          <stop offset="1" stopColor="#0d141a" />
        </linearGradient>
        {redFaces.map(({ angle }) => (
          <pattern
            key={angle}
            id={`${id}-hatch-${angle}`}
            width="6.2"
            height="6.2"
            patternUnits="userSpaceOnUse"
            patternTransform={`rotate(${angle})`}
          >
            <path d="M.7 0v5.6M3.1 .2v6" stroke="#f12e3d" strokeWidth=".76" />
            <path d="M5.1 0v6.2" stroke="#bd2430" strokeWidth=".53" />
          </pattern>
        ))}
      </defs>
      <path d={`${skyline}V124H-4Z`} fill={`url(#${terrain})`} />
      <path
        d="M-3 85 73 53 172 35 228 91 304 83 360 99 415 112 509 81 569 74 628 91 707 119 791 78 867 104 966 31 1057 60 1156 80 1274 119 1349 101 1432 53 1495 37 1541 45 1565 63 1600 63 1629 6 1676 24V124H-3Z"
        fill="#11191f"
        opacity=".58"
      />
      <g fill="none" stroke="#d7bd9f" strokeWidth=".7" opacity=".29" strokeLinejoin="round">
        {etchedContours.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {redFaces.map(({ d, angle }) => (
        <g key={d}>
          <path d={d} fill="#461820" />
          <path
            d={d}
            fill={`url(#${id}-hatch-${angle})`}
            opacity=".93"
            stroke="#c82432"
            strokeWidth=".8"
          />
        </g>
      ))}
      <g fill="none" stroke="#f3e1c7" strokeLinejoin="round" strokeLinecap="round">
        <path d={skyline} strokeWidth="1.65" vectorEffect="non-scaling-stroke" />
        {lightContours.map((d) => (
          <path key={d} d={d} opacity=".68" strokeWidth=".93" vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  );
}
