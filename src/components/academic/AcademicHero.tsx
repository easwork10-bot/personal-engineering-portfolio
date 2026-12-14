import { useCopy } from "@/i18n/use-copy";
import { ArrowRight, ExternalLink } from "lucide-react";
import { THESIS } from "@/content/portfolio";
import { AcademicDeviationDiagram } from "./AcademicDeviationDiagram";
import "./academic-hero.css";

type MetricIcon = (typeof THESIS.heroMetrics)[number]["icon"];

function MetricGlyph({ icon }: { icon: MetricIcon }) {
  return (
    <svg
      className="academic-hero__metric-glyph"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      {icon === "prototypes" && (
        <>
          <path className="academic-hero__glyph-ink" d="m33 29 10 6-19 11L5 35l10-6" />
          <path d="m33 20 10 6-19 11L5 26l10-6" />
          <path d="M24 4 43 15 24 26 5 15Z" />
        </>
      )}
      {icon === "participants" && (
        <>
          <path d="M15.2 8a8 8 0 0 0-.7 15.2M12 25a12 12 0 0 0-8 11.3V40h7" />
          <path
            className="academic-hero__glyph-ink"
            d="M33 8a8 8 0 0 1 .8 15.2M36 25a12 12 0 0 1 8 11.3V40h-7"
          />
          <circle cx="24" cy="16" r="8" />
          <path d="M24 25c-6.6 0-12 5.4-12 12v6h24v-6c0-6.6-5.4-12-12-12Z" />
        </>
      )}
      {icon === "methods" && (
        <>
          <path d="m24 3 19 11v21L24 46 5 35V14Z" />
          <path d="m5 14 19 11 19-11M24 25v21" />
        </>
      )}
    </svg>
  );
}

function AcademicDraftingMarks() {
  return (
    <svg
      className="academic-hero__drafting"
      viewBox="0 0 1672 864"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" vectorEffect="non-scaling-stroke">
        <path
          d="M119-73A149 149 0 0 1-25 68M1580 883a128 128 0 0 1 132-111"
          stroke="#8e9395"
          strokeOpacity=".3"
          strokeDasharray="4 3"
        />
        <path d="M54 683v18m-9-9h18m1537-671v20m-10-10h20" stroke="#ee1025" strokeOpacity=".6" />
        <path
          d="M34 303h10m-10 12h10m-10 12h10m-10 12h10m-10 12h10m-10 24h10m-10 12h10m-10 12h10m-10 12h10m-10 12h10"
          stroke="#677579"
          strokeOpacity=".8"
        />
        <path d="M34 363h10" stroke="#ee1025" />
      </g>
    </svg>
  );
}

export function AcademicHero() {
  const t = useCopy();
  const [titleLead, titlePartner] = THESIS.heroTitleLines;

  return (
    <section className="academic-hero" aria-labelledby="academic-hero-title">
      <AcademicDraftingMarks />
      <div className="academic-hero__inner">
        <div className="academic-hero__overview">
          <div className="academic-hero__copy">
            <p className="academic-hero__eyebrow">
              <span>{THESIS.itemId}</span>
              {t("Academic / Bachelor thesis")}
            </p>
            <div className="academic-hero__readout">
              <h1 id="academic-hero-title" className="academic-hero__title">
                <span>{t(titleLead)}</span>{" "}
                <span>
                  {t(titlePartner)}
                  <span className="academic-hero__period">.</span>
                </span>
              </h1>
              <p className="academic-hero__summary">{t(THESIS.heroDescription)}</p>
              <dl className="academic-hero__metrics">
                {THESIS.heroMetrics.map(({ icon, label, value }) => (
                  <div key={icon} className="academic-hero__metric">
                    <dt>{t(label)}</dt>
                    <dd>
                      <MetricGlyph icon={icon} />
                      <span>{t(value)}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="academic-hero__actions">
                <a
                  className="academic-hero__action academic-hero__action--primary"
                  href="#study-details"
                >
                  {t("Explore the study")}
                  <ArrowRight aria-hidden="true" />
                </a>
                <a
                  className="academic-hero__action academic-hero__action--thesis"
                  href={THESIS.documentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("View the thesis")}
                  <ExternalLink aria-hidden="true" />
                  <span className="sr-only"> {t("(PDF, opens in a new tab)")}</span>
                </a>
              </div>
            </div>
          </div>

          <figure className="academic-hero__figure">
            <AcademicDeviationDiagram />
            <figcaption>{t("Schematic illustration")}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
