import { useCopy } from "@/i18n/use-copy";
import { LocalizedLink } from "@/i18n/LocalizedLink";
import { SectionLabel } from "@/components/typography";
import { THESIS, SECTIONS } from "@/content/portfolio";
import { AcademicFeatureBackdrop } from "./AcademicFeatureBackdrop";
import { AcademicVisualization } from "./AcademicVisualization";
import "./academic-feature.css";

export function AcademicHighlight() {
  const t = useCopy();
  return (
    <section id="academic" className="academic-feature" aria-labelledby="academic-feature-title">
      <AcademicFeatureBackdrop />
      <div className="academic-feature__layout">
        <div className="academic-feature__copy">
          <SectionLabel
            index={SECTIONS.academic.sectionId}
            tone="academic"
            className="academic-feature__eyebrow"
          >
            {t("Academic / Featured research")}
          </SectionLabel>
          <h2 id="academic-feature-title">
            <span>{t("Making coordinate")}</span>{" "}
            <span className="academic-feature__heading-accent">
              {t("uncertainty visible")}
              <span className="academic-feature__period">.</span>
            </span>
          </h2>
          <p className="academic-feature__description">{t(THESIS.summary)}</p>
          <dl className="academic-feature__facts">
            {THESIS.meta.map(([k, v]) => (
              <div key={k}>
                <dt className="label-mono">{t(k)}</dt>
                <dd>{t(v)}</dd>
              </div>
            ))}
          </dl>
          <LocalizedLink to="/academic" className="label-mono academic-feature__cta">
            {t("Academic archive")}
            <svg viewBox="0 0 28 18" aria-hidden="true" focusable="false">
              <path d="M1 9h23m-6-5 6 5-6 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </LocalizedLink>
        </div>
        <figure className="academic-feature__figure">
          <div className="label-mono academic-feature__figure-label">
            {THESIS.itemId} / {t(THESIS.title)}
          </div>
          <AcademicVisualization />
          <figcaption className="label-mono academic-feature__caption">
            <span className="academic-feature__method-key" aria-hidden="true">
              {t("2D view · 2D symbolic · 3D vector")}
            </span>
            {t("Schematic illustration — not thesis results")}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
