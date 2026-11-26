const ink = "#312b2a";
const red = "#ed1726";
const rose = "#d28782";
const paper = "#fcf6ee";

function ApplicationLayer({
  offset,
  top,
  front,
  side,
}: {
  offset: number;
  top: string;
  front: string;
  side: string;
}) {
  return (
    <g transform={`translate(0 ${offset})`} stroke={ink} strokeWidth=".9" strokeLinejoin="round">
      <path d="M7 35 35 49v4L7 39Z" fill={front} />
      <path d="m35 49 51-26v4L35 53Z" fill={side} />
      <path d="m7 35 51-26 28 14-51 26Z" fill={top} />
    </g>
  );
}

function ApplicationStack() {
  return (
    <>
      <path d="m8 55 56-28 26 13 1 4-55 25Z" fill="#ab9083" opacity=".16" />
      <ApplicationLayer offset={16} top="#ddcabf" front="#b6a095" side="#75665f" />
      <ApplicationLayer offset={3} top={paper} front="#e9d9ca" side="#ae9184" />
      <path d="m18 30 40-21 28 14-40 20Z" fill="#f8ece3" stroke="#9d8980" strokeWidth=".82" />
      <path d="m59 7 27 13-28 14-27-13Z" fill={red} stroke="#bb1a24" strokeWidth=".9" />
      <path d="m31 21 27 13v3L31 24Z" fill="#df1928" />
      <path d="m58 34 28-14v3L58 37Z" fill="#ae151e" />
      <path
        d="m40 21 18-9 16 8-18 9Zm8 0 9-5 9 4-8 5Z"
        fill="none"
        stroke="#ffacaa"
        strokeWidth=".64"
      />
      <path d="m31 21 28-14 27 13-12 6-26-13Z" fill="#ffd1be" opacity=".29" />
      <path
        d="m19 35 15 7m-11-9 12 6M10 49l25 12 47-23"
        fill="none"
        stroke="#b9a79d"
        strokeWidth=".75"
      />
    </>
  );
}

function AgentNode({ x, y, muted = false }: { x: number; y: number; muted?: boolean }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      stroke={muted ? "#9f514b" : ink}
      strokeWidth=".9"
      strokeLinejoin="round"
    >
      <path d="M0-6 5-3v6L0 6l-5-3v-6Z" fill={muted ? "#d99c94" : "#d51f2b"} />
      <path d="m0 0 5-3v6L0 6Z" fill={muted ? "#b56c62" : "#a61725"} />
      <path d="M0-6 5-3 0 0l-5-3Z" fill={muted ? "#ecc3b6" : "#ff756d"} />
    </g>
  );
}

function AgentNetwork() {
  return (
    <>
      <path d="m48 9 31 19v22L48 65 17 50V28Z" fill="#fae9e2" fillOpacity=".56" />
      <path
        d="m48 9 31 19v22L48 65 17 50V28Zm0 0v56M17 28l62 22m0-22L17 50M17 28l31 37m31-37L48 65"
        fill="none"
        stroke={rose}
        strokeWidth=".75"
      />
      <path
        d="M48 9v30m0 0 31-11m-31 11-31-11m31 11v26"
        fill="none"
        stroke="#b65854"
        strokeWidth=".9"
        strokeDasharray="1.7 1.7"
      />
      <path d="M13 50h8m-4-4v8m58-4h8m-4-4v8" fill="none" stroke="#af817b" strokeWidth=".7" />
      <AgentNode x={48} y={9} />
      <AgentNode x={17} y={28} />
      <AgentNode x={79} y={28} />
      <AgentNode x={48} y={65} />
      <AgentNode x={48} y={39} muted />
    </>
  );
}

function TopographicMap() {
  return (
    <>
      <path d="m5 45 41-26 46 21-45 29Z" fill="#b69b8e" opacity=".17" />
      <path
        d="m4 41 40-25 46 23-43 28-43-22Z"
        fill="#e5d3c7"
        stroke={ink}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="m4 41 40-25 46 23-43 25Z"
        fill={paper}
        stroke={ink}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="m19 46 21-23m3 36 24-30m-48 1 49 22M11 37l48 23"
        fill="none"
        stroke="#d4b1a4"
        strokeWidth=".6"
      />
      <path
        d="M14 42c15-2 13-15 25-15 10 0 6 7 14 12 5 3 15 2 22 8M18 44c13-2 14-15 23-14 7 1 6 8 13 12 7 3 14 3 17 7M23 47c12-3 13-14 18-14 5 0 5 9 10 12 5 3 11 3 16 6M28 50c9-5 12-12 14-12 2 0 3 7 8 10l11 6M35 53c5-5 6-10 8-9s3 8 13 12M42 56c1-2 2-7 4-5s3 4 6 6"
        fill="none"
        stroke="#a48980"
        strokeWidth=".84"
        strokeLinecap="round"
      />
      <path d="M27 54c8-4 16 2 24 0 13-2 11-10 18-13" fill="none" stroke={rose} strokeWidth=".85" />
      <path
        d="M12 40c9 0 13-14 25-15m-7 23c3-2 7-12 12-12m1 16 6-4m1 13c13-3 18-9 29-12"
        fill="none"
        stroke="#b89183"
        strokeWidth=".52"
      />
      <ellipse cx="66" cy="43" rx="8.5" ry="2.7" fill="#c94f49" opacity=".26" />
      <path
        d="M66 44c-3.4-6.2-10-11.8-10-20.2a10 10 0 0 1 20 0c0 8.4-6.6 14-10 20.2Z"
        fill={red}
        stroke="#9e1a24"
        strokeWidth="1.05"
      />
      <circle cx="66" cy="24" r="3.45" fill="#fff7ed" />
    </>
  );
}

