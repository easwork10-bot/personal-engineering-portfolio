import { useId } from "react";

const ink = "#2d2828";
const red = "#eb1a28";
const paper = "#f8eee8";
const shadow = "#b49d96";

export type AboutArtworkEmphasis = "preview" | "selected";

function Satellite() {
  return (
    <g transform="translate(699 70) rotate(26)" stroke={ink} strokeLinejoin="round">
      <path d="M-73-9H73V8H-73Z" fill="#6b554e" strokeWidth="1.4" />
      <path d="M-72-11H-18V7H-72ZM18-11H73V7H18Z" fill="#423c39" strokeWidth="1.4" />
      <path
        d="M-66-10V7M-55-10V7M-44-10V7M-33-10V7M-22-10V7M21-10V7M32-10V7M43-10V7M54-10V7M65-10V7M-72-2H-18M19-2H73"
        fill="none"
        stroke="#cbb6ab"
        strokeWidth=".75"
      />
      <path d="M-13-26 10-27 17-16V22L11 28-13 25Z" fill="#3e3432" strokeWidth="1.6" />
      <path d="M-16-23 9-24 11 23-15 21Z" fill={paper} strokeWidth="1.45" />
      <path d="M-16-12 10-13V-2L-16-1Z" fill={red} strokeWidth=".8" />
      <path d="M-13 6-4 5M-13 10-8 9M7 23v10m-4-3h10" fill="none" strokeWidth="1.1" />
      <circle cx="1" cy="14" r="2.8" fill="#e78979" strokeWidth=".7" />
      <path d="M-13-24 6-25l5 6-25 1Zm23 10 5 3v13l-5-2Z" fill="#d6b5a6" strokeWidth=".65" />
      <path
        d="M-69 5h45m46 0h47M-2 25h9m-16-5h6M13-20l7-5"
        fill="none"
        stroke="#a9948d"
        strokeWidth=".8"
      />
      <circle cx="20" cy="-25" r="1.5" fill={red} strokeWidth=".6" />
    </g>
  );
}

function Crosshair({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke={red}>
      <path d="M-27 0h14m26 0h15M0-26v14m0 24v15" strokeWidth=".9" />
      <circle r="6" fill="#fdf7f1" strokeWidth="1.9" />
      <circle r="2.1" fill={red} stroke="none" />
    </g>
  );
}

