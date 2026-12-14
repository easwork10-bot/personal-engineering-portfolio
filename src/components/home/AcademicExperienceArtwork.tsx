import { useCopy } from "@/i18n/use-copy";
import { useEffect, useId, useRef, useState } from "react";

type SlabMaterial = {
  top: string;
  left: string;
  right: string;
  edge: string;
};

const PAPER = { top: "#fcf8f5", left: "#d5cdca", right: "#c09c9e", edge: "#a59f9d" };
const IVORY = { top: "#fcf8f6", left: "#ead6d4", right: "#d8c9c5", edge: "#efdfda" };
const ROSE = { top: "#f3d1d0", left: "#d59f9f", right: "#c5a09f", edge: "#e9bfbe" };
const IVORY_CHIP = { top: "#f6f2ef", left: "#c4bbb9", right: "#a9a19f", edge: "#f0e6e1" };
const ROSE_CHIP = { top: "#e2b8b9", left: "#c99f9f", right: "#af8285", edge: "#edc4c3" };
const PORTFOLIO_RED = { top: "#ff2638", left: "#d31b28", right: "#921521", edge: "#d52231" };
const LIGHT_GRAY = { top: "#e2e0dd", left: "#b9b7b4", right: "#898784", edge: "#787673" };

const materials: readonly SlabMaterial[] = [
  PORTFOLIO_RED,
  { top: "#a31825", left: "#7b1420", right: "#55111a", edge: "#c02432" },
  ROSE,
  LIGHT_GRAY,
  { top: "#5d5b59", left: "#42403e", right: "#2b2927", edge: "#777472" },
  IVORY,
];

const slabs = [
  { label: "Upper ivory slab", x: 835, y: 103, radius: 58, depth: 12, original: IVORY },
  { label: "Large rose slab", x: 902, y: 144, radius: 46, depth: 11, original: ROSE },
  { label: "Left ivory slab", x: 765, y: 133, radius: 56, depth: 15, original: PAPER },
  { label: "Small ivory slab", x: 694, y: 170, radius: 34, depth: 5, original: IVORY_CHIP },
  { label: "Small rose slab", x: 965, y: 175, radius: 34, depth: 5, original: ROSE_CHIP },
  { label: "Foreground red slab", x: 835, y: 173, radius: 58, depth: 15, original: null },
] as const;

type SlabName = (typeof slabs)[number]["label"];
const materialResetMs = 30_000;

function IsometricSlab({
  x,
  y,
  radius,
  depth,
  material,
  label,
  describedBy,
  onActivate,
}: {
  x: number;
  y: number;
  radius: number;
  depth: number;
  material: SlabMaterial;
  label: SlabName;
  describedBy: string;
  onActivate: () => void;
}) {
  const t = useCopy();
  const rise = Math.round(radius * 0.49);
  const left = `${x - radius},${y}`;
  const right = `${x + radius},${y}`;
  const front = `${x},${y + rise}`;
  const frontBase = `${x},${y + rise + depth}`;
  const top = `${x},${y - rise} ${right} ${front} ${left}`;

  return (
    <g
      className="academic-experience-slab"
      strokeLinejoin="round"
      role="button"
      aria-label={t(label)}
      aria-describedby={describedBy}
      tabIndex={0}
      onClick={onActivate}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        if (!event.repeat) onActivate();
      }}
    >
      <polygon
        points={`${left} ${front} ${frontBase} ${x - radius},${y + depth}`}
        fill={material.left}
        className="academic-experience-slab__side"
      />
      <polygon
        points={`${right} ${front} ${frontBase} ${x + radius},${y + depth}`}
        fill={material.right}
        className="academic-experience-slab__side"
      />
      <polygon
        points={top}
        fill={material.top}
        className="academic-experience-slab__top"
        stroke={material.edge}
        strokeWidth=".85"
      />
      <polygon
        points={top}
        className="academic-experience-slab__focus"
        fill="none"
        vectorEffect="non-scaling-stroke"
        aria-hidden="true"
      />
    </g>
  );
}

