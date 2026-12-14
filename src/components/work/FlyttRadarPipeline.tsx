import { useCopy } from "@/i18n/use-copy";
import { FLYTTRADAR_MURAL } from "@/content/portfolio";
import "./flyttradar-pipeline.css";

function ModelNodes() {
  return (
    <svg className="fr-pipeline__icon" viewBox="0 0 48 36" aria-hidden="true" focusable="false">
      <path d="m7 28 17-12 5-12M24 16l17 13" fill="none" stroke="currentColor" />
      <g className="fr-pipeline__nodes" strokeWidth="1.5">
        <circle cx="7" cy="28" r="4.6" stroke="currentColor" />
        <circle cx="24" cy="16" r="4.2" stroke="currentColor" />
        <circle cx="29" cy="4.8" r="3.3" className="fr-pipeline__red-node" />
        <circle
          cx="41"
          cy="29"
          r="4.4"
          className="fr-pipeline__red-node fr-pipeline__filled-node"
        />
      </g>
    </svg>
  );
}

export function FlyttRadarDatabaseGlyph({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 30 36"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
    >
      <ellipse cx="15" cy="6" rx="11" ry="4" />
      <path d="M4 6v23c0 6 22 6 22 0V6M4 15c0 5 22 5 22 0M4 23c0 5 22 5 22 0" />
    </svg>
  );
}

function DraftArrows() {
  return (
    <div className="fr-pipeline__draft" aria-hidden="true">
      <svg className="fr-pipeline__draft-entry" viewBox="0 0 67 65" focusable="false">
        <path d="M7 61c-1-26 13-48 39-59m-7 1 7-1-4 6" />
      </svg>
      <svg className="fr-pipeline__draft-flow" viewBox="0 0 67 65" focusable="false">
        <path d="M12 63C4 40 25 15 47 7m-8 1 8-1-5 6" />
      </svg>
      <svg className="fr-pipeline__draft-exit" viewBox="0 0 67 65" focusable="false">
        <path d="M57 4c-1 32-18 46-43 49m6-5-6 5 7 3" />
      </svg>
    </div>
  );
}

export function FlyttRadarPipeline() {
  const t = useCopy();
  return (
    <section
      id="flyttradar-pipeline"
      className="fr-pipeline"
      aria-labelledby="flyttradar-pipeline-title"
      tabIndex={-1}
    >
      <header className="fr-pipeline__heading">
        <h3 id="flyttradar-pipeline-title">{t("Engineering sketch / signal pipeline")}</h3>
        <span>{t("Illustrative sources")}</span>
      </header>
      <ol className="fr-pipeline__stages" role="list" aria-label={t("Architecture stages")}>
        {FLYTTRADAR_MURAL.stages.map(({ title, lines }, index) => {
          const list = index === 0 || index === 1 || index === 4;
          return (
            <li key={title} className="fr-pipeline__stage">
              <h4>{t(title)}</h4>
              <div className="fr-pipeline__stage-body">
                {index === 2 && <ModelNodes />}
                {index === 3 && <FlyttRadarDatabaseGlyph className="fr-pipeline__icon" />}
                {list ? (
                  <ul className="fr-pipeline__nodes-list" role="list">
                    {lines.map((label) => (
                      <li
                        key={label}
                        className={
                          label === "FlyttScore" ? "fr-pipeline__node--featured" : undefined
                        }
                      >
                        {t(label)}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>
                    {lines.map((label) => (
                      <span key={label}>{t(label)}</span>
                    ))}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <ol className="fr-pipeline__processing" role="list" aria-label={t("Processing steps")}>
        {FLYTTRADAR_MURAL.lifecycle.map((step) => (
          <li key={step} data-step={step}>
            {t(step)}
          </li>
        ))}
      </ol>
      <DraftArrows />
    </section>
  );
}
