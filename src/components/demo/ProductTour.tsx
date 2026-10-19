import { SettingsJourney } from "./SettingsRequestJourney";
import { BookingJourney } from "./BookingsRequestJourney";
import { AccountRequestJourney } from "./AccountRequestJourney";
import { useReducer, useMemo, useState, useSyncExternalStore, useEffect, useRef } from "react";
import { productTourNodes } from "./tourArchitecture";
import { ProductPrototype } from "./ProductPrototype";
import { tourReducer, initialTour, tourStages, tourEvents } from "./productTourState";
import { usePlaybackClock } from "./usePlayback";
import { SystemCanvas, SystemActivity, TechnicalTrace, EngineeringDrawer } from "./SystemViews";
import type { NodeId, ScenarioId } from "./scenario";
export function ProductTour({
  active,
  onLab,
  onExplore,
}: {
  active: boolean;
  onLab: (id?: ScenarioId) => void;
  onExplore: () => void;
}) {
  const [state, dispatch] = useReducer(tourReducer, initialTour);
  const [resetVersion, setResetVersion] = useState(0);
  const [started, setStarted] = useState(false);
  const [selected, setSelected] = useState<NodeId | null>(null);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (active && state.status === "complete") {
      const heading = root.current?.querySelector<HTMLElement>(
        state.complete ? ".pt-complete h2" : ".pt-view h2",
      );
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    }
  }, [active, state.status, state.view, state.complete]);
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  usePlaybackClock(active && state.status === "running", (delta) =>
    dispatch({ type: "tick", delta }),
  );
  const { history, index, steps } = state;
  const events = useMemo(() => tourEvents({ history, index, steps }), [history, index, steps]),
    step = state.steps[state.index];
  const visibleIds = new Set<NodeId>([
    "react",
    "express",
    "postgres",
    ...events.map((e) => e.step.node),
    "next",
  ]);
  const visible = productTourNodes.filter((n) => visibleIds.has(n.id));
  const bookingJourneyActive = state.operation === "bookings" || state.operation === "bookingSync";
  const accountJourneyActive =
    state.stage === "account" ||
    state.operation === "account" ||
    state.operation === "emailVerification" ||
    state.operation === "identity" ||
    state.operation === "providerConnection" ||
    state.operation === "watcherCreation" ||
    state.operation === "monitoring";
  const progress = state.complete
    ? "COMPLETE"
    : state.view === "settings"
      ? "SETTINGS"
      : state.view === "bookings"
        ? "BOOKINGS"
        : state.stage.replace(/([a-z])([A-Z])/g, "$1 $2").toUpperCase();
  const mapHeight = Math.max(...productTourNodes.map((n) => n.y)) + 65;
  const definition = tourStages[state.operation ?? state.stage];
  const activity = state.operation
    ? definition.activityContent
    : tourStages[state.stage].activityContent;
  return (
    <div ref={root} className="pt-tour" hidden={!active}>
      {!started ? (
        <section className="pt-entry">
          <p className="pt-eyebrow">USE THE PRODUCT. SEE THE SYSTEM.</p>
          <h2>From account to a new driving-test time.</h2>
          <p>
            Start with a fictional profile. Your actions reveal the architecture, one responsibility
            at a time.
          </p>
          <button className="sd-primary" disabled={!ready} onClick={() => setStarted(true)}>
            Start product tour →
          </button>
          <button disabled={!ready} onClick={onExplore}>
            Explore System
          </button>
        </section>
      ) : (
        <>
          <div className="pt-toolbar">
            <span role="status">
              PRODUCT TOUR / {progress}
              <br />
              {state.complete
                ? "PRODUCT TOUR COMPLETE"
                : state.status === "running"
                  ? "SYSTEM PROCESSING"
                  : state.status === "paused"
                    ? "PAUSED"
                    : "YOUR TURN"}{" "}
              · {state.verifiedEmail ? "Email verified" : "Account setup"}
              {state.identitySaved ? " · Identity masked" : ""}
            </span>
            <div>
              <button
                disabled={!["running", "paused"].includes(state.status)}
                onClick={() => dispatch({ type: "toggle" })}
              >
                {state.status === "paused" ? "Resume" : "Pause"}
              </button>
              <button
                disabled={!state.operation || state.signedOut}
                onClick={() => dispatch({ type: "replay" })}
              >
                Replay journey
              </button>
              <label>
                Speed{" "}
                <select
                  aria-label="Tour speed"
                  value={state.speed}
                  onChange={(e) => dispatch({ type: "speed", value: Number(e.target.value) })}
                >
                  <option value="0.75">0.75×</option>
                  <option value="1">1×</option>
                  <option value="1.5">1.5×</option>
                </select>
              </label>
              <button
                onClick={() => {
                  dispatch({ type: "reset" });
                  setSelected(null);
                  setResetVersion((v) => v + 1);
                }}
              >
                Reset tour
              </button>
            </div>
          </div>
          <div className="pt-layout">
            <ProductPrototype
              key={resetVersion}
              state={state}
              dispatch={dispatch}
              onLab={onLab}
              onExplore={onExplore}
            />
            <section className="pt-system" aria-label="Live system canvas">
              {state.operation === "settings" ? (
                <SettingsJourney
                  state={state}
                  onPause={() => {
                    if (state.status === "running") dispatch({ type: "toggle" });
                  }}
                />
              ) : bookingJourneyActive ? (
                <BookingJourney
                  state={state}
                  onPause={() => {
                    if (state.status === "running") dispatch({ type: "toggle" });
                  }}
                  onReplay={() => dispatch({ type: "replayBookings" })}
                />
              ) : accountJourneyActive ? (
                <AccountRequestJourney
                  state={state}
                  onPause={() => {
                    if (state.status === "running") dispatch({ type: "toggle" });
                  }}
                  onReplay={() =>
                    dispatch({
                      type:
                        state.operation === "monitoring"
                          ? "replayMonitoring"
                          : state.operation === "watcherCreation"
                            ? "replayWatcher"
                            : state.operation === "providerConnection"
                              ? "replayBankid"
                              : state.operation === "identity"
                                ? "replayIdentity"
                                : state.operation === "emailVerification"
                                  ? "replayEmail"
                                  : "replayAccount",
                    })
                  }
                />
              ) : (
                <>
                  <header>
                    <small>LIVE SYSTEM CANVAS</small>
                    <span>{visible.length} responsibilities revealed</span>
                  </header>
                  <SystemCanvas
                    nodes={visible}
                    canvasHeight={mapHeight}
                    steps={state.steps}
                    index={state.index}
                    elapsed={state.elapsed}
                    status={state.status}
                    events={events}
                    onInspect={setSelected}
                    selected={selected}
                  />
                  <div className="sd-current">
                    <strong>
                      {step?.label ?? "Your first action will activate the request path."}
                    </strong>
                    <span>LOCAL SIMULATION · no external requests</span>
                  </div>
                </>
              )}
              <details className="pt-system-map">
                <summary>
                  Inspect system geography · {visible.length} responsibilities revealed
                </summary>
                <SystemCanvas
                  nodes={visible}
                  canvasHeight={mapHeight}
                  steps={state.steps}
                  index={state.index}
                  events={events}
                  status={state.status}
                  onInspect={setSelected}
                  selected={selected}
                />
                <button onClick={onExplore}>View full system →</button>
              </details>
            </section>
          </div>
          {!accountJourneyActive && !bookingJourneyActive && state.operation !== "settings" && (
            <SystemActivity
              action={productTourNodes.find((n) => n.id === step?.node)?.label ?? "Product"}
              system={
                state.status === "running" || state.status === "paused"
                  ? (step?.label ?? activity.system)
                  : state.operation
                    ? activity.system
                    : "Ready when you are."
              }
              why={activity.why}
            />
          )}
          {active && (
            <TechnicalTrace
              overlay
              key={resetVersion}
              events={events}
              currentId={step?.id}
              onInspect={setSelected}
            />
          )}
          {selected && active && (
            <EngineeringDrawer
              node={productTourNodes.find((n) => n.id === selected)}
              event={
                events.filter((e) => e.step.node === selected).at(-1)?.step.label ??
                "Not activated yet"
              }
              onClose={() => setSelected(null)}
              usedDuring={Object.values(tourStages)
                .filter((s) => s.systemSteps.some((st) => st.node === selected))
                .map((s) => s.availableActions[0])
                .filter((x, i, a) => a.indexOf(x) === i)
                .slice(0, 5)
                .join(" · ")}
            />
          )}
        </>
      )}
    </div>
  );
}
