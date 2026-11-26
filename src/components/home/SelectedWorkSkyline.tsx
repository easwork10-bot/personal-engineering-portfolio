import { useId } from "react";

const ink = "#504b4d";
const red = "#ec192c";
const paper = "#fbf8f7";
const blush = "#f5dddf";
const pink = "#ebbbbf";
const amberGlass = "#ffedc8";

function SkylineAtmosphere() {
  const id = useId();
  const sunset = `${id}-sunset`;
  const blushSky = `${id}-blush`;
  const twilight = `${id}-twilight`;

  return (
    <g>
      <defs>
        <radialGradient id={sunset}>
          <stop stopColor="#ffda9b" stopOpacity=".58" />
          <stop offset=".59" stopColor="#f7c2a1" stopOpacity=".23" />
          <stop offset="1" stopColor="#f5c9b2" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={blushSky}>
          <stop stopColor="#e9b8be" stopOpacity=".23" />
          <stop offset="1" stopColor="#e9b8be" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={twilight}>
          <stop stopColor="#9c8db7" stopOpacity=".59" />
          <stop offset=".5" stopColor="#aaa0bc" stopOpacity=".37" />
          <stop offset=".76" stopColor="#beaec5" stopOpacity=".12" />
          <stop offset="1" stopColor="#cebacf" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="110" cy="55" rx="110" ry="55" fill={`url(#${sunset})`} />
      <ellipse cx="361" cy="64" rx="226" ry="63" fill={`url(#${blushSky})`} />
      <ellipse cx="617" cy="62" rx="143" ry="62" fill={`url(#${twilight})`} />

      <g strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M14 13h34M2 23h42m-23 6h35m-18 9h15m64-24h30m-23 20h30M18 89h51"
          fill="none"
          stroke="#eaa583"
          strokeOpacity=".62"
          strokeWidth=".8"
        />
        <circle cx="62" cy="27" r="18" fill="#ffdc95" stroke="#c9562d" strokeWidth="1.25" />
        <g stroke="#866066" strokeWidth=".95">
          <path
            fill="#f9e2d8"
            d="M17 57h8c2-4 6-6 10-5 3-7 12-10 19-6 2 1 3 3 4 4 5-3 11-1 13 3 4-1 9 0 12 4h9Z"
          />
          <path fill="#f3d3cc" d="M103 39h12c1-2 4-3 7-3 2-4 8-5 12-1 4-1 8 1 10 4h7Z" />
        </g>
        <path
          d="M195 20h12c3-5 9-8 15-7 4-7 12-9 18-5 6-9 20-10 27-2l4 5c5-1 11 2 13 6 6-1 10 0 14 3h17Z"
          fill="#f9eeed"
          stroke={ink}
          strokeOpacity=".78"
          strokeWidth="1.05"
        />

        <g fill="#c3b6cf" stroke="#71617a" strokeWidth=".95">
          <path d="M475 24h11c2-3 6-5 10-5 4-4 10-5 15-3 5-7 15-8 21-3 3 1 5 4 6 6 6-2 12 0 15 4l11 1Z" />
          <path d="M673 62h10c2-4 7-6 12-6 3-5 9-7 14-5 6-7 17-6 22 1l2 3c6-1 11 2 13 6l9 1Z" />
        </g>
        <path
          d="M661 10c-10 2-16 11-14 21 2 9 10 15 19 14 6-1 11-4 14-10-6 3-13 2-18-2-6-6-6-15-1-23Z"
          fill="#f39ea7"
          stroke="#59323a"
          strokeWidth="1.2"
        />
        <g fill="#f6c5ca" stroke="#6e404a" strokeWidth=".95">
          <path d="M615 15c1 7 2 8 8 9-6 1-7 3-8 9-1-6-3-8-8-9 5-1 7-2 8-9Z" />
          <path d="M708 12c0 4 2 5 5 5-3 1-5 2-5 5-1-3-2-4-5-5 3 0 4-1 5-5Z" />
        </g>
      </g>
    </g>
  );
}

function Tree({ x, scale = 1 }: { x: number; scale?: number }) {
  return (
    <g transform={`translate(${x} 119) scale(${scale})`}>
      <path
        fill={blush}
        d="M0-13c-4 0-7-2-8-6-7 0-12-5-12-11 0-5 3-9 8-11 0-6 5-10 11-10 7 0 11 4 12 10 5 1 9 6 9 12 0 6-4 10-10 10-2 4-5 6-10 6Z"
      />
      <path fill="none" d="M0 0v-31m0 14-7-7m7 9 7-6" />
    </g>
  );
}

function Studio() {
  return (
    <g>
      <path fill={paper} d="M141 119V72l93-32v79Z" />
      <path fill={blush} d="M234 40l12 8v71h-12Z" />
      <path fill={pink} d="m130 70 105-36 13 11-4 4-10-8-102 34Z" />
      <path stroke={red} strokeWidth="1.8" fill="none" d="m130 70 105-36 13 11" />
      <path fill={blush} d="m169 85 58-21v43h-58Z" />
      <path fill="none" d="M169 96h58m-45-16v27m15-33v33m15-38v38" />
      <path fill="none" strokeOpacity=".48" d="M148 117h80m-83-42 83-28" />
    </g>
  );
}

