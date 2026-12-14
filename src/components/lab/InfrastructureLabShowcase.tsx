import { useCopy, useLocale } from "@/i18n/use-copy";
import { SectionLabel } from "@/components/typography";
import { INFRA_LAB } from "@/content/portfolio";
import { InfrastructureLabHouse } from "./InfrastructureLabHouse";
import { InfrastructureLabPipeline } from "./InfrastructureLabPipeline";
import { InfrastructureLabContours, InfrastructureLabMountains } from "./InfrastructureLabTerrain";
import "./infrastructure-lab-showcase.css";

const [personal, infrastructure, lab] = INFRA_LAB.name.split(" ");

export function InfrastructureLabShowcase() {
  const t = useCopy();
  const swedish = useLocale() === "sv";
  return (
    <section
      id="personal-infrastructure"
      className="infra-lab-showcase"
      aria-labelledby="infra-lab-showcase-title"
    >
      <InfrastructureLabContours />
      <div className="infra-lab-showcase__frame">
        <div className="infra-lab-showcase__hero">
          <div className="infra-lab-showcase__copy">
            <SectionLabel index={INFRA_LAB.itemId} className="infra-lab-showcase__eyebrow">
              {t(INFRA_LAB.category)}
            </SectionLabel>
            <h2 className="infra-lab-showcase__heading" id="infra-lab-showcase-title">
              <span className="infra-lab-showcase__heading-start">
                {swedish ? "Personligt" : personal}
              </span>{" "}
              {swedish ? "infrastruktur" : infrastructure + " "}
              <span className="infra-lab-showcase__accent">
                {swedish ? "labb" : lab}.
                <svg viewBox="0 0 164 19" aria-hidden="true" focusable="false">
                  <path d="M2 14C51 3 108 0 162 3l-2 4C106 6 50 10 4 18Z" fill="currentColor" />
                </svg>
              </span>
            </h2>
            <p className="infra-lab-showcase__description">{t(INFRA_LAB.description)}</p>
          </div>
          <div className="infra-lab-showcase__scene">
            <InfrastructureLabHouse />
          </div>
        </div>
        <div className="infra-lab-showcase__pipeline">
          <InfrastructureLabPipeline />
        </div>
        <div className="infra-lab-showcase__rail label-mono" aria-hidden="true">
          <span>{INFRA_LAB.itemId}</span>
          <span className="infra-lab-showcase__track" />
          <span>{t(INFRA_LAB.category)}</span>
        </div>
      </div>
      <InfrastructureLabMountains />
    </section>
  );
}
