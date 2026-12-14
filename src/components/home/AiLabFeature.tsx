import { useCopy, useLocale } from "@/i18n/use-copy";
import { LocalizedLink } from "@/i18n/LocalizedLink";
import { AiLabMap } from "@/components/previews/AiLabMap";
import { Tag } from "@/components/typography";
import { AI_LAB } from "@/content/portfolio";
import { AiLabLandscape } from "./AiLabLandscape";
import "./ai-lab-feature.css";

const FEATURE_TAGS = ["Ollama", "OmniRoute", "MCP", "Tailscale"];
const [self, hosted, ...topic] = AI_LAB.name.split(/[- ]/);

export function AiLabFeature() {
  const t = useCopy();
  const swedish = useLocale() === "sv";
  return (
    <section id="lab" className="ai-lab-feature" aria-labelledby="ai-lab-feature-title">
      <AiLabLandscape />
      <div className="ai-lab-feature__layout">
        <div className="ai-lab-feature__copy">
          <p className="label-mono ai-lab-feature__eyebrow">
            {AI_LAB.itemId} {t("/ AI Infra")}
          </p>
          <h3 id="ai-lab-feature-title" aria-label={t(AI_LAB.name)}>
            <span>{t(swedish ? "Egen-" : self + "-")}</span>
            <span>{t(swedish ? "drivet" : hosted)}</span>
            <span>{t(swedish ? "AI-utvecklingslabb" : topic.join(" "))}</span>
          </h3>
          <p className="ai-lab-feature__description">{t(AI_LAB.description)}</p>
          <ul className="ai-lab-feature__tags" aria-label={t("Featured technologies")}>
            {FEATURE_TAGS.map((tool) => (
              <li key={tool}>
                <Tag inverse>{t(tool)}</Tag>
              </li>
            ))}
          </ul>
          <LocalizedLink to="/lab" className="label-mono ai-lab-feature__cta">
            {t(t("Open in lab") + " ")}
            <span aria-hidden="true">→</span>
          </LocalizedLink>
        </div>
        <div className="ai-lab-feature__diagram">
          <AiLabMap variant="feature" />
        </div>
      </div>
    </section>
  );
}