function Factory() {
  return (
    <g>
      <path fill={pink} d="M374 77V7h14l1 70Z" />
      <path fill={blush} d="M374 7h14v6h-14Z" />
      <path fill="none" stroke={red} d="M375 13h12" />
      <path fill={blush} d="M246 119V95h29v24Z" />
      <path fill={pink} d="M247 93h29v5h-29Z" />
      <path fill={blush} d="M273 119V70l48-29v23l29-20v19l28-18v74Z" />
      <path
        fill={pink}
        stroke="none"
        opacity=".42"
        d="M274 70l47-29v7l-41 25v46h-6Zm47-6 29-20v7l-29 19Zm29-1 28-18v7l-28 18Z"
      />
      <path fill={blush} d="M374 119V75h29v44Z" />
      <path fill={pink} d="M374 75h31v4h-31Z" />
      <path fill={paper} d="M404 119V97l5 3v19Z" />
      <path fill={pink} d="M307 119V95h33v24Zm-53 0v-11h12v11Z" />
      <path fill="none" d="M318 96v23m11-23v23m-69-11v11m-13-18h25" />
      <path
        fill={paper}
        strokeOpacity=".65"
        d="M293 74h8v8h-8ZM350 74h8v8h-8ZM293 93h8v7h-8ZM377 93h15v13h-15Z"
      />
      <path fill={amberGlass} stroke="#b67f62" d="M322 74h8v8h-8ZM351 93h10v7h-10Z" />
      <path d="M383 93v13m-6-6h15" fill="none" strokeOpacity=".65" />
    </g>
  );
}

function Hangar() {
  return (
    <g>
      <path fill={paper} d="M420 119V67c0-16 14-26 31-26 16 0 30 10 30 26v52Z" />
      <path
        fill="none"
        stroke={red}
        strokeWidth="1.8"
        d="M420 68c0-17 14-27 31-27 16 0 30 10 30 27"
      />
      <circle cx="451" cy="69" r="9" fill="none" stroke={red} strokeWidth="1.8" />
      <path fill={blush} d="M420 94h61v25h-61Z" />
      <path fill={paper} d="M438 119V94h25v25Zm12-25v25" />
    </g>
  );
}

function CommunicationsBuilding() {
  return (
    <g>
      <path fill={paper} d="M499 119V78l57-16 55 17v40Z" />
      <path fill="none" stroke={red} strokeWidth="1.8" d="m499 78 57-16 55 17" />
      <path fill="#f8dcb4" d="M519 89h53v14h-53Z" />
      <path fill={amberGlass} stroke="none" d="M533 90h12v5h-12Zm14 7h11v5h-11Z" />
      <path fill="none" d="M532 89v14m14-14v14m13-14v14m-40-7h53" />
      <path fill={blush} d="M592 119V95h12v24Z" />
      <path fill="none" d="m567 64 5-11m-10 8h9l5 5" />
      <path fill={paper} d="M573 56c-7-1-13-5-16-10 6-2 14 1 20 6l3 1c-1 3-4 4-7 3Z" />
      <path fill="none" d="m576 53 10-9m-9 11 9-11m-12 9-4-13 7 9" />
      <circle cx="586" cy="44" r="2.4" fill={red} stroke="none" />
    </g>
  );
}

export function SelectedWorkSkyline() {
  return (
    <svg
      className="selected-work-skyline"
      viewBox="0 0 760 148"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <SkylineAtmosphere />
      <g fill="none" stroke={ink} strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round">
        <Tree x={88} />
        <Tree x={123} scale={0.39} />
        <Studio />
        <Factory />
        <Hangar />
        <Tree x={490} scale={0.34} />
        <CommunicationsBuilding />
        <Tree x={620} scale={0.38} />
        <Tree x={647} scale={0.9} />

        <g strokeOpacity=".72">
          <path d="M0 124c25-2 50-3 77-3h112l33-2h402l30 1c30 0 61 1 93 3l13 1" />
          <path d="M11 123c4-1 5-6 9-4 2-5 6-6 8 0m2 3c0-7 4-8 7-5 1-5 4-6 6-3 1-8 5-8 7 3l5-4 3 7 8 1" />
          <path d="M674 121c3-7 7-8 9-5 2-8 7-12 9-3 3-5 5-4 7 1 4-5 9-2 11 3 5-2 8-1 11 4" />
          <path d="M91 130h20m41 0h25m31 0h13m107 0h27m99 0h20m91 0h18m67 0h15m43 0h18" />
          <path d="M142 142h6m4 0-3-4m9 3-4-10m6 10 1-8m2 8 5-8m0 9 5-4m2 4h4" />
          <path d="M249 136h6m6 0-2-7m5 7 1-11m3 11 4-9m0 9 5-4m3 4h5m-5-3 3-5" />
          <path d="M542 138h6m3 0-3-5m8 5-3-9m6 9 2-12m1 12 4-10m1 10 3-5m4 5h5" />
          <path d="M596 138h9m-235-6h35m13 0h20" />
        </g>
      </g>
    </svg>
  );
}
