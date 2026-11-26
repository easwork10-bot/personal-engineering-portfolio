import { useId } from "react";

const RED_ENTRY =
  "M-4 38 29 19Q39 13 50 19L143 76Q151 81 162 81H390Q404 81 416 89L435 102Q445 109 460 109H594";
const BLUE_EXIT =
  "M1104 109h100q15 0 26 7l18 9q10 6 24 6h76q16 0 27-6l29-15q12-6 27-6h55q17 0 29-8l163-88";
const RIGHT_CONTOURS = [
  "M1200 97c30-4 29-30 82-33 31-2 52 3 72-12 24-20 52-25 80-16 21 7 34 25 62 28l57 2",
  "M1213 109c37-2 32-32 81-34 34-1 49 3 70-14 23-18 50-23 76-14 20 6 35 26 64 27l36 1",
  "M1236 115c32-5 28-25 67-27 35-1 47 3 66-13 20-16 48-24 74-16 22 7 31 23 54 24l30 1",
  "M1268 121c11-11 17-21 45-21 25 1 43-1 59-14 22-17 48-25 73-15 16 6 27 19 48 19l20 1",
  "M1303 125c-10-13 26-15 41-16 16-2 23-11 35-18 16-11 45-20 66-10 12 6 20 12 42 15",
];

function draftPoint(u: number, v: number) {
  return `${450 + 316 * u + 411 * v},${130 - 115 * u + 62 * v}`;
}

function DraftGrid({ mask }: { mask: string }) {
  return (
    <g mask={`url(#${mask})`} fill="none" stroke="#a89d9d" strokeWidth=".75" opacity=".29">
      {Array.from({ length: 13 }, (_, index) => {
        const offset = index / 12;
        return (
          <path
            key={index}
            d={`M${draftPoint(offset, 0)} ${draftPoint(offset, 1)}M${draftPoint(0, offset)} ${draftPoint(1, offset)}`}
          />
        );
      })}
    </g>
  );
}

export function AcademicSignalTransition() {
  const id = useId();
  const gridFade = `${id}-grid-fade`;
  const gridMask = `${id}-grid-mask`;
  const pathFade = `${id}-path-fade`;
  const exitFade = `${id}-exit-fade`;
  const contourFade = `${id}-contour-fade`;
  const targetWash = `${id}-target-wash`;

  return (
    <div className="academic-signal-transition" aria-hidden="true">
      <svg viewBox="0 0 1672 184" focusable="false">
        <defs>
          <radialGradient
            id={gridFade}
            cx="830"
            cy="109"
            r="375"
            gradientTransform="matrix(1 0 0 .25 0 81.75)"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="white" stopOpacity=".95" />
            <stop offset=".42" stopColor="white" stopOpacity=".7" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id={gridMask} x="0" y="0" width="1672" height="184" maskUnits="userSpaceOnUse">
            <rect width="1672" height="184" fill={`url(#${gridFade})`} />
          </mask>
          <linearGradient id={pathFade} x1="594" x2="1104" gradientUnits="userSpaceOnUse">
            <stop stopColor="#df3544" />
            <stop offset=".38" stopColor="#d87883" />
            <stop offset=".63" stopColor="#8796b0" />
            <stop offset="1" stopColor="#4774a2" />
          </linearGradient>
          <linearGradient id={exitFade} x1="1104" x2="1672" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6b91b3" />
            <stop offset=".62" stopColor="#7d9bb5" />
            <stop offset=".76" stopColor="#b69b9f" />
            <stop offset="1" stopColor="#ed7780" />
          </linearGradient>
          <linearGradient id={contourFade} x1="1200" x2="1555" gradientUnits="userSpaceOnUse">
            <stop stopColor="#b2a9ac" stopOpacity="0" />
            <stop offset=".47" stopColor="#b2a5a7" stopOpacity=".39" />
            <stop offset="1" stopColor="#c0a9ac" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={targetWash}>
            <stop stopColor="#e8888e" stopOpacity=".21" />
            <stop offset=".58" stopColor="#ef9b9c" stopOpacity=".1" />
            <stop offset="1" stopColor="#f7c9c6" stopOpacity="0" />
          </radialGradient>
        </defs>

        <DraftGrid mask={gridMask} />
        <g fill="none" stroke={`url(#${contourFade})`} strokeWidth=".9">
          {RIGHT_CONTOURS.map((line) => (
            <path key={line} d={line} />
          ))}
        </g>
        <circle cx="835" cy="109" r="44" fill={`url(#${targetWash})`} />
        <g fill="none" strokeWidth=".85">
          <path d="M-3 22 29 4Q40-2 52 5l127 76" stroke="#df5662" opacity=".63" />
          <path d={RED_ENTRY} stroke="#e34352" opacity=".92" vectorEffect="non-scaling-stroke" />
          <path d={BLUE_EXIT} stroke={`url(#${exitFade})`} vectorEffect="non-scaling-stroke" />
          <path d="M1465 144l213-119" stroke="#df7582" opacity=".51" />
        </g>
        <g fill="none" strokeWidth=".8" strokeDasharray="2.8 4.3" opacity=".68">
          <path d="M440 73v30M790 38v33" stroke="#e15b67" />
          <path d="M1146 74v33" stroke="#6286ad" />
        </g>
        <path
          d="M594 109h510"
          fill="none"
          stroke={`url(#${pathFade})`}
          strokeWidth="2"
          strokeDasharray=".8 7.3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <g fill="none" stroke="#d77b86" strokeWidth=".8">
          <circle cx="835" cy="109" r="15" opacity=".47" />
          <circle cx="835" cy="109" r="28" opacity=".32" />
          <circle cx="835" cy="109" r="42" opacity=".17" />
        </g>
        <path d="M828 109h14m-7-7v14" fill="none" stroke="#dc3745" strokeWidth="1.35" />
        <g fill="#fcf7f3" strokeWidth="2.4">
          <rect x="589" y="104" width="10" height="10" stroke="#dd2435" />
          <rect x="1099" y="104" width="10" height="10" stroke="#3e638e" />
        </g>
      </svg>
    </div>
  );
}
