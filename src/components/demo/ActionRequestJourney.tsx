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
        <span>{isProductRead ? state.view : definition.availableActions[0]} / System journey</span>
        <span>{state.status === "complete" ? "COMPLETE" : `${current + 1} / ${steps.length}`}</span>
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
          <span>CURRENT TRANSFORMATION</span>
          <span>{state.status}</span>
        </div>
        <div className="rj-station-tabs">
          <span>{step?.label ?? "Product state"}</span>
        </div>
        <DataPacket
          title={step?.label ?? "Ready"}
          label="SYSTEM JOURNEY"
          caption={step ? station(step.node) : "PRODUCT"}
        >
          <p>{step?.event ?? definition.activityContent.system}</p>
          {step && (
            <dl className="rj-fields">
              <div>
                <dt>Responsibility</dt>
                <dd>{station(step.node)}</dd>
              </div>
              <div>
                <dt>Operation</dt>
                <dd>{step.token}</dd>
              </div>
            </dl>
          )}
          {state.operation === "availability" && (
            <dl className="rj-fields">
              <div>
                <dt>Previous snapshot</dt>
                <dd>{state.previousSlots.length || state.slots.length} times</dd>
              </div>
              <div>
                <dt>Current snapshot</dt>
                <dd>
                  {state.status === "complete" ? `${state.slots.length} times` : "Processing"}
                </dd>
              </div>
              <div>
                <dt>Added</dt>
                <dd>{state.status === "complete" ? state.added.length : "Comparing"}</dd>
              </div>
            </dl>
          )}
        </DataPacket>
        <div className="rj-controls">
          <button disabled={index === 0} onClick={() => inspect(index - 1)}>
            ← Previous detail
          </button>
          <button disabled={index >= steps.length - 1} onClick={() => inspect(index + 1)}>
            Next detail →
          </button>
          <button
            onClick={() => {
              setInspection(null);
              onReplay();
            }}
          >
            Replay journey
          </button>
        </div>
      </div>
      <div className="rj-explanation" aria-live="polite">
        <div>
          <small>CURRENT STATION</small>
          <p>{step ? station(step.node) : "Product"}</p>
        </div>
        <div>
          <small>TRANSFORMATION</small>
          <p>{step?.label ?? definition.activityContent.system}</p>
        </div>
        <div>
          <small>WHY</small>
          <p>
            {isProductRead
              ? "Read the signed-in user's saved product state without starting a provider check."
              : definition.activityContent.why}
          </p>
        </div>
      </div>
    </div>
  );
}