export function AboutArchitectureFrame({
  routing,
  visualization,
}: {
  routing: AboutArtworkEmphasis | undefined;
  visualization: AboutArtworkEmphasis | undefined;
}) {
  const id = useId();
  const gridId = `${id}-ground-grid`;
  const gridFade = `${id}-ground-fade`;
  const sheetId = `${id}-survey-sheet`;
  const sheet = "M219 90 319 126 219 163 115 126Z";

  return (
    <g fill="none">
      <defs>
        <clipPath id={gridId}>
          <path d="M0 622 506 463 850 606V716L527 780H164L0 734Z" />
        </clipPath>
        <radialGradient id={gridFade} cx=".53" cy=".53" r=".54">
          <stop offset=".4" stopColor="white" />
          <stop offset=".79" stopColor="white" stopOpacity=".48" />
          <stop offset="1" stopColor="black" />
        </radialGradient>
        <mask
          id={`${id}-floor-mask`}
          maskUnits="userSpaceOnUse"
          x="0"
          y="460"
          width="850"
          height="320"
        >
          <rect x="0" y="460" width="850" height="320" fill={`url(#${gridFade})`} />
        </mask>
        <clipPath id={sheetId}>
          <path d={sheet} />
        </clipPath>
      </defs>
      <g
        clipPath={`url(#${gridId})`}
        mask={`url(#${id}-floor-mask)`}
        stroke="#b98e82"
        strokeWidth=".72"
        opacity=".62"
      >
        {Array.from({ length: 29 }, (_, index) => (
          <path key={`diagonal-${index}`} d={`M${index * 38 - 490} 518l660 270`} />
        ))}
        {Array.from({ length: 21 }, (_, index) => (
          <path key={`cross-${index}`} d={`M${index * 44 - 175} 764l747-237`} />
        ))}
      </g>
      <path
        d="M53 690 335 755 818 621M693 144V624M749 108v478M791 159v458"
        stroke="#bd8c82"
        strokeWidth=".68"
        strokeDasharray="4 6"
        opacity=".45"
      />
      <path
        data-about-detail="routing-arc"
        data-emphasis={routing}
        d="M341 126C393 1 578 0 676 126"
        stroke="#382c2e"
        strokeWidth="1.05"
        strokeDasharray="7 5"
      />
      <path
        d="M137 80v167m169-166v132M219 48v191"
        stroke="#ac7770"
        strokeWidth=".81"
        strokeDasharray="4 4"
      />
      <g stroke={ink} strokeWidth="1.35" strokeLinejoin="round">
        <path d="M219 48 311 82 219 116 126 83Z" fill="#faeee7" fillOpacity=".47" />
        <path d="M219 128 311 163 219 199 126 163Z" fill="#f5eee7" fillOpacity=".53" />
        <path
          data-about-detail="visualization-layers"
          data-emphasis={visualization}
          d={sheet}
          fill="#f1837d"
          stroke="#ca4247"
        />
        <g clipPath={`url(#${sheetId})`}>
          <path
            d="m124 132 98-38m-87 44 104-39m-91 44 104-39m-92 44 105-39m-92 44 106-39m-89 44 104-39m-91 44 105-40m-186-5 80 32m-61-42 89 38m-69-45 92 39m-67-49 91 40m-67-49 94 43"
            stroke="#a94242"
            strokeWidth=".4"
            opacity=".55"
          />
          <path
            d="M158 134c-20-7 9-22 32-22 16 0 24-11 40-9 25 3 30 17 54 19 26 3 16 12-6 16-30 5-37-1-61 7-16 5-43-2-59-11Z"
            fill="#e9625b"
            stroke="none"
          />
          <g fill="none" stroke="#fff3e9" strokeWidth=".76">
            {Array.from({ length: 7 }, (_, index) => (
              <path
                key={index}
                transform={`translate(219 125) scale(${(100 + index * 21) / 100}) translate(-219 -125)`}
                d="M205 129c-15-5 1-11 8-11 8 0 11-5 19-3 12 3 7 7 19 8 10 2 7 7-2 8-9 2-14 0-23 3-7 2-15-3-21-5Z"
              />
            ))}
            <path d="M107 130c20-8 22-5 35-12 11-5 17 0 29-7m77 35c22-4 27 3 44-4 10-5 17-3 29-6m-174 10c14-6 18 2 36 1 14-1 21 2 34 8" />
          </g>
        </g>
        <path
          d="M137 84 220 116l83-31M137 164l82 30 83-31"
          fill="none"
          stroke="#9d7772"
          opacity=".68"
          strokeWidth=".68"
        />
      </g>
      <path d="M99 198v209M339 69V205" stroke={ink} strokeWidth="1" />
      <path d="M98 198 137 188M339 131 273 155" stroke="#867572" strokeWidth=".85" />
      <g fill={red} stroke={ink} strokeWidth="1.4">
        <circle cx="99" cy="198" r="3.2" />
        <circle cx="339" cy="131" r="6.3" />
        <circle cx="337" cy="129" r="1.8" fill="#fff5ee" stroke="none" />
      </g>
      <path
        d="M63 87V49h39m688 38V49h-39M43 706v39h38m709-39v39h-39"
        stroke={red}
        strokeWidth="2.65"
      />
      <Crosshair x={295} y={36} />
      <Crosshair x={296} y={748} />
      <Satellite />
    </g>
  );
}

