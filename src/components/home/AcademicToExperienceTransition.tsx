import { useCopy } from "@/i18n/use-copy";
import { useId, type CSSProperties } from "react";
import { AcademicExperienceDrafting, AcademicExperiencePlates } from "./AcademicExperienceArtwork";
import { AcademicHighlight } from "./AcademicHighlight";
import { Experience } from "./Experience";
import "./academic-experience-transition.css";

const width = 1672;
const height = 250;
const upperLevel = 120;
const lowerLevel = 152;

const edge = [
  [0, upperLevel],
  [558, upperLevel],
  [594, lowerLevel],
  [1078, lowerLevel],
  [1114, upperLevel],
  [width, upperLevel],
] as const;

const contour = `M${edge.map(([x, y]) => `${x} ${y}`).join("L")}`;
const relativeWidth = (value: number) => (100 * value) / width;

// Map the SVG's points to the same local width used by the responsive overlay.
const edgePoints = edge.map(([x, y]) => `${relativeWidth(x)}% ${relativeWidth(y - upperLevel)}cqw`);
const geometry = {
  "--academic-experience-clip": `polygon(${edgePoints.join(", ")}, 100% 100%, 0 100%)`,
  "--academic-experience-design-width": `${width}px`,
  "--academic-experience-drop": `${relativeWidth(lowerLevel - upperLevel)}cqw`,
  "--academic-experience-offset": `${relativeWidth(-upperLevel)}cqw`,
} as CSSProperties;

export function AcademicToExperienceTransition() {
  const t = useCopy();
  const id = useId();
  const lightSide = `${id}-light`;

  return (
    <div className="academic-experience-handoff" style={geometry}>
      <AcademicHighlight />
      <div className="academic-experience-transition-anchor">
        <svg
          className="academic-experience-transition"
          viewBox={`0 0 ${width} ${height}`}
          focusable="false"
          role="group"
          aria-label={t("Interactive transition slabs")}
        >
          <defs>
            <clipPath id={lightSide}>
              <path d={`${contour}V0H0Z`} />
            </clipPath>
          </defs>
          <g clipPath={`url(#${lightSide})`} aria-hidden="true">
            <AcademicExperienceDrafting />
          </g>
          <g fill="none" strokeLinejoin="round" aria-hidden="true">
            <path
              d={contour}
              className="academic-experience-transition__edge"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={contour}
              className="academic-experience-transition__red"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={contour}
              className="academic-experience-transition__light"
              vectorEffect="non-scaling-stroke"
            />
          </g>
          <g className="academic-experience-transition__plates">
            <AcademicExperiencePlates />
          </g>
        </svg>
      </div>
      <Experience />
    </div>
  );
}
