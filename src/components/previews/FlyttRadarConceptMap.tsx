import { useCopy } from "@/i18n/use-copy";
import { useId } from "react";

type SignalPosition = {
  id: string;
  x: number;
  y: number;
  radius: number;
};

const primaryRoads = [
  "M-15 109 41 78 91 80 133 95 193 94 237 108 286 88 325 71 365 86 419 63 452 49 499 61 552 78 615 101",
  "M-15 201 51 181 102 165 158 151 212 174 264 167 299 169 337 163 382 152 439 138 484 119 542 122 612 142",
  "M-16 287 58 269 97 237 142 232 189 232 236 243 276 239 302 224 345 226 388 224 421 252 475 269 516 270 614 305",
  "M96-15 104 28 93 53 91 80 113 124 102 165 125 203 142 232 161 272 154 299 190 385",
  "M500-15 487 26 499 61 492 87 484 119 467 176 489 211 475 269 450 306 433 385",
  "M29 382 73 327 116 313 154 299 191 315 221 333 277 338 326 322 363 309 400 298 450 306 504 330 554 350 612 371",
];

const secondaryRoads = [
  "M38-12 54 42 41 78 60 112 62 140 51 181 67 207 97 237 112 281 116 313 93 347 109 380",
  "M-13 42 23 54 54 42 104 28 145 37 171 25 204 24 251 14 272-13",
  "M160-12 171 25 161 57 133 95 143 119 158 151 176 193 189 232 199 267 191 315 205 347 215 380",
  "M250-12 251 14 230 46 204 62 193 94 207 136 212 174 224 198 236 243 210 269 213 295 221 333",
  "M-12 139 23 132 60 112 81 114 113 124 143 119 168 117 207 136 244 135 273 122 299 121",
  "M-14 248 29 236 67 207 94 211 125 203 149 204 176 193 224 198 265 203 285 200 309 187",
  "M285-9 279 39 273 64 286 88 283 113 273 122 264 167 265 203 276 239",
  "M419-10 410 29 419 63 424 99 439 138 420 179 420 197 388 224 368 247 379 276 400 298",
  "M545-15 528 27 540 54 552 78 550 101 542 122 534 159 522 190 528 228 516 270 530 303 504 330 491 379",
  "M380 103 424 99 457 93 492 87 522 96 550 101 579 100 609 106",
  "M381 190 420 179 448 174 467 176 490 183 522 190 568 198 613 186",
  "M328 287 379 276 421 252 446 235 489 211 528 228 556 236 603 220",
  "M311 382 330 354 326 322 340 294 341 268 345 226",
  "M404 380 413 343 400 298 424 279 421 252",
  "M586 25 567 54 575 83 579 100 571 131 579 161 568 198 556 236 563 285 557 320 554 350 561 382",
];

const localStreets = [
  "M23 54 29 72 41 78 M54 42 67 58 65 79 M72 76 76 55 93 53 M104 28 122 51 116 62 93 53",
  "M20 90 27 110 23 132 M41 78 34 96 27 110 M60 112 45 118 38 126 M81 114 76 134 62 140 M102 165 88 144 76 134",
  "M18 133 22 156 16 175 23 190 M22 156 44 157 62 140 M16 175 38 173 51 181 M23 190 42 210 29 236",
  "M145 37 140 58 161 57 181 63 193 94 M181 63 204 62 M171 25 188 42 204 62 M230 46 249 53 273 64",
  "M133 95 160 90 168 117 M143 119 126 132 131 157 M168 117 179 143 158 151 M207 136 222 151 212 174",
  "M51 181 43 194 42 210 67 207 M67 207 61 223 75 245 58 269 M94 211 96 226 97 237 M125 203 118 223 105 228 96 226",
  "M149 204 143 215 142 232 M176 193 162 217 143 215 M162 217 169 232 M212 174 198 197 208 214 205 236",
  "M-5 301 19 303 31 291 58 269 M19 303 29 320 18 344 22 364 M31 291 52 299 66 285 58 269 M52 299 55 321 73 327 M73 327 64 360",
  "M112 281 131 284 154 299 M142 232 128 255 131 284 M154 299 136 322 139 345 155 370 M93 347 113 358 139 345 M113 358 115 379",
  "M189 232 183 252 161 272 M199 267 210 269 M213 295 229 306 235 326 M191 315 176 332 180 360 M205 347 192 358 201 377",
  "M424 99 442 79 452 49 M457 93 451 108 439 138 M490 61 477 66 483 90 M540 54 520 60 522 96 M550 101 566 112 571 131",
  "M439 138 448 174 M469 135 482 150 467 176 M482 150 507 145 514 121 M534 159 510 163 490 183 M534 159 549 176 568 198",
  "M388 224 402 208 420 197 433 214 446 235 M420 179 433 214 M467 176 463 201 489 211 M522 190 509 209 516 224",
  "M345 226 354 254 341 268 M368 247 354 254 M379 276 358 283 340 294 M363 309 356 342 330 354 M400 298 378 317 392 343 413 343",
  "M475 269 463 288 450 306 M516 270 498 280 504 307 483 321 M563 285 546 287 530 303 M557 320 579 318 604 329 M554 350 585 357 597 380",
];

