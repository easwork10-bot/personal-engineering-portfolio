import { useCopy, useLocale } from "@/i18n/use-copy";
import { SectionLabel, Tag } from "@/components/typography";
import { AI_LAB } from "@/content/portfolio";
import { LabArchitecture } from "./LabArchitecture";
import { LabDraftingBackdrop, LabMountains } from "./LabBackground";
import { LabRoutingPath } from "./LabRoutingPath";
import "./lab-showcase.css";

export function LabShowcase() {
  const t = useCopy();
  const swedish = useLocale() === "sv";
  const [title, focus, accent] = AI_LAB.titleParts;

  return (
    <section className="lab-showcase" aria-labelledby="lab-showcase-title">
      <LabDraftingBackdrop />
      <div className="lab-showcase__frame">
        <div className="lab-showcase__hero">
          <div className="lab-showcase__copy">
            <SectionLabel index={AI_LAB.itemId} tone="inverse" className="lab-showcase__eyebrow">
              {t(AI_LAB.category)}
            </SectionLabel>
            <h1 id="lab-showcase-title" className="lab-showcase__heading">
              <span className="lab-showcase__heading-start">
                {swedish ? "Egendrivet AI-" : title}
              </span>
              {swedish ? "utvecklings" : " " + focus + " "}
              <span className="lab-showcase__accent">
                {swedish ? "labb" : accent}.
                <svg viewBox="0 0 146 23" aria-hidden="true" focusable="false">
                  <path d="M2 17C39 8 97 3 143 2l2 4-7 3C93 8 44 14 6 22Z" fill="currentColor" />
                </svg>
              </span>
            </h1>
            <p className="lab-showcase__description">{t(AI_LAB.description)}</p>
            <ul className="lab-showcase__stack" aria-label={t("Technologies")} role="list">
              {AI_LAB.stack.map((tool) => (
                <li key={tool}>
                  <Tag inverse>{t(tool)}</Tag>
                </li>
              ))}
            </ul>
            <dl className="lab-showcase__overview">
              {AI_LAB.overview.map(({ label, lines }) => (
                <div key={label}>
                  <dt>{t(label)}</dt>
                  <dd>
                    {lines.map((line) => (
                      <span key={line}>{t(line)}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="label-mono lab-showcase__notes">{t(AI_LAB.operatingNotes)}</p>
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
