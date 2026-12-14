import { useCopy } from "@/i18n/use-copy";
import { LocalizedLink } from "@/i18n/LocalizedLink";
import { SectionLabel } from "@/components/typography";
import { SNABBPROV, SECTIONS } from "@/content/portfolio";
import { AiLabFeature } from "./AiLabFeature";
import { InfrastructureFeature } from "./InfrastructureFeature";
import { InfrastructureHandoff } from "./InfrastructureHandoff";
import { SelectedWorkSkyline } from "./SelectedWorkSkyline";
import { SnabbprovIllustration } from "./SnabbprovIllustration";
import { SnabbprovLandscapeTransition } from "./SnabbprovLandscapeTransition";
import "./selected-work.css";

export function SelectedWork() {
  const t = useCopy();
  return (
    <div id="work">
      <section className="selected-work" aria-labelledby="selected-work-title">
        <header className="selected-work-frame selected-work-intro">
          <div>
            <SectionLabel index={SECTIONS.work.sectionId} className="selected-work-label">
              {t("Selected work")}
            </SectionLabel>
            <h2 id="selected-work-title">
              {t(t("Ideas, applications & the") + " ")}
              <span>{t("systems behind them.")}</span>
            </h2>
          </div>
          <div className="selected-work-skyline-wrap">
            <SelectedWorkSkyline />
            <span className="label-mono selected-work-count">{t("03 featured")}</span>
          </div>
        </header>

        <article className="selected-work-feature" aria-labelledby="snabbprov-feature-title">
          <div className="selected-work-frame selected-work-feature-grid">
            <div className="selected-work-copy">
              <p className="label-mono selected-work-eyebrow">
                {SNABBPROV.itemId} / {t(SNABBPROV.category)}
              </p>
              <h3 id="snabbprov-feature-title" className="selected-work-project-title">
                {t(SNABBPROV.name)}
                <span aria-hidden="true" />
              </h3>
              <p className="selected-work-tagline">{t(SNABBPROV.featured.tagline)}</p>
              <p className="selected-work-description">{t(SNABBPROV.featured.description)}</p>
              <p className="label-mono selected-work-stack">
                {t(SNABBPROV.featured.stack.join(" / "))}
              </p>
              <LocalizedLink to="/work" className="label-mono selected-work-cta">
                {t("Read the build")}
                <svg viewBox="0 0 44 18" aria-hidden="true" focusable="false">
                  <path
                    d="M1 9h40m-7-7 7 7-7 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </LocalizedLink>
            </div>
            <SnabbprovIllustration />
          </div>
          <SnabbprovLandscapeTransition />
        </article>
      </section>

      <AiLabFeature />
      <InfrastructureHandoff />
      <InfrastructureFeature />
    </div>
  );
}
