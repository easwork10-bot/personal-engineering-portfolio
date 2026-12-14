import { useCopy } from "@/i18n/use-copy";
import { useState, type CSSProperties } from "react";
import { DataPacket, JourneyRail } from "./AccountRequestJourney";
import { productTourNodes } from "./tourArchitecture";
import { tourStages, type ProductTourState } from "./productTourState";

/** Presents the existing read, availability and delivery steps without a second canvas. */
export function ActionRequestJourney({
  state,
  onPause,
  onReplay,
}: {
  state: ProductTourState;
  onPause: () => void;
  onReplay: () => void;
}) {
  const t = useCopy();
  const [inspection, setInspection] = useState<{ run: number; index: number } | null>(null);
  const steps = state.steps;
  const current = Math.max(0, Math.min(state.index, steps.length - 1));
  const index =
    inspection?.run === state.run && state.status !== "running" ? inspection.index : current;
  const step = steps[index];
  const definition = tourStages[state.operation ?? state.stage];
  const isProductRead = state.operation === "notifications";
  const inspect = (next: number) => {
    onPause();
    setInspection({ run: state.run, index: next });
  };
  const station = (node: string) =>
    productTourNodes.find((item) => item.id === node)?.label ?? node;
  return (
    <div
      className="rj rj-action"
      style={
        { "--rj-progress": `${(current / Math.max(1, steps.length - 1)) * 100}%` } as CSSProperties
      }
    >
      <div className="rj-heading">
        <span>
          {t(isProductRead ? state.view : definition.availableActions[0])} {t("/ System journey")}
        </span>
        <span>
          {t(state.status === "complete" ? "COMPLETE" : `${current + 1} / ${steps.length}`)}
        </span>
      </div>
      <JourneyRail
        labels={steps.map((item) => station(item.node))}
        current={current}
        inspected={index}
        onInspect={inspect}
      />
      <div className="rj-travel" aria-hidden="true">
        <span />
      </div>
      <div className="rj-focus">
        <div className="rj-focus-label">
          <span>{t("CURRENT TRANSFORMATION")}</span>
          <span>{t(state.status)}</span>
        </div>
        <div className="rj-station-tabs">
          <span>{t(step?.label ?? "Product state")}</span>
        </div>
        <DataPacket
          title={t(step?.label ?? "Ready")}
          label={t("SYSTEM JOURNEY")}
          caption={t(step ? station(step.node) : "PRODUCT")}
        >
          <p>{t(step?.event ?? definition.activityContent.system)}</p>
          {step && (
            <dl className="rj-fields">
              <div>
                <dt>{t("Responsibility")}</dt>
                <dd>{t(station(step.node))}</dd>
              </div>
              <div>
                <dt>{t("Operation")}</dt>
                <dd>{t(step.token)}</dd>
              </div>
            </dl>
          )}
          {state.operation === "availability" && (
            <dl className="rj-fields">
              <div>
                <dt>{t("Previous snapshot")}</dt>
                <dd>
                  {state.previousSlots.length || state.slots.length} {t("times")}
                </dd>
              </div>
              <div>
                <dt>{t("Current snapshot")}</dt>
                <dd>
                  {t(
                    state.status === "complete"
                      ? t("{count} times", { count: state.slots.length })
                      : t("Processing"),
                  )}
                </dd>
              </div>
              <div>
                <dt>{t("Added")}</dt>
                <dd>{t(state.status === "complete" ? state.added.length : "Comparing")}</dd>
              </div>
            </dl>
          )}
        </DataPacket>
        <div className="rj-controls">
          <button disabled={index === 0} onClick={() => inspect(index - 1)}>
            {t("← Previous detail")}
          </button>
          <button disabled={index >= steps.length - 1} onClick={() => inspect(index + 1)}>
            {t("Next detail →")}
          </button>
          <button
            onClick={() => {
              setInspection(null);
              onReplay();
            }}
          >
            {t("Replay journey")}
          </button>
        </div>
      </div>
      <div className="rj-explanation" aria-live="polite">
        <div>
          <small>{t("CURRENT STATION")}</small>
          <p>{t(step ? station(step.node) : "Product")}</p>
        </div>
        <div>
          <small>{t("TRANSFORMATION")}</small>
          <p>{t(step?.label ?? definition.activityContent.system)}</p>
        </div>
        <div>
          <small>{t("WHY")}</small>
          <p>
            {t(
              isProductRead
                ? "Read the signed-in user's saved product state without starting a provider check."
                : definition.activityContent.why,
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
