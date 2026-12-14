import { useCopy } from "@/i18n/use-copy";
import { useId } from "react";
import { FLYTTRADAR_MURAL as content } from "@/content/portfolio";
import { FlyttRadarDatabaseGlyph } from "./FlyttRadarPipeline";
import "./flyttradar-rails.css";

const scoreBars = [22, 38, 28, 48, 42, 58] as const;
const trendPoints = [
  [1, 67],
  [64, 42],
  [90, 55],
  [121, 35],
  [144, 43],
  [178, 20],
  [206, 35],
  [251, 3],
] as const;

function ScoreChart() {
  return (
    <svg
      className="fr-work-score-rail__bars"
      viewBox="0 0 163 65"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M1 63H162" stroke="var(--fr-work-line)" strokeWidth="1" />
      {scoreBars.map((height, index) => (
        <rect
          key={height}
          x={9 + index * 26}
          y={63 - height}
          width="16"
          height={height}
          fill={index === scoreBars.length - 1 ? "var(--fr-work-red)" : "#77787a"}
          opacity={index === scoreBars.length - 1 ? ".83" : 0.45 + index * 0.07}
        />
      ))}
    </svg>
  );
}

export function FlyttRadarScoreRail() {
  const t = useCopy();
  return (
    <aside className="fr-work-score-rail" aria-label={t("FlyttRadar score and storage")}>
      <div className="fr-work-score-rail__guide">
        <p>
          {t("Signals from")}
          <br />
          {t("real world data.")}
        </p>
        <svg viewBox="0 0 192 93" aria-hidden="true" focusable="false" fill="none">
          <path d="M161 12c21 7 31 26 24 48 M8 61c-7 12 2 24 16 28m-6-5 6 5-8 3" />
        </svg>
      </div>
      <div className="fr-work-score-rail__score">
        <ScoreChart />
        <h3>FlyttScore</h3>
        <dl aria-label={t("Illustrative FlyttScore breakdown")}>
          {content.scores.map(([label, value]) => (
            <div key={label}>
              <dt>{t(label)}</dt>
              <dd>{t(value)}</dd>
            </div>
          ))}
        </dl>
        <small>{t("Illustrative score")}</small>
      </div>
      <div className="fr-work-score-rail__storage">
        <FlyttRadarDatabaseGlyph className="fr-work-score-rail__storage-icon" />
        <div>
          <h3>{t(content.database.name)}</h3>
          <p>
            {content.database.storage.map((detail) => (
              <span key={detail}>{t(detail)}</span>
            ))}
          </p>
        </div>
      </div>
    </aside>
  );
}

function RegionalMap() {
  const t = useCopy();
  return (
    <figure className="fr-work-geo-rail__region">
      <svg
        viewBox="0 0 207 127"
        role="img"
        aria-label={t("Schematic regional markers for Bollnäs, Gävle and Söderhamn")}
      >
        <path
          d="m59 4 13 7-2 9-7 12-3 10-8 11 1 8-8 7-4 12-7 3-7 10-2 9-7 20-14-5 3-8 1-12-3-9 7-10 6-9 2-12 7-13 6-9 2-10 8-9 2-9Z"
          fill="none"
          stroke="#676a6c"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M60 35h51M45 65h65M41 93h70"
          fill="none"
          stroke="#797c7e"
          strokeWidth="1"
          strokeDasharray="4 3"
        />
        <g fill="var(--fr-work-red)" stroke="var(--fr-work-paper)" strokeWidth="1.15">
          <circle cx="60" cy="35" r="3.1" />
          <circle cx="45" cy="65" r="5.3" />
          <circle cx="41" cy="93" r="5.8" />
        </g>
        <g fill="var(--fr-work-ink)" fontFamily="var(--font-mono)" fontSize="13">
          <text x="118" y="39">
            Bollnäs
          </text>
          <text x="118" y="69">
            Gävle
          </text>
          <text x="118" y="97">
            Söderhamn
          </text>
        </g>
      </svg>
      <figcaption>{t("Schematic locations")}</figcaption>
    </figure>
  );
}

function SignalTrend() {
  const t = useCopy();
  const hatch = useId();
  const trendLine = `M${trendPoints.map((point) => point.join(" ")).join("L")}`;

  return (
    <figure className="fr-work-geo-rail__trend">
      <figcaption>
        <span>{t("Signal trend")}</span>
        <small>{t("Illustrative")}</small>
      </figcaption>
      <svg viewBox="0 0 254 69" aria-hidden="true" focusable="false">
        <defs>
          <pattern id={hatch} width="7" height="7" patternUnits="userSpaceOnUse">
            <path d="m-1 8 9-9" stroke="currentColor" strokeWidth=".65" opacity=".33" />
          </pattern>
        </defs>
        <path d={`${trendLine}V68H1Z`} fill={`url(#${hatch})`} />
        <path d={trendLine} fill="none" stroke="currentColor" strokeWidth="1.45" />
        {trendPoints.slice(1).map(([x, y]) => (
          <circle
            key={x}
            cx={x}
            cy={y}
            r="2.65"
            fill="var(--fr-work-paper)"
            stroke="currentColor"
          />
        ))}
      </svg>
    </figure>
  );
}

export function FlyttRadarGeoRail() {
  const t = useCopy();
  return (
    <aside className="fr-work-geo-rail" aria-label={t("FlyttRadar geospatial concepts")}>
      <RegionalMap />
      <div className="fr-work-geo-rail__analysis">
        <div className="fr-work-geo-rail__analysis-header">
          <h3>{t("Geospatial analysis")}</h3>
          <small>{t("Concepts")}</small>
        </div>
        <ul aria-label={t("Illustrative geospatial analysis concepts")} role="list">
          {content.geo.map((concept) => (
            <li key={concept}>{t(concept)}</li>
          ))}
        </ul>
      </div>
      <SignalTrend />
      <svg
        className="fr-work-geo-rail__arrow"
        viewBox="0 0 35 65"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M12 2C34 13 34 45 5 61m3-7-3 7 7 1" />
      </svg>
    </aside>
  );
}
