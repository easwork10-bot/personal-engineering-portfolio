import { useCopy } from "@/i18n/use-copy";
import { SNABBPROV } from "@/content/portfolio";
import { SettingsJourney } from "./SettingsRequestJourney";
import { BookingJourney } from "./BookingsRequestJourney";
import { AccountRequestJourney } from "./AccountRequestJourney";
import { ActionRequestJourney } from "./ActionRequestJourney";
import { useEffect, useReducer, useRef, useState } from "react";
import { Pause, Play, RotateCcw, RotateCw } from "lucide-react";
import { ProductPrototype } from "./ProductPrototype";
import { tourReducer, initialTour } from "./productTourState";
import { usePlaybackClock } from "./usePlayback";
import { ProjectDemoLanding } from "./ProjectDemoLanding";

export function ProductTour({ onStartedChange }: { onStartedChange?: (started: boolean) => void }) {
  const t = useCopy();
  const [state, dispatch] = useReducer(tourReducer, initialTour);
  const [resetVersion, setResetVersion] = useState(0);
  const [started, setStarted] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state.status === "complete") {
      const heading = root.current?.querySelector<HTMLElement>(
        state.complete ? ".pt-complete h2" : ".pt-view h2",
      );
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    }
  }, [state.status, state.view, state.complete]);
  usePlaybackClock(state.status === "running", (delta) => dispatch({ type: "tick", delta }));

  const progress = state.complete
    ? "COMPLETE"
    : state.view.replace(/([a-z])([A-Z])/g, "$1 $2").toUpperCase();
  const bookingJourneyActive = state.operation === "bookings" || state.operation === "bookingSync";
  const accountJourneyActive =
    state.stage === "account" ||
    state.operation === "account" ||
    state.operation === "emailVerification" ||
    state.operation === "identity" ||
    state.operation === "providerConnection" ||
    state.operation === "watcherCreation" ||
    state.operation === "monitoring";

  return (
    <div ref={root} className="pt-tour">
      {!started ? (
        <ProjectDemoLanding
          eyebrow={t(`${SNABBPROV.itemId} / ${SNABBPROV.name}`)}
          title={t(SNABBPROV.name)}
          type="INTERACTIVE SYSTEM DEMO"
          description={t(
            "Use a simplified Snabbprov product and follow each action through the system behind it.",
          )}
          note={t("ILLUSTRATIVE PRODUCT SIMULATION")}
          actionLabel={t("START PRODUCT TOUR →")}
          onStart={() => {
            setStarted(true);
            onStartedChange?.(true);
          }}
        />
      ) : (
        <div className="pt-workspace">
          <header className="pt-toolbar">
            <div className="pt-toolbar-context">
              <small>
                {t("PRODUCT TOUR /")} {t(progress)}
              </small>
              <span role="status">
                {t(
                  state.complete
                    ? "PRODUCT TOUR COMPLETE"
                    : state.status === "running"
                      ? "SYSTEM PROCESSING"
                      : state.status === "paused"
                        ? "PAUSED"
                        : "YOUR TURN",
                )}
              </span>
            </div>
            <div className="pt-toolbar-controls">
              <button
                disabled={!["running", "paused"].includes(state.status)}
                onClick={() => dispatch({ type: "toggle" })}
              >
                {state.status === "paused" ? (
                  <Play aria-hidden="true" />
                ) : (
                  <Pause aria-hidden="true" />
                )}
                {t(state.status === "paused" ? "Resume" : "Pause")}
              </button>
              <button
                disabled={!state.operation || state.signedOut}
                onClick={() => dispatch({ type: "replay" })}
              >
                <RotateCcw aria-hidden="true" />
                {t("Replay journey")}
              </button>
              <label>
                {t("Speed")}{" "}
                <select
                  aria-label={t("Tour speed")}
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
                  setResetVersion((v) => v + 1);
                }}
              >
                <RotateCw aria-hidden="true" />
                {t("Reset tour")}
              </button>
            </div>
          </header>
          <div className="pt-layout">
            <ProductPrototype key={resetVersion} state={state} dispatch={dispatch} />
            <section className="pt-system" aria-label={t("Request and system journey")}>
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
                <ActionRequestJourney
                  state={state}
                  onPause={() => {
                    if (state.status === "running") dispatch({ type: "toggle" });
                  }}
                  onReplay={() => dispatch({ type: "replay" })}
                />
              )}
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