const river =
  "M309-12C299 8 295 31 301 53c4 21 16 36 20 58 4 29-22 50-34 67-19 25-27 49-37 80-13 36-33 58-61 83l-35 41h54c14-24 43-37 60-60 20-28 25-57 33-86 8-24 26-43 42-66 19-25 33-38 26-63-6-25-20-45-19-65 0-23 15-43 31-54Z";

const bridgeRoads = [
  "M286 88 325 71 365 86 419 63",
  "M264 167 299 169 337 163 382 152",
  "M236 243 276 239 302 224 345 226",
  "M191 315 221 333 277 338 326 322",
];

const hatching = [
  "M52 71 64 57 84 50 100 33l28 4 12 16-9 12-22 4-18 13-27-4-17 3Z",
  "m485 148 23-14 24 5 24-8 25 12-6 15-29 4-19 11-26-4Z",
  "M419 335 437 319 470 318 484 294 501 280 524 273 548 268 574 276 585 295 605 307v71H498l-25-15-37-5-16-15Z",
];

const boundaries = [
  "M134-8c11 18 19 27 37 33 23 7 47 6 63 17l20 17 19 5",
  "M193 94c-17-35-37-47-59-34-17 10-26 15-43 20-11 12-12 26-12 40s-8 29-18 40-11 20-10 33c-1 15-15 31-33 43l-26 12",
  "M51 181c15-13 32-14 51-16 19 0 36 4 48 15 15 12 29 27 32 49l7 3",
  "M16 306c28-14 45-8 65 11l12 30 20 11 33 4 18 17",
  "M452 49c10 18 19 39 18 57l14 13c-18 17-27 31-36 55l-2 61-25 17-21 46",
  "M399 298c22-1 49-5 61-11l15-18c14-19 37-31 53-41l28 8c14-3 29-6 55-2",
];

const buildingSites = [
  [83, 163, -20],
  [120, 169, 34],
  [109, 197, 29],
  [142, 185, 28],
  [173, 107, 7],
  [379, 65, -27],
  [402, 90, -24],
  [439, 109, 24],
  [506, 39, 29],
  [540, 77, -20],
  [524, 203, -23],
  [555, 181, 18],
  [318, 291, 31],
  [359, 298, -18],
  [342, 331, 28],
] as const;

const junctions = [
  [91, 80, 2.2],
  [102, 165, 3.8],
  [142, 232, 4.6],
  [154, 299, 2.3],
  [273, 64, 2.4],
  [419, 63, 4.7],
  [439, 138, 3.1],
  [475, 269, 2.7],
  [516, 270, 3.4],
] as const;

