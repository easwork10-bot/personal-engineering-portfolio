import { useId } from "react";
import type { AboutArea } from "@/content/portfolio";
import {
  AboutArchitectureFrame,
  ArchitectureFoundations,
  ArchitectureTerrain,
  CodePanel,
  LinuxMark,
  type AboutArtworkEmphasis,
} from "./AboutArchitectureLayers";

type Point = readonly [number, number];
type Cubic = readonly [Point, Point, Point, Point];

const ink = "#292323";
const red = "#ec1825";
const depth = [-43, -18] as const;
const line = (from: Point, to: Point): Cubic => [from, from, to, to];

const zeroOuter: Cubic[] = [
  [
    [312, 183],
    [241, 174],
    [166, 232],
    [142, 310],
  ],
  [
    [142, 310],
    [119, 379],
    [116, 473],
    [137, 547],
  ],
  [
    [137, 547],
    [157, 610],
    [201, 636],
    [261, 627],
  ],
  [
    [261, 627],
    [365, 614],
    [431, 502],
    [438, 379],
  ],
  [
    [438, 379],
    [445, 260],
    [406, 194],
    [312, 183],
  ],
];

const zeroOpening: Cubic[] = [
  [
    [311, 252],
    [270, 260],
    [238, 304],
    [222, 371],
  ],
  [
    [222, 371],
    [207, 428],
    [203, 491],
    [217, 530],
  ],
  [
    [217, 530],
    [229, 564],
    [252, 576],
    [285, 554],
  ],
  [
    [285, 554],
    [338, 520],
    [368, 443],
    [375, 369],
  ],
  [
    [375, 369],
    [380, 300],
    [357, 244],
    [311, 252],
  ],
];

const fiveCrown = line([460, 218], [735, 144]);
const fiveShaft = line([451, 422], [460, 218]);
const fiveBowl: Cubic[] = [
  [
    [532, 369],
    [559, 343],
    [604, 322],
    [641, 323],
  ],
  [
    [641, 323],
    [707, 322],
    [746, 357],
    [755, 412],
  ],
  [
    [755, 412],
    [771, 506],
    [711, 590],
    [627, 629],
  ],
  [
    [627, 629],
    [548, 672],
    [458, 652],
    [420, 585],
  ],
];
const fiveReturn: Cubic[] = [
  [
    [486, 521],
    [510, 557],
    [552, 574],
    [593, 552],
  ],
  [
    [593, 552],
    [635, 530],
    [660, 486],
    [662, 452],
  ],
  [
    [662, 452],
    [665, 413],
    [644, 395],
    [613, 397],
  ],
  [
    [613, 397],
    [584, 398],
    [554, 416],
    [526, 443],
  ],
];
const fiveOuter = [
  fiveCrown,
  line([735, 144], [735, 237]),
  line([735, 237], [548, 285]),
  line([548, 285], [532, 369]),
  ...fiveBowl,
  line([420, 585], [486, 521]),
  ...fiveReturn,
  line([526, 443], [451, 422]),
  fiveShaft,
];

function point(point: Point, offset: Point) {
  return `${point[0] + offset[0]} ${point[1] + offset[1]}`;
}

function curve(segments: readonly Cubic[], offset: Point, command: "M" | "L" = "M") {
  const [first] = segments;
  if (!first) return "";

  return [
    `${command}${point(first[0], offset)}`,
    ...segments.map(
      (segment) =>
        `C${segment
          .slice(1)
          .map((p) => point(p, offset))
          .join(" ")}`,
    ),
  ].join(" ");
}

function surface(segments: readonly Cubic[], offset: Point = depth) {
  const reverse = segments
    .slice()
    .reverse()
    .map(([start, first, second, end]): Cubic => [end, second, first, start]);

  return `${curve(segments, [0, 0])} ${curve(reverse, offset, "L")} Z`;
}

const zeroFace = `${curve(zeroOuter, [0, 0])} Z ${curve(zeroOpening, [0, 0])} Z`;
const zeroRear = `${curve(zeroOuter, depth)} Z ${curve(zeroOpening, depth)} Z`;
const zeroSide = surface(zeroOuter.slice(0, 3));
const zeroRecess = surface(zeroOpening.slice(2));
const zeroSill = surface(zeroOpening.slice(1, 3));
const zeroInnerBevel = surface(zeroOpening.slice(0, 2), [23, 8]);
const fiveFace = `${curve(fiveOuter, [0, 0])} Z`;
const fiveRear = `${curve(fiveOuter, depth)} Z`;
const fiveRecess = surface(fiveReturn);
const fiveInnerBevel = surface(fiveReturn.slice(0, 2), [4, -8]);
const fivePocket = `${curve(fiveReturn, [0, 0])} L457 427 L438 469 Z`;

