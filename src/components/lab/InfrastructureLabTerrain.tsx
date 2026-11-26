import { useId } from "react";
import "./infrastructure-lab-terrain.css";

const westContours = [
  "M-20 306 17 326 37 343 49 354 66 364 77 375 96 385 116 401 135 412 158 420 188 427 211 429 229 437 267 447 302 453",
  "M-16 326 16 343 25 354 39 358 54 371 70 377 87 391 104 400 121 414 146 424 173 430 188 438 222 445 255 449 279 456",
  "M-20 347 5 359 28 369 42 379 58 388 74 401 97 412 121 425 142 433 161 436 174 443 203 449 222 457 249 459",
  "M-18 367 6 378 30 385 45 396 66 404 80 417 103 427 129 433 153 446 178 449 199 456 216 462",
  "M-16 388 14 398 30 408 57 419 78 432 108 441 124 450 153 457 183 465 195 472",
  "M-19 413 8 425 31 431 51 444 74 452 103 464 133 468 164 475",
  "M-11 433 23 442 48 455 74 462 96 472 118 475 144 483",
  "M-14 453 17 461 40 475 64 482 86 486 112 487",
];

const eastContours = [
  "M1690 153 1662 167 1636 180 1614 191 1595 209 1577 219 1552 230 1534 247 1514 253 1494 270 1473 281 1447 300 1417 310 1371 335",
  "M1688 174 1662 186 1640 204 1619 211 1600 227 1582 235 1564 249 1544 255 1528 269 1506 282 1479 288 1454 307 1421 318",
  "M1689 195 1661 205 1646 221 1629 226 1612 238 1594 245 1579 258 1561 266 1544 278 1521 282 1499 297 1466 310 1443 321",
  "M1693 215 1673 221 1655 231 1640 241 1623 248 1605 260 1588 268 1575 278 1549 286 1533 294 1518 303 1489 314",
  "M1687 236 1661 244 1643 256 1629 262 1610 276 1591 281 1572 292 1550 301 1524 310",
  "M1690 259 1661 268 1640 277 1616 289 1594 298 1567 309",
];

const foothillContours = [
  "M506 473 548 472 568 467 602 464 632 455 658 451 680 438 714 433 742 424 775 433 798 438 829 450 856 456",
  "M573 476 610 470 636 471 659 463 682 455 705 451 728 443 743 429 753 437 768 442 789 446 815 452",
  "M637 481 666 473 684 469 709 465 732 454 751 450 770 453 800 460",
];