const mountains =
  "M0 95 18 76 29 66 44 73 61 45 79 29 91 33 110 57 123 48 151 22 171 0 186 17 206 46 222 57 240 81 253 110 233 133 15 124Z";

export function ArchitectureTerrain({
  x,
  y,
  scale = 1,
  basin = false,
}: {
  x: number;
  y: number;
  scale?: number;
  basin?: boolean;
}) {
  const id = useId();
  const terrainId = `${id}-terrain`;
  const floorId = `${id}-terrain-floor`;
  const floor = "M3 111 59 126 110 107 150 106 218 88 267 109 244 155 102 181 0 150Z";

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <clipPath id={terrainId}>
          <path d={mountains} />
        </clipPath>
        <clipPath id={floorId}>
          <path d={floor} />
        </clipPath>
        <linearGradient id={`${id}-red-earth`} x1="0" y1=".9" x2="1" y2="0">
          <stop stopColor="#e4303a" />
          <stop offset=".57" stopColor="#ef403f" />
          <stop offset="1" stopColor="#9d202b" />
        </linearGradient>
      </defs>
      <path d="M7 87 250 67 275 112 242 196 84 190 0 153Z" fill="#f6dbd1" />
      <path d={floor} fill={`url(#${id}-red-earth)`} />
      <g clipPath={`url(#${floorId})`} fill="none" stroke="#fce2d9" strokeWidth=".65" opacity=".76">
        {Array.from({ length: 21 }, (_, index) => (
          <path key={`terrain-u-${index}`} d={`M${index * 15 - 91} 82l${84 + index * 2} 113`} />
        ))}
        {Array.from({ length: 16 }, (_, index) => (
          <path key={`terrain-v-${index}`} d={`M-11 ${index * 6 + 106}l282-72`} />
        ))}
      </g>
      <path
        d={
          basin
            ? "M0 95 24 62 44 81 66 48 81 53 128 91 148 44 179 23 211 61 253 88v27H0Z"
            : "M0 94 25 50 45 67l32-12 32 13 29-43 31 35 18-12 37 15 29 30v30H0Z"
        }
        fill="#877370"
        opacity=".7"
      />
      <path d={mountains} fill="#f8eae0" stroke={ink} strokeWidth="1.15" strokeLinejoin="round" />
      <g clipPath={`url(#${terrainId})`}>
        <path
          d="M15 128 79 29l8 40 24 22 8 29Zm59 3 17-98 36 46 20 46Zm43-16L171 0l-1 31 21 31 17 48Z"
          fill="#bd9c90"
          opacity=".56"
        />
        <path
          d="M81 116c23-7 44-12 57-19s18-15 31-22l26-23 14 21c14 6 27 3 35 15l18 37-100 25Z"
          fill="#ec4145"
          opacity=".94"
        />
        <path
          d="M110 115c29-3 55-29 75-28s26 17 53 6m-125 27c33-5 54-27 73-28 19-1 27 21 59 8m-115 26c28-7 40-21 57-22s28 17 57 8m-104 18c20-8 36-20 51-18s26 11 55 7"
          fill="none"
          stroke="#ffb6ac"
          strokeWidth=".74"
          opacity=".76"
        />
        <path
          d="M10 113 29 79l10 9 24-21 17-31 3 24-14 23-21 14 13 14Z M121 94l12-24 13-16 26-46 2 19-9 13-6 15-12 12-9 20-11 15Z"
          fill="#fff5ec"
          opacity=".85"
        />
        <path
          d="M79 32 94 41l20 22 10-15 3 19-10 18-17-4-17-21Zm91-29 17 22 4 19 16 14 13 19 16 17-16-7-20-22-18-10-5-26Z"
          fill="#625354"
          opacity=".56"
        />
        <g fill="none" stroke="#503839" strokeWidth=".53" opacity=".67">
          {Array.from({ length: 18 }, (_, index) => (
            <path
              key={`ridge-${index}`}
              d={`M${index * 1.8 - 7} ${91 + index * 2.4}c25-3 50-${48 + (index % 4)} 70-42 16 5 10 ${22 + (index % 5)} 36 18 26-13 42-70 59-64 12 1 19 34 37 39 10 4 16 6 21 12`}
            />
          ))}
        </g>
        <path
          d="m12 95 30-21 36-44 12 6 20 21 15-8 47-48 20 36 18 12 10 8m-179 64 44-55 26 23 63-55 24 40 18 5 26 23"
          fill="none"
          stroke="#78453e"
          strokeWidth="1.05"
        />
      </g>
    </g>
  );
}

