import { useCopy } from "@/i18n/use-copy";
import { ArrowRight, Database, Globe, Layers3, LayoutGrid, LockKeyhole } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { INFRA_LAB, type InfrastructureLayer } from "@/content/portfolio";
import "./infrastructure-service-map.css";

const layerIcons: Record<InfrastructureLayer, LucideIcon> = {
  Edge: Globe,
  Proxy: Layers3,
  Auth: LockKeyhole,
  Apps: LayoutGrid,
  Data: Database,
};

export function InfrastructureServiceMap({
  selectedLayer,
  onSelect,
}: {
  selectedLayer: InfrastructureLayer;
  onSelect: (layer: InfrastructureLayer) => void;
}) {
  const t = useCopy();
  return (
    <section className="infra-service-map" aria-labelledby="infrastructure-service-map-title">
      <h4 className="infra-service-map__heading" id="infrastructure-service-map-title">
        {t("Service map / Request path")}
      </h4>
      <ol className="infra-service-map__steps" role="list">
        {INFRA_LAB.layers.map((layer, index) => {
          const Icon = layerIcons[layer.k];
          const step = String(index + 1).padStart(2, "0");
          const selected = layer.k === selectedLayer;

          return (
            <li className="infra-service-map__step" key={layer.k}>
              <button
                type="button"
                aria-pressed={selected}
                data-service-step={layer.k}
                className={
                  selected
                    ? "infra-service-map__card infra-service-map__card--highlight"
                    : "infra-service-map__card"
                }
                onClick={() => onSelect(layer.k)}
              >
                <span className="infra-service-map__label">
                  <span className="infra-service-map__icon" aria-hidden="true">
                    <Icon focusable="false" strokeWidth={1.8} />
                  </span>
                  <span>
                    {t(step)} / {t(layer.k)}
                  </span>
                </span>
                <span className="infra-service-map__stack">{t(layer.v)}</span>
              </button>
              {index < INFRA_LAB.layers.length - 1 && (
                <ArrowRight
                  className="infra-service-map__arrow"
                  aria-hidden="true"
                  focusable="false"
                />
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
