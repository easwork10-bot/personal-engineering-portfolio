import { useCopy } from "@/i18n/use-copy";
import { BrowserFrame } from "@/components/previews/BrowserPreview";
import { FlyttRadarConceptMap } from "./FlyttRadarConceptMap";
import "./flyttradar-browser-preview.css";

const signals = [
  { id: "SIGNAL A", direction: "INBOUND", x: 232, y: 134, radius: 59 },
  { id: "SIGNAL B", direction: "OUTBOUND", x: 403, y: 213, radius: 59 },
  { id: "SIGNAL C", direction: "INBOUND", x: 171, y: 273, radius: 22 },
] as const;

const scoreRows = [
  ["Evidence", "Observed facts"],
  ["Timing", "Directional window"],
  ["Data quality", "Traceable sources"],
] as const;

/** FlyttRadar concept exhibit with illustrative signal fixtures. */
export function FlyttRadarPreview() {
  const t = useCopy();
  const example = signals[0];
  return (
    <figure className="fr-browser">
      <BrowserFrame url="FlyttRadar / Signals · Geographic view" className="fr-browser__frame">
        <div className="fr-browser__viewport">
          <div className="fr-browser__sidebar">
            <div className="fr-browser__sidebar-heading">
              <p className="fr-browser__brand">
                FlyttRadar<span>/</span>
              </p>
              <p className="fr-browser__sidebar-data">{t("Data / Geo / Signals")}</p>
            </div>
            <p className="fr-browser__ranked">{t("Ranked signals / Concept")}</p>
            <ol
              className="fr-browser__ranking"
              role="list"
              aria-label={t("Concept signal ranking")}
            >
              {signals.map(({ id, direction }, index) => (
                <li key={id}>
                  <span className="fr-browser__rank">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <p>{t(id)}</p>
                    <p className="fr-browser__direction">{t(direction)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="fr-browser__map">
            <p className="fr-browser__map-label">{t("Geographic signal map")}</p>
            <FlyttRadarConceptMap signals={signals} />
          </div>

          <div className="fr-browser__score">
            <p className="fr-browser__signal-id">
              {t(example.id)} / {t(example.direction)}
            </p>
            <h3>FlyttScore</h3>
            <p className="fr-browser__support">{t("Decision support")}</p>
            <dl className="fr-browser__score-factors">
              {scoreRows.map(([label, detail]) => (
                <div key={label}>
                  <dt>{t(label)}</dt>
                  <dd>{t(detail)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </BrowserFrame>
      <figcaption>{t("FlyttRadar / Concept preview · Illustrative data")}</figcaption>
    </figure>
  );
}
