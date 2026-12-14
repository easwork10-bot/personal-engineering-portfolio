import { useCopy } from "@/i18n/use-copy";
import { LocalizedLink } from "@/i18n/LocalizedLink";
import { ArrowUpRight, X } from "lucide-react";
import { useRef } from "react";
import { FlyttRadarPreview } from "@/components/previews/FlyttRadarPreview";
import { FLYTTRADAR } from "@/content/portfolio";
import { FlyttRadarBackdrop } from "./FlyttRadarBackdrop";
import { FlyttRadarPipeline } from "./FlyttRadarPipeline";
import { FlyttRadarGeoRail, FlyttRadarScoreRail } from "./FlyttRadarRails";
import "./flyttradar-work.css";

export function FlyttRadarWorkShowcase() {
  const t = useCopy();
  const pipelineDetails = useRef<HTMLDialogElement>(null);
  const { itemId, name, engine, category, exhibitDescription, stack } = FLYTTRADAR;

  return (
    <section id="flyttradar" className="fr-work" aria-labelledby="flyttradar-work-title">
      <FlyttRadarBackdrop />
      <div className="fr-work__canvas">
        <div className="fr-work__upper">
          <header className="fr-work__intro">
            <p className="fr-work__eyebrow">
              <strong>{t(itemId)}</strong>
              <span aria-hidden="true" />
              {t(category)}
            </p>
            <h2 id="flyttradar-work-title">
              {t(name)}
              <span aria-hidden="true">.</span>
            </h2>
            <p className="fr-work__subtitle">
              {t(t("Operational interface for") + " ")}
              {t(engine)}.
            </p>
            <p className="fr-work__description">{t(exhibitDescription)}</p>
            <div className="fr-work__actions">
              <LocalizedLink to="/work/flyttradar/demo" className="fr-work__cta fr-work__cta--demo">
                {t(t("Explore signal demo") + " ")}
                <ArrowUpRight size={16} aria-hidden="true" />
              </LocalizedLink>
              <button
                type="button"
                className="fr-work__cta"
                aria-haspopup="dialog"
                aria-controls="flyttradar-pipeline-details"
                onClick={() => pipelineDetails.current?.showModal()}
              >
                {t("View pipeline")}
              </button>
            </div>
          </header>
          <div className="fr-work__pipeline">
            <FlyttRadarPipeline />
          </div>
          <ul className="fr-work__stack" aria-label={t("FlyttRadar technologies")} role="list">
            {stack.map((technology) => (
              <li key={technology}>{t(technology)}</li>
            ))}
          </ul>
        </div>
        <div className="fr-work__main">
          <div className="fr-work__score">
            <FlyttRadarScoreRail />
          </div>
          <div className="fr-work__preview">
            <FlyttRadarPreview />
          </div>
          <div className="fr-work__geo">
            <FlyttRadarGeoRail />
          </div>
        </div>
      </div>

      <dialog
        id="flyttradar-pipeline-details"
        ref={pipelineDetails}
        className="fr-work__details"
        aria-labelledby="flyttradar-pipeline-details-title"
      >
        <header className="fr-work__details-header">
          <h2 id="flyttradar-pipeline-details-title">
            {t(engine)} {t("pipeline")}
          </h2>
          <form method="dialog">
            <button type="submit" aria-label={t("Close pipeline details")}>
              <X size={20} aria-hidden="true" />
            </button>
          </form>
        </header>
        <p>
          {t(FLYTTRADAR.relationship)} {t(FLYTTRADAR.detail)}
        </p>
        <ol
          className="fr-work__domain-stages"
          aria-label={t("FlyttSignal domain stages")}
          role="list"
        >
          {FLYTTRADAR.pipeline.map((stage) => (
            <li key={stage}>{t(stage)}</li>
          ))}
        </ol>
        <dl className="fr-work__implementation">
          {FLYTTRADAR.areas.map(([title, description]) => (
            <div key={title}>
              <dt>{t(title)}</dt>
              <dd>{t(description)}</dd>
            </div>
          ))}
        </dl>
      </dialog>
    </section>
  );
}