export function InfrastructureLabContours() {
  const id = useId();
  const west = `${id}-west`;
  const east = `${id}-east`;
  const middle = `${id}-middle`;

  return (
    <div className="infrastructure-lab-contours" aria-hidden="true">
      <svg viewBox="0 0 1672 520" preserveAspectRatio="none" focusable="false">
        <defs>
          <linearGradient id={west} x1="0" x2="1">
            <stop stopColor="#d34d47" stopOpacity=".52" />
            <stop offset=".73" stopColor="#cf4d46" stopOpacity=".32" />
            <stop offset="1" stopColor="#de746b" stopOpacity=".09" />
          </linearGradient>
          <linearGradient id={east} x1="0" x2="1">
            <stop stopColor="#c9463d" stopOpacity=".07" />
            <stop offset=".58" stopColor="#cb4a43" stopOpacity=".37" />
            <stop offset="1" stopColor="#b94a43" stopOpacity=".56" />
          </linearGradient>
          <linearGradient id={middle} x1="0" x2="1">
            <stop stopColor="#cb584e" stopOpacity=".05" />
            <stop offset=".65" stopColor="#cb584e" stopOpacity=".34" />
            <stop offset="1" stopColor="#cb584e" stopOpacity=".06" />
          </linearGradient>
        </defs>
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g stroke={`url(#${west})`}>
            {westContours.map((d, index) => (
              <path key={d} d={d} strokeWidth={index ? ".72" : "1.05"} />
            ))}
          </g>
          <g stroke={`url(#${east})`}>
            {eastContours.map((d, index) => (
              <path key={d} d={d} strokeWidth={index ? ".71" : "1.1"} />
            ))}
          </g>
          <g stroke={`url(#${middle})`} strokeWidth=".76">
            {foothillContours.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        </g>
        <g
          className="infrastructure-lab-contours__construction"
          fill="none"
          stroke="#302725"
          strokeWidth=".9"
          strokeLinecap="round"
        >
          <path d="M823 87h40M843 65v44" opacity=".68" />
          <path d="M1590 88h34M1607 72v33" opacity=".69" />
          <path d="M835 87h16M843 79v16m756-7h16m-8-8v16" opacity=".28" />
        </g>
      </svg>
    </div>
  );
}

const skyline =
  "M-18 44 18 34 50 22 86 12 122 25 150 36 187 49 226 62 263 72 303 83 343 77 385 66 431 52 477 34 524 18 568 34 606 47 654 65 691 74 731 87 772 97 809 100 847 93 899 80 949 65 982 55 1032 40 1096 23 1130 35 1172 50 1205 62 1249 76 1298 46 1345 66 1384 82 1421 92 1460 75 1500 60 1541 39 1582 19 1623 2 1659 16 1690 31";

const frontRidges = [
  "M-12 62 25 53 43 42 67 34 86 12 96 30 119 44 149 55 169 68 214 81 265 99 294 108",
  "M194 111 227 102 263 90 303 83 330 92 369 106",
  "M320 112 363 95 400 85 440 67 483 50 502 40 524 18 534 34 549 44 575 56 615 66 649 77 677 92 714 109",
  "M544 114 567 102 601 91 638 87 656 83 691 74 722 85 746 100 780 107",
  "M766 112 796 108 841 101 870 95 903 83 930 71 952 66 984 57 1010 61 1045 46 1096 23 1099 42 1119 53 1154 66 1176 77 1219 95 1280 113",
  "M1178 111 1216 94 1249 76 1279 72 1298 46 1314 62 1340 75 1371 84 1398 101 1439 108",
  "M1419 111 1434 105 1450 90 1469 83 1498 63 1530 48 1581 25 1623 2 1618 22 1601 43 1593 60 1577 75 1548 91 1533 107",
  "M1618 7 1634 24 1654 37 1682 57",
];

const etchedContours = [
  "M-8 49 15 43 37 35 58 25 78 18m-80 40 28-9 20-9 29-12m25 5 28 17 27 9 23 14 36 11 27 10 30 7M12 74l26-13 29-11 30-11 15 3m-96 42 27-12 25-12 24-8 26 2m-98 42 37-16 34-15 31-5 16 4m-96 41 34-11 20-12 24-12 27-1 37 14 18 6m-85 10 54-22 25 5 23 9m-24 15 25-12 28 1 42 12",
  "M292 90l31 1 40-12 30-12 36-13 48-18 43-13m-189 77 34-12 34-9 27-14 31-10 16-7 22-7m-120 68 27-15 34-12 25-11 26-9 29-14 15-17m-138 82 33-11 22-11 36-12 31-13 25-8 18-13m-117 68 30-12 20-9 27-8 20-14 20-8 21-12m-71 67 28-13 20-15 29-12 15-11m-46 52 33-20 30-12 24-7",
  "M532 32l21 18 38 12 25 9 43 18 34 8 38 13m-195-67 20 24 24 7 34 11 20 10 27 9m-121-52 10 25 30 7 23 11 23 13m-81-50 14 23 17 12 18 15m-56-50 6 22 15 19 19 12m-38-47-5 31 5 20m-16-42-2 24-9 18m174-30 30 10 25 11m-26-5 35 13",
  "M799 105 844 98 879 88 910 81 939 67 972 59 993 53 1031 42 1071 31m-223 82 37-11 35-11 34-15 38-9 31-12 26-10m-95 72 40-19 36-9 26-13 12-15 14-12m-77 65 17-10 33-11 24-13 13-16m-57 53 23-12 25-10 21-16 5-14m-17 53 17-19 8-16 3-11m-9-7 12 23 19 17 22 12m-19-59 22 14 26 15 20 14 25 10",
  "M1165 58l32 14 30 15 20 9 38 15m-54-24 25-5 38-18 11-10m-54 45 24-10 22-11 17-15m-39 45 22-5 18-9 17-17m1-9 23 18 15 7 24 7 28 10m-70-21 25 10 37 12m-38-6 30 9m89-37 34-17 27-19 31-15 36-15 27-13m-117 67 43-18 30-14 16-7 21-17m-109 75 32-17 25-11 24-11 13-10m-63 58 31-14 20-13 13-13m-26 46 35-23 15-14m-15 37 24-20 8-12m-1-46 21 20 31 15m-47-22 21 24 26 14m-50-23 10 17 20 14 18 9",
];

const redFacets = [
  {
    face: "M86 12 122 25 166 42 207 55 233 64 273 76 233 72 194 82 161 75 140 61 112 46 98 28Z",
    shade: "M86 12 111 25 146 39 181 53 169 62 138 51 112 37Z",
  },
  {
    face: "M1096 23 1130 35 1172 50 1205 62 1249 76 1298 95 1357 108 1287 108 1243 98 1217 93 1176 77 1154 66 1138 53 1119 52 1103 37Z",
    shade: "M1096 23 1120 33 1152 47 1185 58 1160 64 1139 53 1119 52 1103 37Z",
  },
];

export function InfrastructureLabMountains() {
  const id = useId();
  const paper = `${id}-mountain-paper`;
  const hatch = `${id}-mountain-hatch`;
  const terrain = `${skyline}V110H-18Z`;
  const clip = `${id}-mountain-clip`;

  return (
    <svg
      className="infrastructure-lab-mountains"
      viewBox="0 0 1672 108"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={clip}>
          <path d={terrain} />
        </clipPath>
        <linearGradient id={paper} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#fff5f0" stopOpacity=".43" />
          <stop offset="1" stopColor="#e9a9a0" stopOpacity=".19" />
        </linearGradient>
        <pattern
          id={hatch}
          width="4.7"
          height="13"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-61)"
        >
          <path d="M.2-1v15M3 1v10" stroke="#fff1e7" strokeWidth=".53" opacity=".77" />
          <path d="M1.55-1v15M4 6v6" stroke="#7f2421" strokeWidth=".39" opacity=".49" />
        </pattern>
      </defs>
      <path d={terrain} fill={`url(#${paper})`} />
      <g clipPath={`url(#${clip})`}>
        <g fill="none" stroke="#c14a3b" strokeWidth=".68" opacity=".37" strokeLinecap="round">
          {etchedContours.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g fill="none" stroke="#d94a42" strokeWidth=".8" strokeLinejoin="round" opacity=".63">
          {frontRidges.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        {redFacets.map(({ face, shade }) => (
          <g key={face}>
            <path d={face} fill="#dc302b" opacity=".84" />
            <path d={shade} fill="#bc2026" opacity=".43" />
            <path d={face} fill={`url(#${hatch})`} stroke="#b8342d" strokeWidth=".56" />
          </g>
        ))}
      </g>
      <path d={skyline} fill="none" stroke="#aa4a40" strokeWidth="1.05" strokeLinejoin="round" />
    </svg>
  );
}
