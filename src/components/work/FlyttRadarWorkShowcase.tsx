import { Link } from "@tanstack/react-router";
import { ArrowUpRight, X } from "lucide-react";
import { useRef } from "react";
import { FlyttRadarPreview } from "@/components/previews/FlyttRadarPreview";
import { FLYTTRADAR } from "@/content/portfolio";
import { FlyttRadarBackdrop } from "./FlyttRadarBackdrop";
import { FlyttRadarPipeline } from "./FlyttRadarPipeline";
import { FlyttRadarGeoRail, FlyttRadarScoreRail } from "./FlyttRadarRails";
import "./flyttradar-work.css";

export function FlyttRadarWorkShowcase() {
  const pipelineDetails = useRef<HTMLDialogElement>(null);
  const { itemId, name, engine, category, exhibitDescription, stack } = FLYTTRADAR;

  return (
    <section id="flyttradar" className="fr-work" aria-labelledby="flyttradar-work-title">
      <FlyttRadarBackdrop />
      <div className="fr-work__canvas">
        <div className="fr-work__upper">
          <header className="fr-work__intro">
            <p className="fr-work__eyebrow">
              <strong>{itemId}</strong>
              <span aria-hidden="true" />
              {category}
            </p>
            <h2 id="flyttradar-work-title">
              {name}
              <span aria-hidden="true">.</span>
            </h2>
            <p className="fr-work__subtitle">Operational interface for {engine}.</p>
            <p className="fr-work__description">{exhibitDescription}</p>
            <div className="fr-work__actions">
              <Link to="/work/flyttradar/demo" className="fr-work__cta fr-work__cta--demo">
                Explore signal demo <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <button
                type="button"
                className="fr-work__cta"
                aria-haspopup="dialog"
                aria-controls="flyttradar-pipeline-details"
                onClick={() => pipelineDetails.current?.showModal()}
              >
                View pipeline
              </button>
            </div>
          </header>
          <div className="fr-work__pipeline">
            <FlyttRadarPipeline />
          </div>
          <ul className="fr-work__stack" aria-label="FlyttRadar technologies" role="list">
            {stack.map((technology) => (
              <li key={technology}>{technology}</li>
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
          <h2 id="flyttradar-pipeline-details-title">{engine} pipeline</h2>
          <form method="dialog">
            <button type="submit" aria-label="Close pipeline details">
              <X size={20} aria-hidden="true" />
            </button>
          </form>
        </header>
        <p>
          {FLYTTRADAR.relationship} {FLYTTRADAR.detail}
        </p>
        <ol className="fr-work__domain-stages" aria-label="FlyttSignal domain stages" role="list">
          {FLYTTRADAR.pipeline.map((stage) => (
            <li key={stage}>{stage}</li>
          ))}
        </ol>
        <dl className="fr-work__implementation">
          {FLYTTRADAR.areas.map(([title, description]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </dialog>
    </section>
  );
}