export function CodePanel({ emphasis }: { emphasis: AboutArtworkEmphasis | undefined }) {
  return (
    <g stroke={ink} strokeWidth="1.35" strokeLinejoin="round">
      <path d="M451 165 496 149 524 159 478 175Z" fill="#faf0e9" />
      <path d="M451 165 478 175v68l-27-10Z" fill="#c6ada2" />
      <path d="M478 175 524 159v69l-46 15Z" fill="#f5d9cf" />
      <path
        d="M516 139 578 116v79l-62 22Z"
        fill="#f09a8d"
        fillOpacity=".2"
        stroke="#d57b73"
        strokeWidth=".76"
      />
      <path d="M481 226 684 165 699 174 497 237Z" fill="#fff6ef" />
      <path d="M481 226 497 237v79l-16-12Z" fill="#8f6f69" />
      <path d="M489 311 653 264v12l-163 51Z" fill="#a68175" />
      <path d="M497 237 699 174v79l-202 63Z" fill="#4c4039" />
      <path
        data-about-detail="code-panel"
        data-emphasis={emphasis}
        d="M505 242 651 197v69l-146 45Z"
        fill="#382f2a"
        stroke="#655049"
        strokeWidth=".85"
      />
      <path d="M500 239 655 191m-153 123 154-48" stroke="#a48875" strokeWidth=".52" />
      <g
        transform="matrix(1 -.313 0 1 513 258)"
        fill="none"
        stroke="#f8ebe1"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="m11 2-9 7 9 7m18-14 9 7-9 7M24 0l-8 19" />
        <path
          d="M3 26h47m7 0h71M9 36h69M10 46h96"
          strokeDasharray="4 8 27 9 55"
          strokeWidth="3.1"
        />
        <path d="M41 26h22m-8 10h25m6 10h21" stroke={red} strokeWidth="3" />
      </g>
      <path d="M658 188 699 174v79l-41 14Z" fill="#f0d6ca" />
      <path
        d="M666 186v77m8-80v78m8-80v77m8-79v78m-33-53 42-13m-42 22 42-13m-42 28 42-13m-42 21 42-13"
        fill="none"
        stroke="#aa7169"
        strokeWidth=".55"
        opacity=".64"
      />
      <g fill="#b0907f" stroke="#5e4941" strokeWidth=".55">
        <circle cx="664" cy="193" r="1.4" />
        <circle cx="692" cy="184" r="1.4" />
        <circle cx="664" cy="262" r="1.4" />
        <circle cx="692" cy="253" r="1.4" />
      </g>
    </g>
  );
}

