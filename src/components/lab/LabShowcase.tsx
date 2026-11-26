import { SectionLabel, Tag } from "@/components/typography";
import { AI_LAB, SECTIONS } from "@/content/portfolio";
import { LabArchitecture } from "./LabArchitecture";
import { LabDraftingBackdrop, LabMountains } from "./LabBackground";
import { LabRoutingPath } from "./LabRoutingPath";
import "./lab-showcase.css";

export function LabShowcase() {
  const [title, development, accent] = AI_LAB.titleParts;

  return (
    <section className="lab-showcase" aria-labelledby="lab-showcase-title">
      <LabDraftingBackdrop />
      <div className="lab-showcase__frame">
        <div className="lab-showcase__hero">
          <div className="lab-showcase__copy">
            <SectionLabel
              index={SECTIONS.lab.sectionId}
              tone="inverse"
              className="lab-showcase__eyebrow"
            >
              Lab / {AI_LAB.itemId} / AI Infrastructure · Developer Tooling
            </SectionLabel>
            <h1 id="lab-showcase-title" className="lab-showcase__heading">
              <span className="lab-showcase__heading-start">{title}</span> {development}{" "}
              <span className="lab-showcase__accent">
                {accent}.
                <svg viewBox="0 0 146 23" aria-hidden="true" focusable="false">
                  <path d="M2 17C39 8 97 3 143 2l2 4-7 3C93 8 44 14 6 22Z" fill="currentColor" />
                </svg>
              </span>
            </h1>
            <p className="lab-showcase__description">{AI_LAB.description}</p>
            <ul className="lab-showcase__stack" aria-label="Technologies" role="list">
              {AI_LAB.stack.map((tool) => (
                <li key={tool}>
                  <Tag inverse>{tool}</Tag>
                </li>
              ))}
            </ul>
            <dl className="lab-showcase__overview">
              {AI_LAB.overview.map(({ label, lines }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>
                    {lines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="label-mono lab-showcase__notes">{AI_LAB.operatingNotes}</p>
          </div>
          <div className="lab-showcase__diagram">
            <LabArchitecture />
          </div>
        </div>
        <div className="lab-showcase__pathway">
          <LabRoutingPath />
        </div>
      </div>
      <LabMountains />
    </section>
  );
}
