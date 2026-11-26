import { Link } from "@tanstack/react-router";
import { AiLabMap } from "@/components/previews/AiLabMap";
import { Tag } from "@/components/typography";
import { AI_LAB } from "@/content/portfolio";
import { AiLabLandscape } from "./AiLabLandscape";
import "./ai-lab-feature.css";

const FEATURE_TAGS = ["Ollama", "OmniRoute", "MCP", "Tailscale"];
const [self, hosted, ...topic] = AI_LAB.name.split(/[- ]/);

export function AiLabFeature() {
  return (
    <section id="lab" className="ai-lab-feature" aria-labelledby="ai-lab-feature-title">
      <AiLabLandscape />
      <div className="ai-lab-feature__layout">
        <div className="ai-lab-feature__copy">
          <p className="label-mono ai-lab-feature__eyebrow">{AI_LAB.itemId} / AI Infra</p>
          <h3 id="ai-lab-feature-title" aria-label={AI_LAB.name}>
            <span>{self}-</span>
            <span>{hosted}</span>
            <span>{topic.join(" ")}</span>
          </h3>
          <p className="ai-lab-feature__description">{AI_LAB.description}</p>
          <ul className="ai-lab-feature__tags" aria-label="Featured technologies">
            {FEATURE_TAGS.map((tool) => (
              <li key={tool}>
                <Tag inverse>{tool}</Tag>
              </li>
            ))}
          </ul>
          <Link to="/lab" className="label-mono ai-lab-feature__cta">
            Open in lab <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="ai-lab-feature__diagram">
          <AiLabMap variant="feature" />
        </div>
      </div>
    </section>
  );
}
