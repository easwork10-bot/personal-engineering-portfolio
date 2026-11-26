import type { CSSProperties } from "react";
import { AboutFeature } from "./AboutFeature";

const width = 1672;
const rise = 40;
const edge = [
  [0, rise],
  [703, rise],
  [743, 0],
  [929, 0],
  [969, rise],
  [width, rise],
] as const;

const outline = `M${edge.map(([x, y]) => `${x} ${y}`).join("L")}`;
const clipPoints = edge.map(
  ([x, y]) => `${(100 * x) / width}% ${y === 0 ? "0px" : "var(--experience-about-rise)"}`,
);
const geometry = {
  "--experience-about-clip": `polygon(${clipPoints.join(", ")}, 100% 100%, 0 100%)`,
} as CSSProperties;

export function ExperienceToAboutTransition() {
  return (
    <div className="experience-about-handoff" style={geometry}>
      <svg
        className="experience-about-transition"
        viewBox={`0 0 ${width} ${rise}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        fill="none"
      >
        <path d={outline} stroke="#fff0e9" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        <path d={outline} stroke="#f01927" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      </svg>
      <AboutFeature />
    </div>
  );
}
