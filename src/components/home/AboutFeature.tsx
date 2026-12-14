import { useCopy } from "@/i18n/use-copy";
import { useId, useState } from "react";
import { SectionLabel } from "@/components/typography";
import { ABOUT_AREAS, EDUCATION, PERSON, SECTIONS, type AboutArea } from "@/content/portfolio";
import { AboutArchitectureIllustration } from "./AboutArchitectureIllustration";
import { AboutEngineeringIcon } from "./AboutEngineeringIcon";
import "./about-feature.css";

const educationFacts = [
  { label: EDUCATION.field, value: EDUCATION.degree },
  { label: "Graduation", value: EDUCATION.graduation },
  { label: EDUCATION.university, value: EDUCATION.city },
];

const artworkDetails: Record<AboutArea, string> = {
  "Full-stack software": "Code editor panel",
  "AI / agent tooling": "Routing arc and signal nodes",
  "Geospatial systems": "Contour map and location pin",
  "Data processing": "Data cabinet and chart",
  "Interactive visualization": "Layered contour visualization",
  "Linux / self-hosted infrastructure": "Linux penguin",
};

export function AboutFeature() {
  const t = useCopy();
  const artworkId = useId();
  const [selectedArea, setSelectedArea] = useState<AboutArea | null>(null);
  const [previewArea, setPreviewArea] = useState<AboutArea | null>(null);
  const activeArea = previewArea ?? selectedArea;

  return (
    <section id="about" className="about-feature" aria-labelledby="about-feature-title">
      <div className="about-feature__layout">
        <div className="about-feature__story">
          <h2 id="about-feature-title" className="sr-only">
            {t(SECTIONS.about.label)}
          </h2>
          <div aria-hidden="true">
            <SectionLabel index={SECTIONS.about.sectionId} className="about-feature__label">
              {t(SECTIONS.about.label)}
            </SectionLabel>
          </div>
          <p className="about-feature__title">
            {t(PERSON.about.opening)} <span>{t(PERSON.about.curiosity)}</span>
          </p>
          <div className="about-feature__description">
            <p>{t(PERSON.about.exploration)}</p>
            <p>{t(PERSON.about.approach)}</p>
          </div>
          <dl className="about-feature__facts">
            {educationFacts.map(({ label, value }) => (
              <div key={label}>
                <dt className="label-mono">{t(label)}</dt>
                <dd>{t(value)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div id={artworkId} className="about-feature__art">
          <AboutArchitectureIllustration
            activeArea={activeArea}
            emphasis={activeArea === selectedArea ? "selected" : "preview"}
          />
        </div>
        <div className="about-feature__areas">
          <h3 className="label-mono">{t("Engineering areas")}</h3>
          <ol role="list" className="about-feature__area-list">
            {ABOUT_AREAS.map((area, index) => (
              <li key={area}>
                <button
                  type="button"
                  className="about-feature__area-button"
                  aria-controls={artworkId}
                  aria-pressed={selectedArea === area}
                  data-preview={previewArea === area ? "" : undefined}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setPreviewArea(area);
                  }}
                  onPointerLeave={() => setPreviewArea(null)}
                  onPointerCancel={() => setPreviewArea(null)}
                  onClick={() => {
                    setSelectedArea(area);
                    setPreviewArea(null);
                  }}
                >
                  <AboutEngineeringIcon index={index} />
                  <span className="label-mono about-feature__area-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{t(area)}</span>
                </button>
              </li>
            ))}
          </ol>
          <span className="sr-only" role="status">
            {t(
              selectedArea &&
                t("Highlighted in the illustration: {detail}.", {
                  detail: t(artworkDetails[selectedArea]),
                }),
            )}
          </span>
        </div>
      </div>
    </section>
  );
}
