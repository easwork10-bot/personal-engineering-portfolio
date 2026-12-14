import { useCopy, useLocale } from "@/i18n/use-copy";
import { LocalizedLink } from "@/i18n/LocalizedLink";
import { useState } from "react";
import { Tag } from "@/components/typography";
import { INFRA_LAB, type InfrastructureLayer } from "@/content/portfolio";
import { InfrastructureEdgeGeometry } from "./InfrastructureEdgeGeometry";
import { InfrastructureIllustration } from "./InfrastructureIllustration";
import { InfrastructureServiceMap } from "./InfrastructureServiceMap";
import "./infrastructure-feature.css";

const FEATURE_TAGS = ["Docker Compose", "Cloudflare Tunnel", "Authentik"];
const [personal, ...labName] = INFRA_LAB.name.split(" ");

const initialLayer =
  INFRA_LAB.layers.find((layer) => "highlight" in layer && layer.highlight)?.k ??
  INFRA_LAB.layers[0].k;

export function InfrastructureFeature() {
  const t = useCopy();
  const swedish = useLocale() === "sv";
  const [layer, setLayer] = useState<InfrastructureLayer>(initialLayer);

  return (
    <section className="infra-feature" aria-labelledby="infra-feature-title">
      <InfrastructureEdgeGeometry />
      <div className="infra-feature__frame">
        <div className="infra-feature__hero">
          <div className="infra-feature__copy">
            <p className="label-mono infra-feature__eyebrow">
              {INFRA_LAB.itemId} / {t(INFRA_LAB.category)}
            </p>
            <h3 id="infra-feature-title" aria-label={t(INFRA_LAB.name)}>
              <span>{t(swedish ? "Personligt" : personal)}</span>
              <span>{t(swedish ? "infrastrukturlabb" : labName.join(" "))}</span>
            </h3>
            <p className="infra-feature__description">{t(INFRA_LAB.description)}</p>
            <ul className="infra-feature__tags" aria-label={t("Featured technologies")}>
              {FEATURE_TAGS.map((tool) => (
                <li key={tool}>
                  <Tag>{t(tool)}</Tag>
                </li>
              ))}
            </ul>
            <LocalizedLink to="/lab" className="label-mono infra-feature__cta">
              {t("See the service map")}
              <svg viewBox="0 0 28 18" aria-hidden="true" focusable="false">
                <path d="M1 9h23m-7-7 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </LocalizedLink>
          </div>
          <div className="infra-feature__art">
            <InfrastructureIllustration
              selectedLayer={layer}
              showSelectionDetail={layer !== initialLayer}
              onSelect={setLayer}
            />
          </div>
        </div>
        <InfrastructureServiceMap selectedLayer={layer} onSelect={setLayer} />
      </div>
    </section>
  );
}