export function LinuxMark({ emphasis }: { emphasis: AboutArtworkEmphasis | undefined }) {
  return (
    <g
      transform="translate(706 410) scale(.86)"
      stroke="#3e3030"
      strokeWidth="1.28"
      strokeLinejoin="round"
    >
      <path
        data-about-detail="linux-penguin"
        data-emphasis={emphasis}
        d="M-18 28c-3-8 2-21 6-28 2-5 2-12 5-19 4-8 16-7 19 0 3 6 3 15 5 20 5 9 7 18 1 26Z"
        fill="#211b1d"
      />
      <path
        d="M-13 18c1-9 6-17 8-23l2-7c1-2 3-2 5 0 3-2 5-3 7 0 3 7 1 10 6 17 2 4 5 12 0 20-5 8-25 8-28-7Z"
        fill="#fff2e7"
      />
      <path
        d="M-17 19c-5 0-8 8-12 9-2 4 3 5 9 5l9 2c5 0 7-4 4-8l-5-5m28-2c6 0 8 6 12 9 3 4-2 5-8 5l-9 2c-4-1-6-5-3-8l5-5"
        fill="#e9b392"
      />
      <ellipse cx="-3" cy="-13" rx="3.5" ry="5.1" fill="#fff6ed" />
      <ellipse cx="5.5" cy="-13" rx="3.8" ry="5.3" fill="#fff6ed" />
      <path d="M-4-12v2m9-2v2" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M-6-6 1-9l8 3-7 4Z" fill="#e7a06c" />
    </g>
  );
}

function Stairs() {
  const stepCount = 8;
  const origin = [223, 700] as const;
  const stepWidth = 72;
  const crossDepth = 27;
  const run = 22;
  const setback = 10;
  const rise = 13;

  return (
    <g stroke={ink} strokeWidth="1.3" strokeLinejoin="round">
      <path d="M220 711 300 740 477 655l6-94-174 154Z" fill="#382b2c" />
      <path d="M227 707 300 735 478 588l-5 22-176 135-73-28Z" fill="#962029" />
      <path d="M399 516 471 543 519 514 447 487Z" fill="#fff0e7" />
      <path d="M471 543 519 514v32l-48 29Z" fill="#593438" />
      <path d="M399 516 471 543v32l-72-27Z" fill="#b99b91" />
      <path d="M414 515 452 496l57 19-45 21Z" fill="#c22c33" strokeWidth=".8" />
      {Array.from({ length: stepCount }, (_, index) => {
        const step = stepCount - 1 - index;
        const x = origin[0] + step * run;
        const y = origin[1] - step * (setback + rise);

        return (
          <g key={step}>
            <path
              d={`M${x + stepWidth} ${y + crossDepth}l${run} ${-setback}v${rise}l${-run} ${setback}Z`}
              fill={step % 3 === 2 ? "#a81624" : "#df2632"}
            />
            <path
              d={`M${x} ${y}l${stepWidth} ${crossDepth}v${rise}l${-stepWidth} ${-crossDepth}Z`}
              fill={step % 3 === 1 ? "#e3cac0" : "#f3ded4"}
            />
            <path
              d={`M${x} ${y}l${stepWidth} ${crossDepth} ${run} ${-setback} ${-stepWidth} ${-crossDepth}Z`}
              fill="#fff5ed"
            />
            <path
              d={`M${x + 2} ${y}l${stepWidth - 3} ${crossDepth - 1}`}
              fill="none"
              stroke="#b48678"
              strokeWidth=".55"
            />
          </g>
        );
      })}
      <path d="M223 713 295 740v7l-72-27Z" fill="#a9252d" />
    </g>
  );
}

