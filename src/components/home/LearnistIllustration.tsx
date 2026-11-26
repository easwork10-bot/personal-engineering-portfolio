import { useId } from "react";

const cream = "#eddbbd";
const graphite = "#191817";
const red = "#fa3326";

const codePaper =
  "M229 286 245 281 258 280 275 273 293 273 315 267 334 257 354 252 370 246 389 244 407 237 427 231 431 256 436 274 435 297 441 310 437 329 442 341 437 365 431 380 434 400 428 422 419 444 421 461 409 474 405 480 386 484 370 479 351 478 337 472 322 479 306 480 293 493 277 502 263 513 253 512 237 523 224 525 202 541 206 515 210 495 210 467 216 441 215 421 220 403 221 376 226 358 226 331 230 311Z";

const mountainPaper =
  "M430 406 452 388 465 389 485 376 501 373 522 355 534 345 553 325 570 312 596 304 612 291 623 274 637 270 652 282 672 273 686 259 699 259 717 245 731 240 747 222 759 219 776 202 788 194 800 192 812 205 824 203 836 216 847 216 859 228 868 230 867 333 851 341 833 352 820 365 806 363 798 379 779 385 766 388 755 382 738 391 725 394 710 392 694 398 675 398 656 409 633 418 620 431 605 434 589 443 567 442 555 451 534 442 520 446 503 441 490 445 475 438 462 437 448 428 431 420 420 420Z";

const pixelPaper =
  "M543 467 559 459 560 450 577 448 584 442 603 446 612 438 627 441 645 435 664 438 669 444 684 446 685 461 699 463 699 478 682 481 681 492 689 495 687 510 672 511 666 527 648 526 635 537 620 539 607 546 598 545 582 553 574 551 562 559 543 560Z";

const route =
  "M101 502H181C229 505 229 455 287 458S357 463 387 422C422 373 441 362 491 389S548 426 582 399C628 365 636 299 680 285S757 287 789 216";

const terrainFolds = [
  "M427 409C464 398 480 382 514 360S555 332 574 319L593 303",
  "M452 417 483 397 518 388 545 373 570 351 605 337 631 301",
  "M476 426 501 408 521 405 545 389 577 374 602 351 632 335 658 312",
  "M515 421 551 414 577 406 611 381 632 374 656 359 692 317 724 298",
  "M555 431 583 414 606 411 640 396 668 375 695 351 725 325 754 308",
  "M592 435 620 422 647 410 677 399 708 373 728 363 748 334 779 312",
  "M637 419 669 417 706 391 731 383 758 360 781 334 820 322",
  "M699 392 733 387 754 365 779 364 806 344 825 327 861 313",
  "M742 240 760 234 768 221 774 222 789 195 793 217 803 229 803 246 817 261 828 263",
  "M815 207 822 232 833 241 837 257 857 280 864 283",
  "M779 215 772 245 761 255 751 280 737 291",
  "M765 226 756 250 743 256 741 273 716 296",
  "M734 241 725 267 708 281 701 304",
  "M697 259 684 277 672 282 663 299 645 313",
  "M658 281 648 295 645 307 626 321",
];

const pixels = [
  [0, 0],
  [2, 0],
  [1, 1],
  [0, 2],
  [1, 2],
  [2, 2],
  [0, 3],
  [2, 3],
] as const;

const redNodes = [
  [287, 458],
  [491, 389],
  [680, 285],
  [789, 216],
] as const;

function DotMatrix({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill={cream}>
      {Array.from({ length: 15 }, (_, index) => {
        const column = index % 5;
        const row = Math.floor(index / 5);

        return (
          <circle
            key={index}
            cx={column * 16 + (row % 2) * 4}
            cy={row * 19 + (column % 3)}
            r={column % 3 === 0 ? 1.65 : 1.25}
            opacity={0.62 + ((index * 3) % 7) * 0.055}
          />
        );
      })}
    </g>
  );
}

