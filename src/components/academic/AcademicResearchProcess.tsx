import { useCopy } from "@/i18n/use-copy";
import { useId } from "react";
import { THESIS } from "@/content/portfolio";
import "./academic-research-process.css";

const progressPath =
  "M66 44C218 59 271 70 423 46C535 29 656 8 753 10C852 12 923 44 1068 59C1202 73 1280 60 1422 48C1448 46 1472 46 1488 47";
const stageNodes = [
  [66, 44],
  [423, 46],
  [753, 10],
  [1068, 59],
  [1422, 48],
] as const;

function ResearchProgressPath() {
  const id = useId();
  const strokeId = `${id}-line`;
  const glowId = `${id}-glow`;

  return (
    <svg
      className="academic-research-process__path"
      viewBox="0 -6 1510 102"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={strokeId}>
          <stop offset="25%" stopColor="#72787b" />
          <stop offset="47%" stopColor="#be3340" />
          <stop offset="60%" stopColor="#be3340" />
          <stop offset="74%" stopColor="#72787b" />
        </linearGradient>
        <radialGradient id={glowId} cx="51%" cy="0%" r="51%" gradientTransform="scale(1 1.75)">
          <stop stopColor="#ee2733" stopOpacity=".19" />
          <stop offset=".64" stopColor="#ee2733" stopOpacity=".065" />
          <stop offset="1" stopColor="#ee2733" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={`${progressPath}V96H66Z`} fill={`url(#${glowId})`} />
      <path d={progressPath} fill="none" stroke={`url(#${strokeId})`} strokeWidth="1.35" />
      <path d="m1475 39 13 8-13 8 5-8z" fill="#555c60" strokeLinejoin="round" />
      <circle cx={stageNodes[2][0]} cy={stageNodes[2][1]} r="13" fill="#e90e27" opacity=".12" />
      {stageNodes.map(([x, y], index) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r={index === 2 ? 8.3 : 7.7}
          fill="#fbf7f3"
          stroke={index === 2 ? "#ef1029" : "#242a2e"}
          strokeWidth={index === 2 ? 4.2 : 1.9}
        />
      ))}
    </svg>
  );
}

export function AcademicResearchProcess() {
  const t = useCopy();
  return (
    <section
      className="academic-research-process"
      aria-labelledby="academic-research-process-title"
    >
      <div className="academic-research-process__head">
        <h2 id="academic-research-process-title">{t("Research process")}</h2>
        <span className="academic-research-process__rule" aria-hidden="true" />
      </div>
      <ol className="academic-research-process__steps" role="list">
        {THESIS.researchProcess.map(({ title, description }, index) => (
          <li key={title} className="academic-research-process__stage">
            <span className="academic-research-process__number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3>{t(title)}</h3>
              <p>{t(description)}</p>
            </div>
          </li>
        ))}
      </ol>
      <ResearchProgressPath />
    </section>
  );
}