export function AcademicExperiencePlates() {
  const t = useCopy();
  const group = useRef<SVGGElement>(null);
  const resetTimers = useRef(new Map<SlabName, ReturnType<typeof setTimeout>>());
  const [colors, setColors] = useState<Partial<Record<SlabName, number>>>({});
  const id = useId();
  const reflection = `${id}-reflection`;
  const redTop = `${id}-red-top`;
  const redSide = `${id}-red-side`;
  const instructions = `${id}-slab-instructions`;
  const originalRed = {
    top: `url(#${redTop})`,
    left: "#ec182a",
    right: `url(#${redSide})`,
    edge: "#f42b37",
  };

  useEffect(() => {
    const timers = resetTimers.current;
    const clearTimers = () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
    const observer =
      group.current && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver((entries) => {
            // Keep partial intersections active until the entire slab composition exits.
            if (entries.at(-1)?.isIntersecting === false && timers.size > 0) {
              clearTimers();
              setColors({});
            }
          })
        : null;
    if (group.current) observer?.observe(group.current);
    return () => {
      observer?.disconnect();
      clearTimers();
    };
  }, []);

  function cycleColor(slab: SlabName, initialMaterial: SlabMaterial) {
    const timers = resetTimers.current;
    clearTimeout(timers.get(slab));
    setColors((current) => {
      const index = current[slab];
      const next =
        index === undefined ? materials.indexOf(initialMaterial) : (index + 1) % materials.length;
      return { ...current, [slab]: next };
    });
    timers.set(
      slab,
      setTimeout(() => {
        timers.delete(slab);
        setColors((current) => {
          const next = { ...current };
          delete next[slab];
          return next;
        });
      }, materialResetMs),
    );
  }

  return (
    <g ref={group}>
      <desc id={instructions}>
        {t(
          "Activate to cycle its color. The original color returns after 30 seconds or when the slabs leave view.",
        )}
      </desc>
      <defs>
        <radialGradient id={reflection}>
          <stop stopColor="#ed1e2c" stopOpacity=".27" />
          <stop offset=".47" stopColor="#d91825" stopOpacity=".13" />
          <stop offset="1" stopColor="#c11e2d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={redTop} x1="0" x2=".78" y1="0" y2="1">
          <stop stopColor="#ff2638" />
          <stop offset="1" stopColor="#ff1023" />
        </linearGradient>
        <linearGradient id={redSide}>
          <stop stopColor="#ba101e" />
          <stop offset="1" stopColor="#770e17" />
        </linearGradient>
      </defs>

      <ellipse cx="836" cy="201" rx="109" ry="49" fill={`url(#${reflection})`} />
      {slabs.map(({ label, x, y, radius, depth, original }) => {
        const index = colors[label];
        const selected = index === undefined ? undefined : materials[index];
        return (
          <IsometricSlab
            key={label}
            x={x}
            y={y}
            radius={radius}
            depth={depth}
            label={label}
            describedBy={instructions}
            material={selected ?? original ?? originalRed}
            onActivate={() => cycleColor(label, original === null ? LIGHT_GRAY : PORTFOLIO_RED)}
          />
        );
      })}
    </g>
  );
}

export function AcademicExperienceDrafting() {
  const fade = `${useId()}-draft-fade`;

  return (
    <g fill="none" strokeWidth=".82">
      <defs>
        <linearGradient id={fade} x1="0" x2="0" y1="0" y2="148" gradientUnits="userSpaceOnUse">
          <stop stopColor="#b9a7a6" stopOpacity="0" />
          <stop offset=".54" stopColor="#b9a7a6" stopOpacity=".13" />
          <stop offset="1" stopColor="#b9a7a6" stopOpacity=".29" />
        </linearGradient>
      </defs>
      <path
        d="M-12 2 249 121M-12 33l196 90M-12 94l73 33M-2 46l82-37M-3 110l151-68M53 147l162-73
           M353 69 488 8l205 93-135 61ZM421 100l135-61m-67 92 135-61M387 54l204 93m-135-124 204 93
           M538 107l86-39 70 33-91 41m56 1 100-46 100 46
           M982 128l136-62 137 62m-137 0 137-62 137 62m-205-30 137 62m-68-2 137-62m-70-28 137 62
           M1390 100l164-75 68 31-148 68m13-91 68 31m-33 61 151-69"
        stroke={`url(#${fade})`}
      />
      <path
        d="m-1 111 71 32m-71-9 44 20M1113 121 1673-50m-15 0L1497 1"
        stroke="#d87e82"
        opacity=".24"
      />
    </g>
  );
}