function DataCabinet({ emphasis }: { emphasis: AboutArtworkEmphasis | undefined }) {
  const hatch = `${useId()}-cabinet`;

  return (
    <g stroke={ink} strokeLinejoin="round">
      <defs>
        <pattern id={hatch} patternUnits="userSpaceOnUse" width="3.8" height="3.8">
          <path d="M.5 0v4M2 0v4" stroke="#4b3631" strokeWidth=".5" />
        </pattern>
      </defs>
      <path d="M55 644 173 606 290 642 173 683Z" fill="#eee1d8" strokeWidth="1.8" />
      <path d="M55 644 173 683v57L55 704Z" fill="#e0c8bb" strokeWidth="1.8" />
      <path
        data-about-detail="data-cabinet"
        data-emphasis={emphasis}
        d="M173 683 290 642v57l-117 41Z"
        fill="#51413d"
        strokeWidth="1.8"
      />
      <path
        d="M55 644 173 683v57L55 704Z M173 683 290 642v57l-117 41Z"
        fill={`url(#${hatch})`}
        opacity=".46"
        stroke="none"
      />
      <path d="m87 677 39 13v8l-39-12Zm0 16 39 13v8l-39-13Z" fill="#2e2625" />
      <path
        d="M207 685 257 667m-50 28 50-17m-50 29 50-19"
        fill="none"
        stroke="#ee2d36"
        strokeWidth="3"
      />
      <g fill="#ff7773" stroke="#71202b" strokeWidth=".78">
        <circle cx="203" cy="687" r="3" />
        <circle cx="203" cy="698" r="3" />
        <circle cx="203" cy="708" r="3" />
      </g>

      <path d="M114 566 218 532l12 5-106 36Z" fill="#fff3eb" strokeWidth="1.5" />
      <path d="M114 566 124 573v81l-10-8Z" fill="#b09c94" strokeWidth="1.5" />
      <path d="M124 573 230 537v81l-106 36Z" fill="#403330" strokeWidth="1.5" />
      <path
        d="M141 630v-30l11-4v30Zm16-5v-42l13-5v42Zm17-6v-35l13-5v35Zm18-6v-53l14-5v53Z"
        fill="#fff1e9"
        stroke="none"
      />
      <path d="M174 619v-35l13-5v35Z" fill="#f6ae9c" stroke="none" />
      <path d="M192 613v-53l14-5v53Z" fill={red} stroke="none" />
      <path d="M137 635 218 608" fill="none" stroke="#ecb9a5" strokeWidth=".8" />
      <path
        data-about-detail="data-chart"
        data-emphasis={emphasis}
        d="M132 578 220 549v61l-88 29Z"
        fill="none"
        stroke="#8d7265"
        strokeWidth=".85"
      />
      <path
        d="M145 615 216 591m-71 14 71-24m-71 12 71-24"
        stroke="#ab8f7d"
        strokeWidth=".43"
        opacity=".6"
      />
      <path
        d="m61 653 104 35m13-1 104-36m-102 84 102-36"
        fill="none"
        stroke="#fff0e6"
        strokeWidth=".65"
        opacity=".8"
      />
    </g>
  );
}

function GlassVolume({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      stroke="#c27b72"
      strokeLinejoin="round"
      strokeWidth=".9"
    >
      <path d="m0 0 52-20 55 18-54 20Z" fill="#ffc5ba" fillOpacity=".34" />
      <path d="M0 0 53 18v65L0 63Z" fill="#f48d80" fillOpacity=".26" />
      <path d="M53 18 107-2v66L53 83Z" fill="#f8a395" fillOpacity=".2" />
      <path d="M53-20v65m-53 18 54-19 53 20" fill="none" stroke="#fff8f1" strokeWidth="1" />
      <path d="M29 24 54 14l22 8-25 9Z" fill="#ffe7db" fillOpacity=".7" stroke="#f5bcac" />
      <path d="M29 24 51 31v33L29 56Z" fill="#f04e44" fillOpacity=".54" stroke="#f2a89c" />
      <path d="M51 31 76 22v32L51 64Z" fill="#ed8a7d" fillOpacity=".48" stroke="#f2a89c" />
      <path d="M0 63 53 83 107 64V-2L52-20 0 0Z" fill="none" stroke="#ad6863" strokeWidth="1.05" />
      <path d="M0 0 53 18 107-2M53 18v65" fill="none" stroke="#fff7ee" strokeWidth="1.5" />
    </g>
  );
}

