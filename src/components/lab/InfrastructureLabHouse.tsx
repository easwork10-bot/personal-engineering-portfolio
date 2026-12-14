import { useCopy } from "@/i18n/use-copy";
import { useId } from "react";

type Point = readonly [x: number, y: number];
type Crown = readonly [x: number, y: number, radiusX: number, radiusY: number, density: number];

const ink = "#302a29";
const paper = "#f6e8df";
const rockWhite = "#e8d8cf";

const ceiling = "M215 206 488 118 613 161 340 249Z";
const leftInterior = "M233 206 382 238V355L233 370Z";
const rightInterior = "M618 161 720 196V375L618 364Z";
const roofFront = "M199 192 490 93V111L199 211Z";
const roofSide = "M490 93 733 177V195L490 111Z";

const paint = (id: string, name: string) => `url(#${id}-${name})`;
const points = (vertices: readonly Point[]) => vertices.map(([x, y]) => `${x},${y}`).join(" ");

function Materials({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-sun`} x1=".25" y1="0" x2=".75" y2="1">
        <stop stopColor="#e43a36" />
        <stop offset=".65" stopColor="#dc3832" />
        <stop offset="1" stopColor="#f68f76" />
      </linearGradient>
      <linearGradient id={`${id}-left-wall`} x1="0" y1="0" x2="1" y2=".85">
        <stop stopColor="#ac847b" />
        <stop offset=".27" stopColor="#efdbd1" />
        <stop offset=".79" stopColor="#f5e5dc" />
        <stop offset="1" stopColor="#e5c2b8" />
      </linearGradient>
      <linearGradient id={`${id}-right-wall`} x1="0" y1="0" x2="1" y2=".63">
        <stop stopColor="#ab8d85" />
        <stop offset=".28" stopColor="#ead9ce" />
        <stop offset=".82" stopColor="#f4e5dd" />
        <stop offset="1" stopColor="#d4beb3" />
      </linearGradient>
      <linearGradient id={`${id}-rear`} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#563133" />
        <stop offset=".59" stopColor="#9a2429" />
        <stop offset="1" stopColor="#dd4a48" />
      </linearGradient>
      <linearGradient id={`${id}-steel`} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#6b5d59" />
        <stop offset=".23" stopColor="#423a38" />
        <stop offset="1" stopColor="#202021" />
      </linearGradient>
      <linearGradient id={`${id}-concrete`} x1="0" y1="0" x2=".7" y2="1">
        <stop stopColor="#f1e5de" />
        <stop offset=".57" stopColor="#e2cdc3" />
        <stop offset="1" stopColor="#ba9d94" />
      </linearGradient>
      <linearGradient id={`${id}-red-floor`} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#462f32" />
        <stop offset="1" stopColor="#b92b32" />
      </linearGradient>
      <linearGradient id={`${id}-dish`} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#f6e9df" />
        <stop offset=".68" stopColor="#e4cfc3" />
        <stop offset="1" stopColor="#af9b91" />
      </linearGradient>
      <pattern
        id={`${id}-sun-hatch`}
        width="11"
        height="11"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(51)"
      >
        <path
          d="M.6-1V12M3-1V12M4.8-1V12M8.3-1V12M10.4-1V12"
          stroke="#fff6e9"
          strokeWidth=".55"
          opacity=".73"
        />
        <path d="M2 1v3m5 1v5" stroke="#b32025" strokeWidth=".75" opacity=".42" />
      </pattern>
      <pattern
        id={`${id}-roof-hatch`}
        width="6"
        height="6"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(-14)"
      >
        <path d="M-1 1.3H8M-1 4.7H8" stroke="#ffbba6" strokeWidth=".55" opacity=".6" />
      </pattern>
      <pattern
        id={`${id}-stone-hatch`}
        width="8"
        height="8"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(19)"
      >
        <path d="M0 0V8M2.6 0V8M5.1 0V8" stroke="#4c403e" strokeWidth=".58" opacity=".57" />
      </pattern>
      <pattern
        id={`${id}-stone-cross`}
        width="9"
        height="9"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(-35)"
      >
        <path d="M0 0V9M2.2 0V9M5.4 0V9" stroke="#33292a" strokeWidth=".66" opacity=".62" />
      </pattern>
      <pattern id={`${id}-paper-grain`} width="31" height="27" patternUnits="userSpaceOnUse">
        <path
          d="M1 5l5-4m-4 13 9-6m7 9 7-5m-13 8 2-1m13 6 5-3M22 4l2-2M2 22l2-1"
          stroke="#77534e"
          strokeWidth=".57"
          opacity=".30"
        />
        <path
          d="M6 22l8-5m-3-4 6-4m2 13 4-3m1-9 5-4"
          stroke="#fff9ed"
          strokeWidth=".63"
          opacity=".6"
        />
        <circle cx="13" cy="5" r=".46" fill="#87534c" opacity=".51" />
        <circle cx="28" cy="18" r=".51" fill="#87534c" opacity=".43" />
      </pattern>
      <clipPath id={`${id}-ceiling`}>
        <path d={ceiling} />
      </clipPath>
    </defs>
  );
}

const treeCrowns: readonly Crown[] = [
  [211, 117, 37, 13, 33],
  [190, 125, 42, 13, 37],
  [243, 118, 31, 12, 28],
  [229, 131, 51, 16, 45],
  [264, 139, 40, 13, 40],
  [153, 151, 43, 11, 49],
  [192, 150, 41, 15, 35],
  [222, 152, 51, 13, 47],
  [268, 158, 32, 10, 29],
  [151, 168, 38, 10, 40],
  [204, 173, 39, 14, 36],
  [119, 198, 41, 12, 34],
  [161, 199, 42, 12, 37],
  [137, 212, 44, 12, 35],
  [101, 220, 29, 10, 31],
  [174, 211, 24, 11, 22],
  [212, 195, 21, 9, 17],
  [192, 236, 34, 10, 30],
];

const bushCrowns: readonly Crown[] = [
  [133, 334, 25, 11, 25],
  [142, 354, 29, 10, 21],
  [161, 338, 26, 13, 21],
  [795, 299, 34, 9, 29],
  [814, 308, 31, 11, 29],
  [777, 312, 22, 8, 21],
  [833, 354, 21, 9, 22],
  [807, 368, 30, 11, 26],
  [759, 357, 28, 11, 23],
  [778, 371, 29, 10, 21],
];

const foliageColors = ["#b82429", "#d82c33", "#e64043", "#ee5953"] as const;

function foliagePaths(crowns: readonly Crown[], seed: number) {
  let randomState = seed;
  function random() {
    randomState = (Math.imul(randomState, 1664525) + 1013904223) >>> 0;
    return randomState / 4294967296;
  }

  const layers = ["", "", "", ""];
  crowns.forEach(([x, y, radiusX, radiusY, density]) => {
    for (let index = 0; index < density; index += 1) {
      const width = 2 + random() * 4.8;
      const length = Math.round(width * 1.48);
      const rise = Math.round(width * (0.23 + random() * 0.62));
      const side = random() < 0.5 ? -1 : 1;
      const offset = random() * 2 - 1;
      const px = Math.round(x + offset * radiusX);
      const py = Math.round(y + (random() * 2 - 1) * radiusY * (1 - Math.abs(offset) * 0.46));
      const layer = Math.floor(random() * foliageColors.length);
      layers[layer] +=
        `M${px} ${py}q${(length - 1) * side} ${-rise * 2} ${length * side} ${-rise}q${side} ${rise + 1} ${-length * side} ${rise}Z`;
    }
  });
  return layers;
}

const crownLeaves = foliagePaths(treeCrowns, 43);
const bushLeaves = foliagePaths(bushCrowns, 211);
const groundLeaves = foliagePaths(
  [
    [100, 398, 22, 7, 19],
    [114, 391, 11, 9, 13],
    [535, 425, 26, 8, 26],
    [556, 408, 23, 10, 31],
    [568, 393, 14, 10, 14],
    [540, 402, 16, 8, 16],
    [584, 416, 14, 8, 14],
  ],
  25,
);

function Leaves({ paths }: { paths: readonly string[] }) {
  return paths.map((path, index) => <path key={index} d={path} fill={foliageColors[index]} />);
}

function Vegetation() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M199 371q12-26 5-56l-8-35-2-34 5-17 7 3-4 24 8 29 2 29 13 50-5 15Z"
        fill="#6e5147"
        stroke={ink}
        strokeWidth="1.75"
      />
      <path
        d="M203 343q5-25-4-47l-7-34q-6-17-19-27M205 293q1-22 18-37l14-24m-30 78q-12-17-25-19m27 7q9-27 32-37m-46-4q-13-29-34-44l-27-6m63 46q9-21 0-54l-11-33q-2-13 8-30m8 85q11-16 21-44l21-23m-27 38q4-12 3-28l-7-20m-52 56q-7-17-27-24l-23-3m64 26q-2-20-12-41l-15-18m24 41q-12-6-34-8m38 8q9-4 13-22m-18-15q11 2 19-12m-1 28q8-16 25-21l18 1m-30 20q27-9 48-15m-27 14q22-4 32-17m-29 11q15-29 30-30m-62 71q-10 1-32-8m52-18q16-12 30-12"
        fill="none"
        stroke="#4a332f"
        strokeWidth="2.45"
      />
      <path
        d="M204 363q8-24 0-49l-4-31m-1 52q-11-23-13-35m20 23 8 25 1 18m-7-79q6-24 21-38m-32 5q-11-27-28-38m33 60q-10-40-8-61"
        fill="none"
        stroke="#b78e79"
        strokeWidth="1.25"
      />
      <path
        d="M166 358q-11-16-20-22m19 22q-21-4-38-16m26 18q-20 0-34-8m36 6-13-14m17 13q2-12 12-17m581 36q29-26 39-55l6-21m-24 62q15-15 43-21m-34 4q4-15-3-28m18 7q11-13 24-17m-22 65q14-17 43-27m-47 30q6-9 6-24m-1 16q-14-8-31-9m9 20q-16-14-14-27"
        fill="none"
        stroke="#71372f"
        strokeWidth="1.9"
      />
      <Leaves paths={crownLeaves} />
      <Leaves paths={bushLeaves} />
      <path
        d="M110 404q-10-20-29-21m27 19q9-22 12-29m-8 28q11-9 20-11m402 38q9-7 15-24m-6 25q16-13 32-28m-31 31q-14-17-27-10m39 9q16-4 35-16m-35 14 13-36m-14 28q-3-20-9-24m23 25q11-12 24-9m230 13q18-6 24-13m-8 11q6-15 16-20m-13 18 15-7"
        fill="none"
        stroke="#a62c2d"
        strokeWidth="1.6"
      />
    </g>
  );
}

type Stone = {
  vertices: readonly Point[];
  ridge: readonly Point[];
  shade: string;
  creases: string;
};

const stones: readonly Stone[] = [
  {
    vertices: [
      [47, 435],
      [81, 400],
      [111, 387],
      [134, 407],
      [117, 434],
    ],
    ridge: [
      [81, 400],
      [102, 412],
      [117, 434],
      [134, 407],
      [111, 387],
    ],
    shade: "#9c8e86",
    creases: "M60 430 76 427 92 418m-18 15 5-12 12-9m14 7 9 7 1 7",
  },
  {
    vertices: [
      [88, 441],
      [127, 400],
      [166, 383],
      [185, 363],
      [226, 364],
      [220, 418],
      [202, 440],
    ],
    ridge: [
      [185, 363],
      [176, 386],
      [154, 414],
      [132, 439],
      [202, 440],
      [220, 418],
      [226, 364],
    ],
    shade: "#a2958d",
    creases:
      "M104 435 124 417 152 406m24-20-9 18-30 29m43-42 23-15m-21 32-7 21m16-25 5-3m-40 24 8-6",
  },
  {
    vertices: [
      [158, 434],
      [194, 424],
      [237, 379],
      [271, 370],
      [297, 370],
      [310, 423],
      [282, 444],
    ],
    ridge: [
      [269, 370],
      [254, 392],
      [239, 403],
      [211, 440],
      [282, 444],
      [310, 423],
      [297, 370],
    ],
    shade: "#8f827d",
    creases: "M192 435 211 422 236 390m-12 32 16-14m13-15 13-12m-26 44 21-19m15-1 8 25m-16-18-8 12",
  },
  {
    vertices: [
      [241, 444],
      [269, 413],
      [304, 376],
      [343, 374],
      [369, 393],
      [371, 426],
      [353, 446],
    ],
    ridge: [
      [304, 376],
      [317, 382],
      [296, 407],
      [280, 437],
      [353, 446],
      [371, 426],
      [369, 393],
      [343, 374],
    ],
    shade: "#746965",
    creases: "M246 441 268 432 293 401m-9 25 15-12m14-14 11-10m-9 25 16-19m-1 25 13-15",
  },
  {
    vertices: [
      [339, 443],
      [368, 402],
      [396, 382],
      [425, 367],
      [466, 367],
      [480, 389],
      [461, 433],
      [425, 448],
    ],
    ridge: [
      [396, 382],
      [411, 388],
      [394, 412],
      [387, 432],
      [405, 443],
      [425, 448],
      [461, 433],
      [480, 389],
      [466, 367],
      [425, 367],
    ],
    shade: "#8c7f78",
    creases: "M351 435 363 427 385 393m-19 41 17-30m27 4 17-26m-29 45 9-10m26 12 17-32m3-12 8-8",
  },
  {
    vertices: [
      [421, 449],
      [455, 431],
      [477, 393],
      [500, 382],
      [517, 413],
      [520, 440],
      [498, 450],
    ],
    ridge: [
      [477, 393],
      [485, 406],
      [479, 421],
      [464, 444],
      [498, 450],
      [520, 440],
      [517, 413],
      [500, 382],
    ],
    shade: "#6e615e",
    creases: "M438 444 461 430 468 419m26-12 4 27m-8 2 5-10",
  },
  {
    vertices: [
      [522, 443],
      [549, 426],
      [569, 396],
      [596, 395],
      [622, 435],
      [608, 446],
    ],
    ridge: [
      [569, 396],
      [581, 409],
      [567, 432],
      [556, 444],
      [608, 446],
      [622, 435],
      [596, 395],
    ],
    shade: "#706562",
    creases: "M533 439 553 436 570 415m11 8 13 13",
  },
  {
    vertices: [
      [646, 444],
      [674, 418],
      [706, 400],
      [726, 381],
      [763, 388],
      [787, 412],
      [815, 442],
    ],
    ridge: [
      [726, 381],
      [731, 405],
      [745, 415],
      [755, 444],
      [815, 442],
      [787, 412],
      [763, 388],
    ],
    shade: "#93867f",
    creases: "M659 441 687 430 712 412m18 14 14 12m18-26 22 23m-19-7 15 10m7-2 13 1",
  },
  {
    vertices: [
      [759, 444],
      [786, 426],
      [815, 423],
      [848, 436],
      [861, 444],
    ],
    ridge: [
      [786, 426],
      [790, 433],
      [782, 442],
      [861, 444],
      [848, 436],
      [815, 423],
    ],
    shade: "#a2958f",
    creases: "M798 435 817 431 835 439m-29-1 20 1",
  },
];

function Terrain({ id }: { id: string }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path
        d="M31 441q34-7 59-5l50-11 74 7 46 8 86 2 47 4 128-8 44 4 61-6 123 2 40-4 62 6 24 4q-118 1-213 1l-98 6-119-3-65 5-98-4-172-6Z"
        fill="#ccb6ab"
        opacity=".28"
      />
      <path
        d="M122 409 173 376 481 363 653 384 771 414 772 439H102Z"
        fill="#5b4b45"
        opacity=".58"
      />
      {stones.map(({ vertices, ridge, shade, creases }, index) => (
        <g key={vertices[0]![0]}>
          <polygon
            points={points(vertices)}
            fill={index % 3 === 0 ? rockWhite : paper}
            stroke={ink}
            strokeWidth="1.1"
          />
          <polygon points={points(ridge)} fill={shade} />
          <polygon
            points={points(ridge)}
            fill={paint(id, index % 3 === 0 ? "stone-cross" : "stone-hatch")}
          />
          <polygon points={points(vertices)} fill={paint(id, "paper-grain")} />
          <polyline
            points={points(ridge.slice(0, Math.min(4, ridge.length)))}
            fill="none"
            stroke={ink}
            strokeWidth=".85"
          />
          <path d={creases} fill="none" stroke="#6a5551" strokeWidth=".74" opacity=".82" />
        </g>
      ))}
      <path
        d="M26 443l8-2 14 1m69-5 10-4m13 10 6-2m79 1 8-5 12 3 7 4-16-1m87 3 5-5 13-2 6 4 9 4-19-1m46 3 10-6 14-1 10 5m52 3 9-3 13 4-15-1m27 3 7-3 16 2-13 4m36-7 10-3 15 2m39-6 8 3 10-1m23 4 12-4 12 2m63 1 10-3 9 3m7-5 21 3"
        fill="none"
        stroke={ink}
        strokeWidth="1.05"
      />
      <path
        d="M361 449l9-8 9 4 3 4Zm45 1 6-4 14 4Zm77 6 8-6 10 1 5 5Zm68-7 4-7 9 4 4 4Zm120 2 8-10 9 3 8 6Z"
        fill="#95827c"
        stroke={ink}
        strokeWidth=".85"
      />
      <path
        d="M546 436q11-10 14-23m-11 21q-7-10-18-15m22 16q17-8 28-22m-30 20q-23 0-32-6m37 2q14-22 13-39"
        fill="none"
        stroke="#682d2d"
        strokeWidth="1.65"
      />
      <Leaves paths={groundLeaves} />
      <path
        d="M817 436q12-4 22-16m-18 15q2-10 10-17m-6 17q16-6 20-13m-6 7q-3-9 1-14m-6 18q7-1 16-8"
        fill="none"
        stroke="#50433c"
        strokeWidth="1.35"
      />
    </g>
  );
}

function Platform({ id }: { id: string }) {
  const platformFront = "M158 373 489 352V372L158 388Z";
  const platformSide = "M489 352 749 375V389L489 372Z";
  return (
    <g stroke={ink} strokeLinejoin="round" strokeLinecap="round">
      <path
        d="M178 380 484 362 725 380 726 424 674 439 606 428 566 402 505 402 474 435 455 411 396 394 233 406 191 409Z"
        fill="#382f2d"
        strokeWidth="1.5"
      />
      <path
        d="M178 382 485 367 727 383 726 418 674 434 614 423 573 391 494 391 454 401 421 395 291 398 226 409 186 405Z"
        fill={paint(id, "stone-cross")}
        stroke="none"
      />
      <path
        d="M261 380 272 410 252 416 244 386Zm217-17 21 7-3 45-18 15-5-17Zm205 18 12 3 1 50-16-1Z"
        fill={paint(id, "steel")}
        strokeWidth="1.4"
      />
      <path
        d="M158 373 231 350 482 326 710 348 749 375 489 352Z"
        fill={paint(id, "red-floor")}
        strokeWidth="1.6"
      />
      <path
        d="M168 371 485 342 739 374M252 359l250-23 179 23M212 367l143-14m168-8 162 20"
        stroke="#f4c1aa"
        strokeWidth=".72"
        opacity=".8"
        fill="none"
      />
      {Array.from({ length: 4 }, (_, index) => {
        const x = 589 + index * 16;
        const y = 378 + index * 12;
        return (
          <g key={index} strokeWidth="1.15">
            <path d={`M${x} ${y}l111 7 14 8-111-6Z`} fill="#f2e0d4" />
            <path d={`M${x + 14} ${y + 9}l111 6v12l-111-5Z`} fill={paint(id, "concrete")} />
            <path d={`M${x} ${y}l14 9v13l-14-8Z`} fill="#8c7069" />
            <path d={`M${x + 16} ${y + 11}l107 6`} stroke="#fcf3e9" strokeWidth=".8" />
          </g>
        );
      })}
      <path d={platformFront} fill={paint(id, "concrete")} strokeWidth="1.7" />
      <path d={platformSide} fill="#c2a59a" strokeWidth="1.7" />
      <path d={`${platformFront}${platformSide}`} fill={paint(id, "paper-grain")} stroke="none" />
      <path
        d="M159 374 489 353 748 376M176 382l221-14m112 0 222 20"
        stroke="#fff4ea"
        strokeWidth=".82"
        fill="none"
      />
      <path d="M234 374v11m146-21v13m143-22v20m151-4v14" stroke="#92766f" strokeWidth=".7" />
    </g>
  );
}

function DockerMark() {
  return (
    <g transform="matrix(1.42 .13 0 1.48 324 275)" fill="#413d39">
      <path d="M-24 3H9Q16 3 17-4L19-9Q24-5 24-1L31-2Q29 6 20 7Q17 19 8 22Q-2 28-14 22Q-24 17-24 3Z" />
      <path d="M-20-3H-14V2H-20ZM-13-3H-7V2H-13ZM-6-3H0V2H-6ZM1-3H7V2H1ZM8-3H14V2H8ZM-13-9H-7V-4H-13ZM-6-9H0V-4H-6ZM1-9H7V-4H1ZM1-15H7V-10H1Z" />
      <path
        d="M-16 16q4 5 10 5m-4-12a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8"
        stroke="#eee1d7"
        strokeWidth=".65"
        fill="none"
      />
    </g>
  );
}

function LinuxMark() {
  return (
    <g
      transform="matrix(1.05 .12 -.015 1.39 669 271)"
      stroke="#3d3332"
      strokeWidth="1.25"
      strokeLinejoin="round"
    >
      <path
        d="M-18 28c-3-8 2-21 6-28 2-5 2-12 5-19 4-8 16-7 19 0 3 6 3 15 5 20 5 9 7 18 1 26Z"
        fill="#3a3332"
      />
      <path
        d="M-13 18c1-9 6-17 8-23l2-7c1-2 3-2 5 0 3-2 5-3 7 0 3 7 1 10 6 17 2 4 5 12 0 20-5 8-25 8-28-7Z"
        fill="#fff3e9"
      />
      <path
        d="M-17 19c-5 0-8 8-12 9-2 4 3 5 9 5l9 2c5 0 7-4 4-8l-5-5m28-2c6 0 8 6 12 9 3 4-2 5-8 5l-9 2c-4-1-6-5-3-8l5-5"
        fill="#edd4c4"
      />
      <ellipse cx="-3" cy="-13" rx="3.5" ry="5.1" fill="#fff6ed" />
      <ellipse cx="5.5" cy="-13" rx="3.8" ry="5.3" fill="#fff6ed" />
      <path d="M-4-12v2m9-2v2" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M-6-6 1-9l8 3-7 4Z" fill="#d9ab92" />
    </g>
  );
}

function Rack({
  id,
  x,
  y,
  width,
  height,
  index,
}: {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  index: number;
}) {
  const slotHeight = (height - 13) / 7;
  return (
    <g transform={`matrix(1 -.115 0 1 ${x} ${y})`}>
      <path
        d={`M1 3l${width} -1 10-5v${height - 3}l-10 8H1Z`}
        fill="#161819"
        stroke={ink}
        strokeWidth="2"
      />
      <path
        d={`M${width - 2} 0l10-7 2 2v${height}l-12 9Z`}
        fill="#716460"
        stroke={ink}
        strokeWidth="1.2"
      />
      <path d={`M${width} 2l7-4v${height - 5}l-7 5Z`} fill={paint(id, "stone-hatch")} />
      <rect
        x="1"
        y="0"
        width={width - 1}
        height={height}
        fill={paint(id, "steel")}
        stroke="#191b1d"
        strokeWidth="2.4"
      />
      <path
        d={`M4 3h${width - 8}v${height - 9}H4Z`}
        fill="#222326"
        stroke="#94817a"
        strokeWidth=".65"
      />
      {Array.from({ length: 7 }, (_, slot) => {
        const top = Number((6 + slotHeight * slot).toFixed(2));
        const active = (slot + index) % 3 !== 1;
        return (
          <g key={slot} transform={`translate(0 ${top})`}>
            <rect
              x="7"
              width={width - 15}
              height={slotHeight - 3}
              rx=".8"
              fill={slot % 2 === 0 ? "#443c39" : "#51443f"}
              stroke="#100f12"
              strokeWidth=".9"
            />
            <path
              d={`M8 1.25h${width - 18}M10 4h${width - 29}m-${width - 29} 2h${width - 30}m-${width - 30} 2h${width - 26}`}
              fill="none"
              stroke="#9b8377"
              strokeWidth=".62"
              opacity=".82"
            />
            <path
              d={`M8 ${Math.max(10, slotHeight - 5)}h${width - 17}m-3-6v5`}
              stroke="#17181a"
              strokeWidth=".85"
              fill="none"
            />
            <circle cx={width - 13} cy="5.2" r="1.5" fill={active ? "#ed544d" : "#a06454"} />
            <circle cx={width - 16.5} cy="5.2" r=".8" fill={active ? "#c67967" : "#a89776"} />
          </g>
        );
      })}
      <path
        d={`M3 4v${height - 9}m${width - 6}-${height - 9}v${height - 9}`}
        stroke="#bd9c8a"
        strokeWidth=".65"
        opacity=".77"
      />
    </g>
  );
}

function Interior({ id }: { id: string }) {
  return (
    <g stroke={ink} strokeLinejoin="round" strokeLinecap="round">
      <path
        d="M306 217 608 151 714 193V368L356 354 231 377 216 202Z"
        fill="#33282c"
        strokeWidth="2.55"
      />
      <path d="M374 231 618 159V363L374 354Z" fill={paint(id, "rear")} strokeWidth="1.6" />
      <path
        d="M389 226 617 160V363L389 348Z"
        fill={paint(id, "paper-grain")}
        stroke="none"
        opacity=".63"
      />
      <path
        d="M397 228v127m85-152v152m10-156v153m30-162v167m11-170v172m38-185v186m4-185v185m12-185v183m18-191v191m-218-117 218-59m-217 113 219-67"
        fill="none"
        stroke="#562929"
        strokeWidth=".74"
        opacity=".7"
      />
      <path d={leftInterior} fill={paint(id, "left-wall")} strokeWidth="1.9" />
      <path d={rightInterior} fill={paint(id, "right-wall")} strokeWidth="1.9" />
      <path d={`${leftInterior}${rightInterior}`} fill={paint(id, "paper-grain")} stroke="none" />
      <path
        d="M244 217v143m12-142v140m53-129v33m0 53v42m68-117v111m249-184v198m18-189v58m14-52v46m45-35v151m10-157v168"
        stroke="#a9877f"
        strokeWidth=".7"
        fill="none"
      />
      <path
        d="M235 209 382 237v7l-147-28zm385-46 100 33v8l-100-35Z"
        fill="#6d5652"
        opacity=".5"
        stroke="none"
      />
      <DockerMark />
      <LinuxMark />
      <path d="M338 349h31v13l-31 2Z" fill="#c93235" strokeWidth="1.2" />
      <path d="M338 349l9-5 25-2-4 7Z" fill="#fb8b75" strokeWidth=".7" />
      <Rack id={id} x={379} y={242} width={52} height={124} index={0} />
      <Rack id={id} x={441} y={233} width={51} height={125} index={1} />
      <Rack id={id} x={510} y={215} width={57} height={141} index={2} />
      <path d="M547 321 615 286v79l-66-7Z" fill="#ff5550" opacity=".15" stroke="none" />
      <path
        d="M558 333q14-10 36-22m-31 29 36-18m-26 25 30-23m-18-7 8-15"
        fill="none"
        stroke="#ffb8a5"
        strokeWidth="1.35"
        opacity=".5"
      />
      <path d={ceiling} fill="#c72429" strokeWidth="2.2" />
      <path d={ceiling} fill={paint(id, "roof-hatch")} stroke="none" />
      <g clipPath={paint(id, "ceiling")} fill="none">
        <path
          d="M214 202 410 267M302 170 502 243M382 144 567 204m-216 22 256-75M274 215l272-87"
          stroke="#261d20"
          strokeWidth="4.7"
        />
        <path
          d="M216 204 412 269M304 172 505 245m-121-99 185 60m-217 23 256-75m-334 65 272-87"
          stroke="#f47e69"
          strokeWidth=".9"
        />
        <path
          d="M379 204l40-13m30-9 48-15m24-6 24-6m-192 70 64-19m27-9 38-12"
          stroke="#ffe5d2"
          strokeWidth="1.55"
        />
      </g>
      <path d="M213 205 337 247 612 161 724 198" fill="none" stroke="#242023" strokeWidth="5.1" />
      <path d="M219 207 338 246 610 161 722 197" fill="none" stroke="#b58475" strokeWidth="1.02" />
    </g>
  );
}

function Frame({ id }: { id: string }) {
  const columns = [
    { x: 214, top: 203, base: 372, width: 9 },
    { x: 244, top: 200, base: 371, width: 4 },
    { x: 487, top: 103, base: 352, width: 9 },
    { x: 574, top: 130, base: 360, width: 6 },
    { x: 613, top: 144, base: 365, width: 8 },
    { x: 720, top: 180, base: 375, width: 8 },
  ];

  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path
        d="M214 206 487 113 727 193V373l-240-21-273 22Z"
        fill="none"
        stroke="#201c1d"
        strokeWidth="3.7"
      />
      <path
        d="M236 212 383 259V353M294 180 430 223v139m189-193 105 32m-442 20v140m96-138v136m177-213v179"
        fill="none"
        stroke="#fff0db"
        strokeWidth="1.6"
        opacity=".33"
      />
      <path
        d="M323 184 323 362m115-204v197m120-210v207m35-214v216"
        fill="none"
        stroke="#6d514d"
        strokeWidth="1"
        opacity=".59"
      />
      {columns.map(({ x, top, base, width }) => (
        <g key={x}>
          <path
            d={`M${x} ${top}l${width} -2v${base - top}l-${width} 3Z`}
            fill={paint(id, "steel")}
            stroke="#1f1d1d"
            strokeWidth="1.85"
          />
          <path
            d={`M${x + 1.25} ${top + 2}v${base - top - 2}`}
            stroke="#a68a7e"
            strokeWidth="1.08"
            opacity=".86"
          />
          <path
            d={`M${x + width + 1} ${top + 2}v${base - top - 2}`}
            stroke="#18181a"
            strokeWidth="1.33"
          />
        </g>
      ))}
      <path d={roofFront} fill={paint(id, "concrete")} stroke="#242023" strokeWidth="2.05" />
      <path d={roofSide} fill="#aa8d82" stroke="#242023" strokeWidth="2.05" />
      <path d={`${roofFront}${roofSide}`} fill={paint(id, "paper-grain")} />
      <path
        d="M200 193 490 94 733 178M200 209 489 110 733 194"
        fill="none"
        stroke="#2b2324"
        strokeWidth="1.1"
      />
      <path d="M204 196 490 99 729 181" fill="none" stroke="#fff3e6" strokeWidth="1.02" />
      <path
        d="M215 198v5m41-20v7m53-25v7m38-19v6m33-19v7m60-28v7m31-19v10m16-13v11m38-2v12m34 1v12m37 0v12m46 6v12m45 2v12m25-3v13"
        stroke="#8c6b61"
        strokeWidth=".85"
        opacity=".82"
      />
      <path
        d="M218 212 484 116V122L221 219Zm277-94 230 77v5l-230-77Z"
        fill="#211d1e"
        opacity=".7"
      />
      <path d="M220 370 481 350 726 373" stroke="#201b1d" strokeWidth="3" fill="none" />
      <path d="M223 370 485 351 724 373" stroke="#b78a7a" strokeWidth=".85" fill="none" />
    </g>
  );
}

function Antenna({ id }: { id: string }) {
  return (
    <g stroke={ink} strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M385 128l11-31 14-18m-7 43-2-33 3-16m16 45-16-34m-7 24 13-1"
        fill="none"
        strokeWidth="2.25"
      />
      <path d="M399 122l1-43 7-1 2 41m-7-28 4-2" fill="#66534f" strokeWidth="1.15" />
      <circle cx="410" cy="80" r="6.2" fill="#766158" strokeWidth="1.35" />
      <circle cx="410" cy="80" r="2.3" fill="#312929" />
      <g transform="rotate(-41 395 54)">
        <path
          d="M338 55c7 19 37 27 58 27 29 0 51-11 55-26-10 9-103 12-113-1Z"
          fill="#575051"
          strokeWidth="1.35"
        />
        <path
          d="M343 59c10 13 31 20 53 20 24 0 48-9 52-20"
          stroke="#a28879"
          strokeWidth="1.05"
          fill="none"
        />
        <ellipse cx="395" cy="53" rx="57" ry="15.5" fill={paint(id, "dish")} strokeWidth="1.7" />
        <ellipse
          cx="395"
          cy="53"
          rx="54"
          ry="12.7"
          fill="none"
          stroke="#fff2e9"
          strokeWidth=".88"
        />
        <path
          d="M345 57c21 3 37-1 62-12m-42 16q35-4 57-12m-34 17 23-7m-45 12q16 5 28 5m4 1 18-5"
          fill="none"
          stroke="#977d74"
          strokeWidth=".63"
        />
      </g>
      <path d="M391 71 374 38 370 78m4-40 22 24" fill="none" strokeWidth="1.2" />
      <circle cx="374" cy="38" r="2.6" fill="#2f2727" strokeWidth=".65" />
    </g>
  );
}

export function InfrastructureLabHouse() {
  const t = useCopy();
  const id = useId();
  return (
    <svg
      className="infra-lab-house"
      viewBox="0 0 890 460"
      role="img"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
      focusable="false"
      pointerEvents="none"
    >
      <title id={`${id}-title`}>{t("Personal Infrastructure Lab architectural cutaway")}</title>
      <desc id={`${id}-description`}>
        {t(
          "An illustrated server house with a satellite dish, racks, Docker and Linux emblems, raised steps and red foliage against a hatched sun.",
        )}
      </desc>
      <Materials id={id} />
      <circle cx="655" cy="175" r="142" fill={paint(id, "sun")} />
      <circle cx="655" cy="175" r="142" fill={paint(id, "sun-hatch")} />
      <Vegetation />
      <Terrain id={id} />
      <Platform id={id} />
      <Interior id={id} />
      <Frame id={id} />
      <Antenna id={id} />
    </svg>
  );
}
