import { useId } from "react";
import "./hero-to-work-transition.css";

// Each control point gives x and the y positions of the two bounding curves.
// Interpolating corresponding points keeps the contour spacing smooth through both crests.
const CONTOUR_SEGMENTS = [
  [
    [135, 103, 101],
    [235, 101, 106],
    [345, 101, 117],
  ],
  [
    [471, 101, 131],
    [536, 70, 138],
    [644, 70, 135],
  ],
  [
    [755, 70, 133],
    [824, 125, 139],
    [933, 128, 149],
  ],
  [
    [1047, 131, 147],
    [1158, 22, 130],
    [1283, 22, 132],
  ],
  [
    [1394, 21, 135],
    [1450, 76, 100],
    [1540, 83, 96],
  ],
  [
    [1593, 88, 94],
    [1642, 86, 90],
    [1672, 79, 84],
  ],
] as const;

const CONTOUR_COUNT = 25;
const contours = Array.from({ length: CONTOUR_COUNT }, (_, index) => {
  const fraction = index / (CONTOUR_COUNT - 1);
  const segments = CONTOUR_SEGMENTS.map(
    (points) =>
      `C${points.map(([x, near, far]) => `${x} ${(near + (far - near) * fraction).toFixed(2)}`).join(" ")}`,
  );

  return {
    d: `M0 104 ${segments.join(" ")}`,
    opacity: 0.45 * (1 - fraction) + 0.05 * fraction,
    onMobile: index % 3 === 0,
  };
});

const RIGHT_CREST = "C1200 81 1278 38 1360 37 C1447 35 1490 76 1540 83";
const SIGNAL = `M345 101 C471 100 538 72 644 72 C757 72 830 129 968 129 C1036 129 1072 113 1125 101 ${RIGHT_CREST} C1593 89 1630 85 1672 79`;

export function HeroToWorkTransition() {
  const id = useId();
  const baseline = `${id}-baseline`;
  const field = `${id}-field`;
  const signal = `${id}-signal`;
  const wash = `${id}-wash`;

  return (
    <div className="hero-work-transition" aria-hidden="true">
      <svg viewBox="0 8 1672 157" focusable="false">
        <defs>
          <linearGradient id={baseline} x2="1672" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--wave-graphite)" stopOpacity="0" />
            <stop offset="8%" stopColor="var(--wave-graphite)" stopOpacity="0.65" />
            <stop offset="76%" stopColor="var(--wave-graphite)" stopOpacity="0.65" />
            <stop offset="83%" stopColor="var(--wave-graphite)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={field} x2="1672" gradientUnits="userSpaceOnUse">
            <stop offset="15%" stopColor="var(--wave-graphite)" stopOpacity="0" />
            <stop offset="24%" stopColor="var(--wave-graphite)" stopOpacity="0.36" />
            <stop offset="37%" stopColor="var(--wave-graphite)" />
            <stop offset="81%" stopColor="var(--wave-graphite)" />
            <stop offset="90%" stopColor="var(--wave-graphite)" stopOpacity="0.38" />
            <stop offset="98%" stopColor="var(--wave-graphite)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={signal} x2="1672" gradientUnits="userSpaceOnUse">
            <stop offset="39%" stopColor="var(--wave-red)" stopOpacity="0" />
            <stop offset="48%" stopColor="var(--wave-red)" />
            <stop offset="82%" stopColor="var(--wave-red)" />
            <stop offset="98%" stopColor="var(--wave-red)" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={wash} cx="41%" cy="66%" r="56%">
            <stop stopColor="var(--wave-red)" stopOpacity="0.13" />
            <stop offset="1" stopColor="var(--wave-red)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <path d={`M1125 101 ${RIGHT_CREST} V101Z`} fill={`url(#${wash})`} />
        <g fill="none">
          <path d="M0 101H1672" stroke={`url(#${baseline})`} />
          <g stroke={`url(#${field})`}>
            {contours.map(({ d, opacity, onMobile }) => (
              <path
                key={d}
                d={d}
                opacity={opacity}
                className={onMobile ? undefined : "hero-work-transition__detail"}
                vectorEffect="non-scaling-stroke"
                strokeWidth="0.8"
              />
            ))}
          </g>
          <path
            d={SIGNAL}
            stroke={`url(#${signal})`}
            strokeWidth="1.35"
            vectorEffect="non-scaling-stroke"
          />
          <path d="M135 101H193" stroke="var(--wave-red)" strokeWidth="2.4" />

          <g stroke="var(--wave-graphite)">
            <path
              d="M551 93v18m12-18v18m13-18v18m12-18v18m12-18v18"
              opacity="0.68"
              className="hero-work-transition__detail"
            />
            <path d="M1051 46v112m-57-57h114" opacity="0.57" />
            <circle
              cx="1051"
              cy="101"
              r="42.5"
              opacity="0.64"
              strokeDasharray="1 3.4"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              strokeWidth="0.85"
            />
            <path d="M1542 47h28v45" opacity="0.62" />
          </g>
          <rect x="1047" y="97" width="8" height="8" fill="var(--wave-red)" />
          <g stroke="var(--wave-red)" strokeWidth="1.35">
            <path d="M1421 22h8m-4-4v8" />
            <path
              d="m1457 111 11-11m3 11 11-11m3 11 11-11m3 11 11-11m3 11 11-11"
              className="hero-work-transition__detail"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