function Contours() {
  return (
    <g fill="none" strokeWidth="0.8">
      {Array.from({ length: 17 }, (_, index) => (
        <path
          key={index}
          d={`M${369 + index * 3} ${275 + index * 6}
             C${445 + index * 2} ${280 + index * 6} ${493 + index * 1.4} ${280 + index * 6} ${519 + index * 1.8} ${209 + index * 6}
             S${609 + index * 0.3} ${124 + index * 8} ${665 + index * 2} ${159 + index * 9}
             S${730 + index * 2} ${229 + index * 8} ${771 + index * 2} ${225 + index * 8}`}
          stroke={index % 4 === 2 ? "#bf4432" : cream}
          opacity={0.72 - index * 0.026}
        />
      ))}
      {Array.from({ length: 15 }, (_, index) => (
        <path
          key={index}
          d={`M${204 + index * 8} ${600 - index * 2}
             C${283 + index * 5} ${614 - index * 3} ${275 + index * 6} ${499 - index * 2} ${350 + index * 5} ${481 - index * 2}
             S${426 + index * 5} ${556 - index * 3} ${471 + index * 4} ${488 - index * 4}
             S${524 + index * 5} ${425 - index * 3} ${570 + index * 4} ${460 - index * 3}
             S${636 + index * 5} ${505 - index * 5} ${708 + index * 3} ${447 - index * 4}`}
          stroke={index % 5 === 3 ? "#b24638" : cream}
          opacity={0.67 - Math.abs(6 - index) * 0.028}
        />
      ))}
      <path
        d="M348 252C364 103 474 56 585 86S765 174 793 253"
        stroke="#e8c6a6"
        strokeWidth="1.45"
        strokeDasharray="6 7"
      />
      <path
        d="M348 252C353 195 382 147 426 117"
        stroke="#e34a2f"
        strokeWidth="1.45"
        strokeDasharray="6 7"
      />
      <path d="M573 541C663 597 778 535 796 438S805 243 788 210" stroke="#e8c6a6" opacity=".66" />
    </g>
  );
}

function Compass() {
  return (
    <g transform="translate(101 502)">
      <g fill="none" stroke={cream}>
        <circle r="78" fill="#10100f" fillOpacity=".55" strokeWidth="2.1" />
        <path d="M-94 0h20m148 0h20M0-94v20m0 148v20M-54 0h108M0-46v92" opacity=".8" />
        <path d="m-33-34 66 68m0-68-66 68" stroke="#ad402e" opacity=".6" strokeWidth=".9" />
      </g>
      <g fill={cream} fontFamily="var(--font-mono), monospace" fontSize="15" textAnchor="middle">
        <text y="-54">N</text>
        <text y="67">S</text>
        <text x="-59" y="5">
          W
        </text>
        <text x="59" y="5">
          E
        </text>
      </g>
      <path d="M34-35 9 4 0 8-8-5Z" fill={red} />
      <path d="M-34 35-9-4 0-8 8 5Z" fill={cream} />
      <path d="M34-35 0 0 9 4Z" fill="#b41e17" />
      <path d="M-34 35 0 0-9-4Z" fill="#bea789" />
      <circle r="5" fill="#484038" stroke={cream} strokeWidth="1.2" />
    </g>
  );
}