export function AboutArchitectureIllustration({
  activeArea,
  emphasis,
}: {
  activeArea: AboutArea | null;
  emphasis: AboutArtworkEmphasis;
}) {
  const id = useId();
  const target = (name: string) => `${id}-${name}`;
  const paint = (name: string) => `url(#${target(name)})`;
  const emphasisFor = (area: AboutArea) => (activeArea === area ? emphasis : undefined);
  const routing = emphasisFor("AI / agent tooling");

  return (
    <svg
      className="about-architecture-illustration"
      viewBox="0 0 850 780"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={target("ivory")} x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#fff9f2" />
          <stop offset=".46" stopColor="#fcf0e6" />
          <stop offset="1" stopColor="#e2cac0" />
        </linearGradient>
        <linearGradient id={target("shadow")} x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#665957" />
          <stop offset=".32" stopColor="#a99187" />
          <stop offset=".6" stopColor="#3b3030" />
          <stop offset="1" stopColor="#a6958d" />
        </linearGradient>
        <linearGradient id={target("redwall")} x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#301d20" />
          <stop offset=".37" stopColor="#83151d" />
          <stop offset=".7" stopColor="#d61422" />
          <stop offset="1" stopColor="#f54947" />
        </linearGradient>
        <linearGradient id={target("bevel")} x1="0" y1="0" x2=".74" y2="1">
          <stop stopColor="#251d1d" />
          <stop offset=".41" stopColor="#594244" />
          <stop offset=".74" stopColor="#94443d" />
          <stop offset="1" stopColor="#c19b86" />
        </linearGradient>
        <linearGradient id={target("orbit")} x1="0" x2="1" y1="1" y2="0">
          <stop stopColor="#ed1726" />
          <stop offset=".5" stopColor="#f35a55" />
          <stop offset="1" stopColor="#f2ada5" />
        </linearGradient>
        <pattern id={target("cut-hatch")} patternUnits="userSpaceOnUse" width="4" height="4">
          <path d="M.5 0V4M2.5 0V4" fill="none" stroke="#2a1b20" strokeWidth=".59" />
          <path d="M0 1H4" fill="none" stroke="#fff0e9" strokeWidth=".35" />
        </pattern>
        <pattern id={target("draft-hatch")} patternUnits="userSpaceOnUse" width="15" height="32">
          <path d="M.5 0V32M3 0V32M10 0V32" fill="none" stroke="#a87970" strokeWidth=".48" />
          <path
            d="M0 12.5H9m3 0h3m-6 15h6"
            fill="none"
            stroke="#b56f68"
            strokeWidth=".48"
            opacity=".52"
          />
        </pattern>
        <pattern
          id={target("recess-lines")}
          patternUnits="userSpaceOnUse"
          width="5"
          height="4"
          patternTransform="skewY(-14)"
        >
          <path d="M0 .7H5m-5 2h5" fill="none" stroke="#391a1c" strokeWidth=".46" />
        </pattern>
        <pattern
          id={target("edge-lines")}
          patternUnits="userSpaceOnUse"
          width="4"
          height="5"
          patternTransform="skewY(-17)"
        >
          <path d="M0 1H4m-4 2h4" fill="none" stroke="#392b2b" strokeWidth=".49" />
        </pattern>
        <clipPath id={target("sculpture-face")}>
          <path d={zeroFace} clipRule="evenodd" />
          <path d={fiveFace} />
        </clipPath>
        <clipPath id={target("zero-aperture")}>
          <path d={`${curve(zeroOpening, [0, 0])} Z`} />
        </clipPath>
        <clipPath id={target("five-pocket")}>
          <path d={fivePocket} />
        </clipPath>
      </defs>

      <AboutArchitectureFrame
        routing={routing}
        visualization={emphasisFor("Interactive visualization")}
      />

      {/* Foundation shadows and the far side of the orbit sit behind the structure. */}
      <path d="M49 674 566 503 814 625 332 739Z" fill="#997365" opacity=".085" stroke="#bb8a7e" />
      <path
        d="M149 455C241 421 357 401 469 365C665 304 842 222 800 183C774 165 734 161 700 161"
        fill="none"
        stroke={paint("orbit")}
        strokeWidth="4.5"
        opacity=".68"
      />
      <path
        d="M151 453C268 419 412 388 527 359C664 323 806 340 822 414C836 477 694 541 569 575"
        fill="none"
        stroke="#ea3440"
        strokeWidth="1.1"
        opacity=".68"
      />

      <g stroke={ink} strokeLinejoin="round" strokeWidth="1.35">
        <path d={zeroRear} fill="#555051" fillRule="evenodd" />
        <path d={zeroSide} fill={paint("shadow")} />
        <path d={zeroSide} fill={paint("edge-lines")} opacity=".66" stroke="none" />
        <path
          d="M276 171C207 173 149 223 119 292C101 340 92 406 104 468M273 177C220 177 155 223 124 295C104 349 100 428 111 476"
          fill="none"
          stroke="#f0ddd3"
          opacity=".6"
        />

        <path d={fiveRear} fill="#433938" />
        <path d={surface([fiveCrown])} fill="#fbf2ec" />
        <path d={surface([fiveShaft])} fill={paint("shadow")} />
        <path d={surface([fiveShaft])} fill={paint("edge-lines")} opacity=".64" stroke="none" />
        <path d="M435 217 691 148m-230 75 271-73" fill="none" stroke="#c89f8e" strokeWidth=".68" />
        <path d={surface(fiveBowl.slice(2))} fill="#473637" />
        <path
          d={surface(fiveBowl.slice(2))}
          fill={paint("edge-lines")}
          opacity=".63"
          stroke="none"
        />
        <path d={surface([line([420, 585], [486, 521])])} fill="#a78279" />
      </g>

      <g clipPath={paint("zero-aperture")}>
        <path d={zeroRecess} fill={paint("redwall")} stroke={ink} strokeWidth="1.55" />
        <path d={zeroSill} fill="#624445" stroke={ink} strokeWidth=".7" />
        <path d={zeroRecess} fill={paint("recess-lines")} opacity=".75" />
        <path d="M308 249 357 232 384 263l-9 44c-12-31-31-51-67-58Z" fill="#351f21" opacity=".87" />
        <path d="M221 378c-10 55-11 104-3 146l-5-14c-10-53-6-87 8-132Z" fill="#a76556" />
        <ArchitectureTerrain x={163} y={392} />
        <path d={zeroInnerBevel} fill={paint("bevel")} stroke="#543333" strokeWidth=".55" />
        <path d={zeroInnerBevel} fill={paint("recess-lines")} opacity=".76" />
      </g>
      <g clipPath={paint("five-pocket")}>
        <path d={fiveRecess} fill={paint("redwall")} stroke={ink} strokeWidth="1.3" />
        <path d={fiveRecess} fill={paint("recess-lines")} opacity=".8" />
        <path
          d="M592 390 649 384 674 420 662 444c-9-30-22-47-49-47Z"
          fill="#392024"
          opacity=".77"
        />
        <ArchitectureTerrain x={455} y={417} scale={0.91} basin />
        <path d={fiveInnerBevel} fill={paint("bevel")} opacity=".88" />
      </g>

      <g stroke={ink} strokeWidth="1.45" strokeLinejoin="round">
        <path d={zeroFace} fill={paint("ivory")} fillRule="evenodd" />
        <path d={fiveFace} fill={paint("ivory")} />
        <path
          d={zeroFace}
          fill={paint("draft-hatch")}
          fillRule="evenodd"
          opacity=".3"
          stroke="none"
        />
        <path d={fiveFace} fill={paint("draft-hatch")} opacity=".34" stroke="none" />
        <g clipPath={paint("sculpture-face")} stroke="none">
          <path
            d="M116 418C107 526 147 608 240 622C278 628 318 607 344 587L346 640 151 674 95 552ZM441 592C488 629 557 636 629 610L700 591 648 643 538 662 414 641Z"
            fill={paint("cut-hatch")}
            opacity=".15"
          />
          <path
            d="M256 210c60-21 109-12 145 25v39c-38-37-79-47-124-33Zm434-47 38-15v97l-19 10v-60Z"
            fill={paint("draft-hatch")}
            opacity=".34"
          />
        </g>
        <path
          d="M137 547C157 608 201 634 261 624C365 611 428 500 435 379M534 369C560 343 604 325 641 325C707 325 743 359 752 412"
          fill="none"
          stroke="#fff7f0"
          strokeWidth="2.15"
        />
        <path
          d="M458 242 453 394m-307-58c-17 69-18 131-7 179m418-166c27-19 54-24 76-25"
          fill="none"
          stroke="#a58378"
          strokeWidth=".68"
          opacity=".53"
        />
      </g>

      <path
        d="M126 594C79 582 16 568 19 529C21 499 84 476 151 454M551 334C642 302 805 249 802 207C801 181 742 168 695 158"
        fill="none"
        stroke={paint("orbit")}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M551 334C642 302 805 249 802 207C803 249 645 311 552 343Z"
        fill={red}
        opacity=".94"
      />
      <path
        d="M19 529C14 485 49 456 93 425"
        stroke="#cc4e55"
        strokeWidth=".78"
        fill="none"
        opacity=".59"
      />
      <g
        data-about-detail="routing-nodes"
        data-emphasis={routing}
        fill="#fff8f2"
        stroke="#bd2230"
        strokeWidth="1.8"
      >
        <circle cx="49" cy="494" r="4.8" />
        <circle cx="151" cy="454" r="6.4" fill={red} />
        <circle cx="751" cy="168" r="5.6" fill="#f55354" />
        <circle cx="808" cy="384" r="5.5" />
        <circle cx="801" cy="470" r="4.9" />
      </g>

      <CodePanel emphasis={emphasisFor("Full-stack software")} />
      <LinuxMark emphasis={emphasisFor("Linux / self-hosted infrastructure")} />
      <ArchitectureFoundations
        geo={emphasisFor("Geospatial systems")}
        data={emphasisFor("Data processing")}
      />
    </svg>
  );
}
