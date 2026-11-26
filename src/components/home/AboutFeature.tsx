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
  const artworkId = useId();
  const [selectedArea, setSelectedArea] = useState<AboutArea | null>(null);
  const [previewArea, setPreviewArea] = useState<AboutArea | null>(null);
  const activeArea = previewArea ?? selectedArea;

  return (
    <section id="about" className="about-feature" aria-labelledby="about-feature-title">
      <div className="about-feature__layout">
        <div className="about-feature__story">
          <SectionLabel index={SECTIONS.about.sectionId} className="about-feature__label">
            {SECTIONS.about.label}
          </SectionLabel>
          <h2 id="about-feature-title" className="about-feature__title">
            {PERSON.name} — {EDUCATION.field} graduate from the {EDUCATION.university}.
          </h2>
          <p className="about-feature__statement">Software, data and infrastructure in practice.</p>
          <p className="about-feature__description">
            I build web products, data-driven systems, and self-hosted infrastructure, combining
            software engineering with practical experimentation and visualization.
          </p>
          <dl className="about-feature__facts">
            {educationFacts.map(({ label, value }) => (
              <div key={label}>
                <dt className="label-mono">{label}</dt>
                <dd>{value}</dd>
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
          <h3 className="label-mono">Engineering areas</h3>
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
                  <span>{area}</span>
                </button>
              </li>
            ))}
          </ol>
          <span className="sr-only" role="status">
            {selectedArea && `Highlighted in the illustration: ${artworkDetails[selectedArea]}.`}
          </span>
        </div>
      </div>
    </section>
  );
}