function StorageCylinder({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="23" cy="44" rx="24" ry="8" fill="#ab8d80" opacity=".16" />
      <path d="M2 9h43v35c0 11-43 11-43 0Z" fill="#eadbd0" stroke={ink} strokeWidth="1.3" />
      <path d="M31 11h13v33c-1 4-6 6-13 6Z" fill="#9d796c" fillOpacity=".24" />
      <path d="M8 13h7v34l-7-3Z" fill="#fff7ed" fillOpacity=".62" />
      <path
        d="M3 18c4.2 10 37.6 10 41 0v4.5c-4.3 9.5-36.9 9.5-41 0Zm0 13c4.2 10 37.6 10 41 0v4.5c-4.3 9.5-36.9 9.5-41 0Z"
        fill={red}
      />
      <path
        d="M4 25c8 6 26 6 36 3m-35 10c8 5 26 5 34 2"
        fill="none"
        stroke="#81716b"
        strokeOpacity=".7"
        strokeWidth=".7"
      />
      <ellipse cx="23.5" cy="9" rx="21.5" ry="8.3" fill={paper} stroke={ink} strokeWidth="1.2" />
      <path d="M7 9c3-7 28-7 33 0" fill="none" stroke="#e0c3b6" strokeWidth=".8" />
      <path d="M10 26v3m0 10v3" stroke="#fff7ed" strokeWidth="1.15" strokeLinecap="round" />
    </g>
  );
}

function DataStorage() {
  return (
    <>
      <StorageCylinder x={13} y={9} />
      <StorageCylinder x={49} y={31} scale={0.71} />
    </>
  );
}

function ChartBar({
  x,
  y,
  height,
  top,
  front,
  side,
}: {
  x: number;
  y: number;
  height: number;
  top: string;
  front: string;
  side: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={ink} strokeWidth="1.05" strokeLinejoin="round">
      <path d={`M0 0v${-height}l-11-5v${height}Z`} fill={front} />
      <path d={`M0 0v${-height}l12-6v${height}Z`} fill={side} />
      <path d={`M0 ${-height}l12-6-11-5-12 6Z`} fill={top} />
      <path
        d={`m3 ${-height + 1} 6-3m-15 1 2 1`}
        fill="none"
        stroke="#fff7ed"
        strokeWidth=".7"
        strokeOpacity=".7"
      />
    </g>
  );
}

function BarChart() {
  return (
    <>
      <path d="m11 61 61-31 18 9-1 9-58 22Z" fill="#c49d90" opacity=".19" />
      <path
        d="m15 60 61-31 12 6m-65 31 62-30M47 44l13 7"
        fill="none"
        stroke="#c9aaa0"
        strokeWidth=".83"
      />
      <path
        d="m15 60 17 8 54-27m-57 11 19 9m-1-18 19 9"
        fill="none"
        stroke="#926b5e"
        strokeWidth=".55"
      />
      <ChartBar x={73} y={51} height={38} top="#ffada5" front="#f66a65" side="#d91a28" />
      <ChartBar x={51} y={58} height={28} top="#fff0e5" front="#e8b8aa" side="#bb6e61" />
      <ChartBar x={29} y={66} height={18} top={paper} front="#eee1d4" side="#cfb7a8" />
    </>
  );
}

function TerminalWindow() {
  return (
    <>
      <path d="m14 59 64-12 10 11-8 6-67-2Z" fill="#ac8177" opacity=".18" />
      <path
        d="M15 14 80 12l5 2v47l-5 3H15Z"
        fill="#71615a"
        stroke={ink}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path d="M15 14h65v50H15Z" fill="#423b39" stroke={ink} strokeWidth="1.25" />
      <path d="M19 27h57v32H19Z" fill="#383231" stroke="#88726b" strokeWidth=".65" />
      <path d="M15 14h65v11H15Z" fill={paper} stroke={ink} strokeWidth="1.1" />
      <path d="M56 20h16M76 61h-9" stroke="#aa8f85" strokeWidth=".88" strokeLinecap="round" />
      <circle cx="22" cy="19.5" r="1.9" fill={red} />
      <circle cx="29" cy="19.5" r="1.9" fill={red} />
      <circle cx="36" cy="19.5" r="1.9" fill="#d28b84" />
      <path
        d="m26 34 7.6 6.7-7.6 6.7m12.5.8h11.5"
        fill="none"
        stroke="#fff0e5"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M57 35h12m-12 4h9m-9 5h6" stroke="#b48982" strokeWidth=".8" strokeLinecap="round" />
    </>
  );
}

const icons = [
  ApplicationStack,
  AgentNetwork,
  TopographicMap,
  DataStorage,
  BarChart,
  TerminalWindow,
];

export function AboutEngineeringIcon({ index }: { index: number }) {
  const Illustration = icons[index];
  if (!Illustration) return null;

  return (
    <svg
      className="about-engineering-icon"
      viewBox="0 0 96 72"
      aria-hidden="true"
      focusable="false"
    >
      <Illustration />
    </svg>
  );
}
