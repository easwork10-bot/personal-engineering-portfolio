import { useCopy, useLocale } from "@/i18n/use-copy";
import { THESIS } from "@/content/portfolio";
import { AcademicResearchProcess } from "./AcademicResearchProcess";
import { AcademicTerrainRelief } from "./AcademicTerrainRelief";
import "./academic-study-details.css";

function StudyBoundary() {
  return (
    <div className="academic-study__boundary" aria-hidden="true">
      <svg viewBox="0 0 240 116" preserveAspectRatio="none" focusable="false">
        <path d="M0 114 85 29Q104 10 130 10H240" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="academic-study__boundary-rule" />
      <span className="academic-study__stripes" />
    </div>
  );
}

function MethodStripOutline() {
  return (
    <svg
      className="academic-study__strip-outline"
      viewBox="0 0 760 86"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M240 2H749Q760 2 755 14L724 77Q721 84 712 84H18" vectorEffect="non-scaling-stroke" />
      <path
        d="M670 84H712Q721 84 724 77L749 26"
        vectorEffect="non-scaling-stroke"
        className="academic-study__strip-accent"
      />
    </svg>
  );
}

export function AcademicStudyDetails() {
  const t = useCopy();
  const swedish = useLocale() === "sv";
  return (
    <section
      id="study-details"
      className="academic-study"
      aria-labelledby="study-title"
      tabIndex={-1}
    >
      <div className="academic-study__inner">
        <AcademicResearchProcess />
      </div>

      <StudyBoundary />

      <div className="academic-study__inner">
        <div className="academic-study__methods">
          <div className="academic-study__overview">
            <div className="academic-study__copy">
              <h2 id="study-title">
                <span>{swedish ? "Forsknings" : "Research"}</span>
                {swedish ? "" : " "}
                <span>
                  {swedish ? "metoder" : "Methods"}
                  <span className="academic-study__period">.</span>
                </span>
              </h2>
              <p>{t(THESIS.methodsDescription)}</p>
            </div>
            <div className="academic-study__terrain">
              <AcademicTerrainRelief />
            </div>
          </div>

          <dl className="academic-study__groups">
            {THESIS.methodGroups.map(({ label, items }) => (
              <div className="academic-study__strip" key={label}>
                <dt>{t(label)}</dt>
                <dd>
                  <MethodStripOutline />
                  <ul role="list">
                    {items.map((item, index) => (
                      <li key={item}>
                        {t(item)}
                        {index < items.length - 1 && <span aria-hidden="true">/</span>}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="academic-study__finish" aria-hidden="true">
          <span className="academic-study__ticks" />
          <span className="academic-study__finish-rule" />
          <span className="academic-study__stripes" />
        </div>

        <details className="academic-study__notes">
          <summary>{t("Detailed study notes")}</summary>
          <dl>
            {THESIS.method.map(([name, detail]) => (
              <div key={name}>
                <dt>{t(name)}</dt>
                <dd>{t(detail)}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </section>
  );
}