/** Hand-drawn schematic with shared intersections and no real-world coordinates. */
export function FlyttRadarConceptMap({ signals }: { signals: readonly SignalPosition[] }) {
  const t = useCopy();
  const mapId = useId();
  const hatchId = `${mapId}-hatch`;
  const riverClipId = `${mapId}-river`;

  return (
    <>
      <svg
        className="fr-browser__map-image"
        viewBox="0 0 600 370"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={t(
          "Illustrative river and street map with three conceptual signal areas and a schematic scale",
        )}
      >
        <defs>
          <pattern
            id={hatchId}
            width="5.5"
            height="5.5"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(40)"
          >
            <path d="M0 0v5.5" stroke="#e68b84" strokeWidth="1.45" />
          </pattern>
          <clipPath id={riverClipId}>
            <path d={river} />
          </clipPath>
        </defs>
        <path
          className="fr-browser__district"
          d="M-20-10H160L145 37 104 28 54 42 23 54-20 42ZM93 53l23 9 17 33-42-15Zm49 179h47l-6 20-22 20Zm246-8 33 28-42 24-11-29ZM487 26l41 1 12 27-41 7ZM516 270l47 15-6 35-27-17Zm41 50 22-2 21 13v40l-46-21Z"
        />
        <g className="fr-browser__district-hatches" fill={`url(#${hatchId})`}>
          {hatching.map((shape) => (
            <path key={shape} d={shape} />
          ))}
        </g>
        <g className="fr-browser__buildings">
          {buildingSites.map(([x, y, angle]) => (
            <path
              key={x}
              transform={`translate(${x} ${y}) rotate(${angle})`}
              d="M0 0h12v7H0Zm15-3h7v6h-7ZM10 10h8v6h-8Z"
            />
          ))}
        </g>
        <g className="fr-browser__street fr-browser__street--local">
          {localStreets.map((street) => (
            <path key={street} d={street} />
          ))}
        </g>
        <g className="fr-browser__street fr-browser__street--secondary">
          {secondaryRoads.map((street) => (
            <path key={street} d={street} />
          ))}
        </g>
        <g className="fr-browser__street fr-browser__street--primary">
          {primaryRoads.map((street) => (
            <path key={street} d={street} />
          ))}
        </g>
        <path className="fr-browser__river" d={river} />
        <g
          className="fr-browser__street fr-browser__street--bridge"
          clipPath={`url(#${riverClipId})`}
        >
          {bridgeRoads.map((street) => (
            <path key={street} d={street} />
          ))}
        </g>
        <g className="fr-browser__boundary">
          {boundaries.map((boundary) => (
            <path key={boundary} d={boundary} />
          ))}
        </g>
        <g className="fr-browser__junctions">
          {junctions.map(([x, y, radius]) => (
            <circle key={x} cx={x} cy={y} r={radius} />
          ))}
        </g>
        <g className="fr-browser__signal-areas">
          {signals.map(({ id, x, y, radius }) => (
            <circle key={id} cx={x} cy={y} r={radius} />
          ))}
        </g>
        <g className="fr-browser__secondary-signals">
          <circle cx="208" cy="111" r="4.6" />
          <circle cx="251" cy="156" r="4.3" />
          <circle cx="430" cy="194" r="4.5" />
          <circle cx="382" cy="238" r="4.3" />
        </g>
        {signals.map(({ id, x, y }, index) => (
          <g key={id} className="fr-browser__signal">
            <circle className="fr-browser__signal-halo" cx={x} cy={y} r="19" />
            <circle className="fr-browser__signal-core" cx={x} cy={y} r="6.7" />
            <text x={x + 24} y={y + 5.5}>
              {String(index + 1).padStart(2, "0")}
            </text>
          </g>
        ))}
      </svg>
      <svg
        className="fr-browser__map-north"
        viewBox="0 0 14 28"
        aria-hidden="true"
        focusable="false"
      >
        <text x="7" y="9" textAnchor="middle">
          N
        </text>
        <path d="M7 12 12 25H2Z" />
      </svg>
      <svg
        className="fr-browser__map-scale"
        viewBox="0 0 96 24"
        aria-hidden="true"
        focusable="false"
      >
        <text x="3" y="9">
          0
        </text>
        <text x="42" y="9" textAnchor="middle">
          2.5
        </text>
        <text x="94" y="9" textAnchor="end">
          5 km
        </text>
        <path d="M4 13v6h79v-6M43.5 13v6" />
      </svg>
    </>
  );
}