export function LearnistIllustration() {
  const id = useId();
  const ref = (name: string) => `url(#${id}-${name})`;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="learnist-illustration"
      viewBox="0 0 880 620"
      fill="none"
    >
      <defs>
        <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#f5e6cb" />
          <stop offset=".65" stopColor="#ecd8b7" />
          <stop offset="1" stopColor="#d4bc98" />
        </linearGradient>
        <linearGradient id={`${id}-rock`} x1="0" y1=".12" x2="0" y2="1">
          <stop stopColor="#574e40" />
          <stop offset=".38" stopColor="#292824" />
          <stop offset="1" stopColor="#151414" />
        </linearGradient>
        <radialGradient id={`${id}-planet`} cx=".37" cy=".43" r=".76">
          <stop stopColor="#fbebd0" />
          <stop offset=".72" stopColor="#ead2af" />
          <stop offset="1" stopColor="#a7977d" />
        </radialGradient>
        <radialGradient id={`${id}-planet-shadow`} cx=".8" cy=".68" r=".91">
          <stop stopColor="#151414" />
          <stop offset=".7" stopColor="#191815" />
          <stop offset="1" stopColor="#3b342c" />
        </radialGradient>
        <linearGradient id={`${id}-red-ink`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#a2221b" />
          <stop offset=".55" stopColor="#ce281b" />
          <stop offset="1" stopColor="#781d18" />
        </linearGradient>
        <pattern id={`${id}-grid`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" stroke="#605448" strokeWidth=".75" />
        </pattern>
        <pattern id={`${id}-screen`} width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".56" fill={cream} />
          <circle cx="3" cy="3" r=".36" fill={cream} />
        </pattern>
        <pattern
          id={`${id}-hatch`}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(29)"
        >
          <path d="M1 0v6m3-3v2" stroke="#baab92" strokeWidth=".48" />
        </pattern>
        <filter
          id={`${id}-grain`}
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
          primitiveUnits="userSpaceOnUse"
        >
          <feTurbulence type="fractalNoise" baseFrequency=".52" numOctaves="3" seed="14" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 .11  0 0 0 0 .085  0 0 0 0 .067  2.65 0 0 0 -.92"
          />
        </filter>
        <filter
          id={`${id}-mottle`}
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
          primitiveUnits="userSpaceOnUse"
        >
          <feTurbulence type="fractalNoise" baseFrequency=".089 .135" numOctaves="4" seed="27" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 .10  0 0 0 0 .075  0 0 0 0 .057  4.8 0 0 0 -2.11"
          />
        </filter>
        <clipPath id={`${id}-moon-cut`}>
          <circle cx="676" cy="127" r="117" />
        </clipPath>
        <clipPath id={`${id}-paper-cut`}>
          <path d={codePaper} />
        </clipPath>
        <clipPath id={`${id}-mountain-cut`}>
          <path d={mountainPaper} />
        </clipPath>
        <clipPath id={`${id}-pixel-cut`}>
          <path d={pixelPaper} />
        </clipPath>
      </defs>

      <path d="M491 26v608M830 185h36m-18-19v39" stroke={cream} opacity=".47" />
      <path d="M715 152h34m-17-17v34" stroke={cream} opacity=".25" />
      <Contours />
      <DotMatrix x={254} y={171} />
      <DotMatrix x={791} y={521} />

      <g clipPath={ref("moon-cut")}>
        <circle cx="676" cy="127" r="117" fill={ref("planet")} />
        <path
          d="M558 138C567 104 588 96 606 92C620 89 606 64 622 49S656 49 669 36 642 14 666 10c18-3 27 9 39 22s-4 35 18 42 57-2 70 26 6 68-39 77L620 195Z"
          fill="#997f61"
          opacity=".49"
        />
        <path
          d="M579 131C595 105 617 113 635 91s20-44 44-40 27 22 18 37-33 11-32 34 56 43 27 63-115-15-113-54Z"
          fill="#f0debd"
          opacity=".61"
        />
        <rect x="557" y="8" width="238" height="238" filter={ref("mottle")} opacity=".60" />
        <rect x="557" y="8" width="238" height="238" filter={ref("grain")} opacity=".38" />
        <circle cx="743" cy="189" r="119" fill={ref("planet-shadow")} />
        <circle cx="743" cy="189" r="119" fill={ref("screen")} opacity=".49" />
        <path
          d="M659 151C698 112 736 94 790 103M645 163C697 142 742 119 790 126M635 181C700 157 744 140 790 153M626 204C695 175 741 165 790 185M624 219C695 196 753 193 790 218M643 244C699 222 746 222 790 242"
          stroke={cream}
          strokeWidth=".68"
          opacity=".33"
        />
        <path
          d="M685 93c-32 81-9 133 19 163m16-167c-36 83-19 139 7 170m25-159c-36 67-28 125-4 156"
          stroke={cream}
          strokeWidth=".65"
          opacity=".24"
        />
      </g>
      <path
        d="M550 159C600 134 650 147 679 188 692 206 699 225 697 240 650 247 606 228 577 202 562 188 553 175 550 159Z"
        fill={red}
        fillOpacity=".84"
      />
      <path
        d="M561 171q64-27 115 20m-107-7q60-16 116 23m-104-9q58-7 111 27m-79-79q-13 29 17 82m7-77q-10 30 20 82"
        stroke={cream}
        strokeWidth=".72"
        opacity=".31"
      />

      <path d="M148 323h108v190H148ZM629 518h88v65h-88Z" fill={ref("red-ink")} />
      <rect x="148" y="323" width="108" height="190" filter={ref("mottle")} opacity=".37" />
      <rect x="148" y="323" width="108" height="190" filter={ref("grain")} opacity=".2" />
      <rect x="629" y="518" width="88" height="65" filter={ref("grain")} opacity=".34" />
      <path d="M148 323h108v190H148ZM629 518h88v65h-88Z" fill={ref("grid")} opacity=".25" />

      <g clipPath={ref("paper-cut")}>
        <path d={codePaper} fill={ref("paper")} />
        <path d={codePaper} fill={ref("grid")} opacity=".68" />
        <rect x="200" y="229" width="245" height="314" filter={ref("mottle")} opacity=".11" />
        <rect x="200" y="229" width="245" height="314" filter={ref("grain")} opacity=".18" />
        <path
          d="M328 292 315 305l16 11m35-28 15 11-13 15m-13-34-13 43"
          stroke={graphite}
          strokeWidth="2.65"
          strokeLinecap="square"
        />
        <path
          d="M264 402c12-18 25-28 42-35 7-2 14 0 19 6-10-7-20-11-36-4-14 6-25 18-25 33l6-5m8-26c-8-6-3-18 3-24 5-5 11-3 12 3"
          stroke={graphite}
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="m380 323 1 4m4-2 1 3m3-1-2 4m-4 2 2 2" stroke="#504439" opacity=".9" />
      </g>

      <g clipPath={ref("mountain-cut")}>
        <path d={mountainPaper} fill={ref("paper")} />
        <path
          d="M425 403 449 381 466 376 482 356 504 354 535 358 558 338 581 328 598 328 627 299 651 286 667 271 684 275 704 260 748 271 779 282 808 274 825 289 851 286 867 296V327L847 338 824 352 813 356 796 360 769 377 747 378 709 384 682 397 647 405 614 426 576 434 560 429 535 434 497 427 473 432 450 421 429 417Z"
          fill={ref("rock")}
        />
        <path
          d="M430 409 485 381 531 392 569 355 611 346 646 308 670 300 645 337 615 362 578 390 558 400 535 425 495 418 474 426ZM637 408 691 357 722 347 750 312 776 300 822 286 813 318 767 340 728 371 696 383 665 404Z"
          fill="#a48e72"
          opacity=".29"
        />
        <path
          d="M647 286 668 271 688 273 707 261 750 270 779 282 808 274 825 287 853 286 859 298 825 293 800 285 770 295 744 282 718 286 693 274 671 291Z"
          fill="#ead6b1"
          opacity=".57"
        />
        <path
          d="M431 419 491 405 536 413 578 383 620 370 689 306 723 293 759 308 800 296 824 304 858 291 866 318 832 330 804 354 782 352 750 375 717 374 683 404 646 412 607 446 519 451Z"
          fill={ref("hatch")}
          opacity=".59"
        />
        <g stroke="#6e614f" strokeWidth="1.45" opacity=".66">
          {terrainFolds.slice(8).map((fold) => (
            <path key={fold} d={fold} />
          ))}
        </g>
        <g stroke="#d9c6a3" strokeWidth="1.1" opacity=".6">
          {terrainFolds.slice(0, 8).map((fold) => (
            <path key={fold} d={fold} />
          ))}
        </g>
        <path
          d="M431 414 513 375 551 378 603 344 632 324 671 309 708 282 778 294 862 281V380L600 477Z"
          fill={ref("screen")}
          opacity=".5"
        />
        <rect x="418" y="192" width="454" height="261" filter={ref("mottle")} opacity=".46" />
        <rect x="418" y="192" width="454" height="261" filter={ref("grain")} opacity=".54" />
      </g>

      <g clipPath={ref("pixel-cut")}>
        <path d={pixelPaper} fill={ref("paper")} />
        <rect x="586" y="450" width="93" height="88" fill="#c5ae89" />
        <path d="M586 469h15v37h-15Zm28-19h16v18h-16Zm27 52h16v36h-16Z" fill="#e9d4b2" />
        <path d="M542 462h161v101H542Z" fill={ref("grid")} opacity=".29" />
        <g transform="translate(591 458)" fill="#171614">
          {pixels.map(([x, y]) => (
            <rect key={`${x}-${y}`} x={19 * x} y={16 * y} width="19.25" height="16.25" />
          ))}
        </g>
        <rect x="542" y="434" width="160" height="130" filter={ref("mottle")} opacity=".11" />
        <rect x="542" y="434" width="160" height="130" filter={ref("grain")} opacity=".19" />
      </g>
      <path
        d="M683 447h12v14h-12Zm13-7h27v30h-27Zm-10 33h17v14h-17Zm18 4h19v23h-19Zm-31 16h12v13h-12Z"
        fill="#d8bf97"
      />
      <path d="M696 440h11v14h-11Zm-10 33h8v9h-8Zm27 16h9v10h-9Z" fill={cream} />
      <path d="M708 457h14v13h-14Zm-3 23h8v8h-8Z" fill="#41382d" />

      <path d={route} stroke={red} strokeWidth="4.2" strokeDasharray="10 6" strokeLinecap="round" />
      <circle cx="181" cy="502" r="6.3" fill={red} stroke={cream} strokeWidth="1.55" />
      <Compass />
      {redNodes.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="9.7" fill={red} stroke={cream} strokeWidth="4.9" />
      ))}
      <path d="M789 134c15-5 23 12 46 6-16 12-22 25-46 19Z" fill={red} />
      <path d="M789 190v-56" stroke={cream} strokeWidth="2.85" />
      <circle cx="789" cy="134" r="2.8" fill={cream} />
    </svg>
  );
}