function FieldMap({ emphasis }: { emphasis: AboutArtworkEmphasis | undefined }) {
  const mapId = `${useId()}-folded-map`;
  const perimeter = "M584 630 633 595 667 596 707 577 787 618 742 640 707 641 666 663Z";

  return (
    <g stroke={ink} strokeLinejoin="round">
      <defs>
        <clipPath id={mapId}>
          <path d={perimeter} />
        </clipPath>
      </defs>
      <path d="M556 682 687 639 788 673 658 719Z" fill="#efe2d9" strokeWidth="1.8" />
      <path d="M556 682 658 719v29l-102-37Z" fill="#d8bfb4" strokeWidth="1.8" />
      <path d="M658 719 788 673v30l-130 45Z" fill="#6d5c54" strokeWidth="1.8" />
      <path
        d="M563 684v28m6-25v27m6-25v27m6-25v27m6-25v27m6-25v27m6-25v27m6-25v27m6-25v27m6-25v27m6-25v27m6-25v27m6-25v27m6-25v27m6-25v27"
        fill="none"
        stroke="#543e39"
        strokeWidth=".6"
        opacity=".56"
      />
      <path d="M582 642 710 584 818 652 687 697Z" fill="#e6c1b4" strokeWidth="1.25" />
      <path d="M712 642 785 626l33 26-86 28-29-10Z" fill="#e84c50" stroke="none" />
      <path d="M582 642 687 697l131-45v5l-131 46-105-56Z" fill="#aa7b6f" strokeWidth=".8" />
      <path
        data-about-detail="field-map"
        data-emphasis={emphasis}
        d={perimeter}
        fill="#fcf2e8"
        strokeWidth="1.5"
      />
      <g clipPath={`url(#${mapId})`} fill="none" strokeWidth=".61">
        {Array.from({ length: 17 }, (_, index) => (
          <path
            key={index}
            d={`M${565 + index * 3.2} ${603 + index * 2.6}c32 10 35-27 68-21 24 3 28 34 46 ${20 + (index % 3)} 24-16 29-18 50-6 14 9 30 11 60 6`}
            stroke={index % 3 === 0 ? "#dc5f59" : "#c28e7f"}
          />
        ))}
      </g>
      <path d="m633 595 80 47m-45-45 77 43" fill="none" strokeWidth=".62" opacity=".5" />
      <path
        data-about-detail="map-pin"
        data-emphasis={emphasis}
        d="M695 647c-2-1-17-22-17-32a17 17 0 1 1 34 0c0 11-16 31-17 32Z"
        fill={red}
        stroke="#801e26"
        strokeWidth="1.4"
      />
      <circle cx="695" cy="615" r="5.6" fill="#fef6ee" stroke="none" />
    </g>
  );
}

export function ArchitectureFoundations({
  geo,
  data,
}: {
  geo: AboutArtworkEmphasis | undefined;
  data: AboutArtworkEmphasis | undefined;
}) {
  return (
    <>
      <g transform="translate(130 286)" stroke={ink} strokeWidth="1.6" strokeLinejoin="round">
        <path d="m-37 9 29-12 29 10-28 12Z" fill="#f9827c" />
        <path d="M-37 9-7 19v28l-30-12Z" fill="#e93c3f" />
        <path d="M-7 19 21 7v27L-7 47Z" fill="#a8252b" />
        <path d="M-37 9-7 19 21 7M-7 19v28" fill="none" stroke="#ffb1a6" strokeWidth=".9" />
      </g>
      <path
        d="M131 454 104 443l-10 2v9l34 13 13-3v-8Z"
        fill={paper}
        stroke={ink}
        strokeWidth="1.2"
      />
      <path d="m102 447 28 12m0 0 11-3" fill="none" stroke="#9f5c55" strokeWidth=".9" />
      <path d="M529 650 623 620l73 20-91 31Z" fill={shadow} opacity=".42" />
      <GlassVolume x={735} y={548} scale={0.86} />
      <DataCabinet emphasis={data} />
      <Stairs />
      <GlassVolume x={435} y={648} />
      <FieldMap emphasis={geo} />
    </>
  );
}
