import { SystemCanvas, SystemActivity, TechnicalTrace, EngineeringDrawer } from "./SystemViews";
import { labPresentation } from "./labPresentation";
import { lessons, stableNodes } from "./demoPresentation";
import { productTourNodes, productTourLinks } from "./tourArchitecture";
import { ScopeProduct, ScopePanel } from "./ScopePanel";
import { scopeNodes } from "./scopeScenario";
import { EditWatcher, RevisionPanel } from "./RevisionPanel";
import { editNodes, revisionState } from "./editScenario";
import { SessionPanel, SessionWatcher } from "./SessionPanel";
import { ProtectionWatcher, ProtectionPanel } from "./ProtectionPanel";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "@tanstack/react-router";
import {
  scenarios,
  sessionNodes,
  pollDetails,
  protectionDetails,
  hasEvent,
  protectionMode,
  formatElapsed,
  initialWatcher,
  nodes,
  traceThrough,
  type NodeId,
  type WatcherInput,
} from "./scenario";
import { CurrentWatcher, SnapshotComparison } from "./SnapshotComparison";
import { usePlayback } from "./usePlayback";
import "./snabbprov-demo.css";
export function SnabbprovDemo({
  embedded = false,
  initialExplore = false,
  initialScenario = "create-watcher",
  onExplore,
  onScenarioChange,
}: {
  embedded?: boolean;
  initialExplore?: boolean;
  initialScenario?: keyof typeof scenarios;
  onExplore?: () => void;
  onScenarioChange?: (id: keyof typeof scenarios) => void;
}) {
  const { state, dispatch } = usePlayback(initialScenario);
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [entered, setEntered] = useState(embedded);
  const [exploring, setExploring] = useState(initialExplore);
  const [completed, setCompleted] = useState<string[]>([]);
  const workspace = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<WatcherInput>(initialWatcher);
  const [submitted, setSubmitted] = useState<WatcherInput>(initialWatcher);
  const [selected, setSelected] = useState<NodeId | null>(null);
  const [hovered, setHovered] = useState<NodeId | null>(null);
  const scenario = scenarios[state.scenario];
  const isSession = state.scenario === "session-expired";
  const isEdit = state.scenario === "edit-during-poll";
  const isScope = state.scenario === "user-scoped-availability";
  const canvasNodes = exploring
    ? productTourNodes
    : stableNodes(isScope ? scopeNodes : isEdit ? editNodes : isSession ? sessionNodes : nodes);
  const lesson = lessons[state.scenario];
  const lab = labPresentation[state.scenario];
  const [compare, setCompare] = useState(false);
  const scenarioIds = Object.keys(scenarios) as (keyof typeof scenarios)[];
  const scenarioNumber = scenarioIds.indexOf(state.scenario) + 1;
  const isProtection = state.scenario === "429-protection";
  const [preservationHighlight, setPreservationHighlight] = useState(false);
  const failed = isProtection && hasEvent(state.index, "PROVIDER_REQUEST_FAILED", protectionMode);
  const preserved = isProtection && hasEvent(state.index, "SNAPSHOT_PRESERVED", protectionMode);
  const isPoll = state.scenario === "new-slot-found";
  const step = scenario.steps[state.index];
  const events = traceThrough(state.index, scenario);
  const inspected =
    canvasNodes.find((n) => n.id === selected) ?? productTourNodes.find((n) => n.id === selected);
  const notes = exploring
    ? inspected?.details
    : isProtection
      ? (protectionDetails[inspected?.id ?? "react"] ?? inspected?.details)
      : isPoll
        ? (pollDetails[inspected?.id ?? "react"] ?? inspected?.details)
        : inspected?.details;
  const locked = state.status !== "idle";
  useEffect(() => {
    if (state.status === "complete")
      setCompleted((prev) => (prev.includes(state.scenario) ? prev : [...prev, state.scenario]));
  }, [state.status, state.scenario]);
  const selectScenario = (id: keyof typeof scenarios) => {
    onScenarioChange?.(id);
    setCompare(false);
    setEntered(true);
    setExploring(false);
    dispatch({ type: "select", scenario: id });
    setForm(initialWatcher);
    setSubmitted(initialWatcher);
    setSelected(null);
    setHovered(null);

    setPreservationHighlight(false);
  };
  const explore = () => {
    if (onExplore) {
      onExplore();
      return;
    }
    dispatch({ type: "reset" });
    setEntered(true);
    setExploring(true);
    setSelected(null);
    setHovered(null);
  };
  const start = () => {
    setSubmitted({ ...form });
    dispatch({ type: "start" });
    setPreservationHighlight(false);
  };
  const inspect = (id: NodeId) => {
    setSelected(id);
  };
  const links = exploring
    ? productTourLinks
    : scenario.steps
        .flatMap((s, i) => {
          const from = scenario.steps[i - 1]?.node;
          return from && from !== s.node ? [{ from, to: s.node }] : [];
        })
        .filter((e, i, a) => a.findIndex((v) => v.from === e.from && v.to === e.to) === i);
  return (
    <div className={`${embedded ? "sd-labs" : "sd-demo"} ${exploring ? "sd-exploring" : ""}`}>
      {!embedded && (
        <header className="sd-header">
          <Link to="/work">← Back to Work</Link>
          <p>SNABBPROV</p>
          <h1>Interactive system demo</h1>
          <div className="sd-intro">
            Explore how a watcher moves through authentication, coordination, external provider
            requests, persistence, resilience and notification delivery.
          </div>
          <span>6 scenarios · Simulated data · No live Trafikverket requests</span>
          <div className="sd-entry-actions">
            <button
              disabled={!ready}
              className="sd-primary"
              onClick={() => {
                selectScenario("create-watcher");
                requestAnimationFrame(() => workspace.current?.focus());
              }}
            >
              Start demo
            </button>
            <button disabled={!ready} onClick={explore}>
              Explore architecture
            </button>
          </div>
        </header>
      )}
      {!initialExplore && (
        <header className="sd-lab-intro">
          <small>SNABBPROV / ENGINEERING LABS</small>
          <h2>Test the same system under failure, concurrency and edge-case conditions.</h2>
          <p>
            The Product Tour shows the normal path. Labs expose the decisions that keep that path
            trustworthy.
          </p>
        </header>
      )}
      {!initialExplore && (
        <nav className="sd-scenarios" aria-label="Demo scenarios">
          {Object.entries(scenarios).map(([id, item], i) => (
            <button
              key={id}
              aria-current={!exploring && state.scenario === id ? "true" : undefined}
              aria-label={item.title}
              onClick={() => selectScenario(id as keyof typeof scenarios)}
            >
              <small>
                {String(i + 1).padStart(2, "0")}{" "}
                {completed.includes(id) ? "VIEWED" : i < 2 ? "REFERENCE" : "LAB"}
              </small>
              <strong>{labPresentation[id as keyof typeof scenarios].title}</strong>
              <span>{labPresentation[id as keyof typeof scenarios].concept}</span>
            </button>
          ))}
        </nav>
      )}
      {entered && (
        <div ref={workspace} tabIndex={-1} className="sd-workspace">
          {exploring ? (
            <div className="sd-explore-heading">
              <strong>EXPLORE MODE</strong>
              <span>No simulation running · select any node to inspect its role.</span>
              {!embedded && (
                <button onClick={() => selectScenario(state.scenario)}>Return to scenarios</button>
              )}
            </div>
          ) : (
            <>
              <section className="sd-lab-context" aria-label="Lab context">
                <small>
                  {scenarioNumber < 3 ? "REFERENCE LAB" : "ENGINEERING LAB"} / {lab.concept}
                </small>
                <h2>{lab.title}</h2>
                <p>{lab.question}</p>
                <div className="sd-lab-state">
                  <div>
                    <small>NORMAL STATE / BEFORE</small>
                    <p>{lab.before}</p>
                  </div>
                  <div>
                    <small>TRIGGER</small>
                    <p>{lab.trigger}</p>
                  </div>
                </div>
              </section>
              <div className="sd-toolbar">
                <span role="status">
                  {String(scenarioNumber).padStart(2, "0")} / 06 ·{" "}
                  {state.status === "waiting" ? "WAITING · YOUR TURN" : state.status.toUpperCase()}{" "}
                  · {Math.max(0, state.index + 1)} / {scenario.steps.length}
                </span>
                <div>
                  <button
                    disabled={state.status !== "running" && state.status !== "paused"}
                    onClick={() => dispatch({ type: "toggle" })}
                  >
                    {state.status === "paused" ? "Resume" : "Pause"}
                  </button>
                  <button
                    disabled={state.status === "idle"}
                    onClick={() => {
                      dispatch({ type: "start" });
                      setPreservationHighlight(false);
                    }}
                  >
                    Replay
                  </button>
                  <button
                    onClick={() => {
                      dispatch({ type: "reset" });
                      setPreservationHighlight(false);
                      setForm(initialWatcher);
                      setSubmitted(initialWatcher);
                      setSelected(null);
                      setHovered(null);
                    }}
                  >
                    Reset
                  </button>
                  <label>
                    Speed{" "}
                    <select
                      aria-label="Playback speed"
                      value={state.speed}
                      onChange={(e) => dispatch({ type: "speed", value: Number(e.target.value) })}
                    >
                      <option value="0.75">0.75×</option>
                      <option value="1">1×</option>
                      <option value="1.5">1.5×</option>
                    </select>
                  </label>
                </div>
              </div>
            </>
          )}
          <div className="sd-regions">
            {!exploring && (
              <section className="sd-product">
                <div className="sd-panel-heading">
                  01 / PRODUCT{" "}
                  <strong>
                    SP<span>/</span>
                  </strong>
                </div>
                {isScope ? (
                  <ScopeProduct
                    onExplore={explore}
                    index={state.index}
                    status={state.status}
                    ready={ready}
                    onRun={() => dispatch({ type: "start" })}
                    onInspect={inspect}
                  />
                ) : isEdit ? (
                  <EditWatcher
                    key={state.run}
                    index={state.index}
                    status={state.status}
                    ready={ready}
                    onRun={() => dispatch({ type: "start" })}
                    onContinue={() => dispatch({ type: "continue" })}
                    onInspect={inspect}
                  />
                ) : isSession ? (
                  <SessionWatcher
                    index={state.index}
                    status={state.status}
                    ready={ready}
                    onRun={() => dispatch({ type: "start" })}
                    onReconnect={() => dispatch({ type: "continue" })}
                  />
                ) : isProtection ? (
                  <ProtectionWatcher
                    index={state.index}
                    status={state.status}
                    ready={ready}
                    onRun={() => {
                      dispatch({ type: "start" });
                      setPreservationHighlight(false);
                    }}
                  />
                ) : isPoll ? (
                  <CurrentWatcher
                    index={state.index}
                    ready={ready}
                    status={state.status}
                    onRun={() => dispatch({ type: "start" })}
                  />
                ) : (
                  <>
                    <h2>Create a watcher</h2>
                    <p>Pick a demo search. Follow its first polling cycle.</p>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        start();
                      }}
                    >
                      <fieldset disabled={locked || !ready}>
                        {(
                          [
                            ["licence", "Licence", ["B", "BE"]],
                            ["exam", "Exam type", ["Driving test", "Theory test"]],
                            ["location", "Locations", ["Gävle", "Bollnäs"]],
                            ["month", "Date window", ["2026-11", "2026-12"]],
                          ] as const
                        ).map(([key, label, options]) => (
                          <label key={key}>
                            {label}
                            <select
                              value={form[key]}
                              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                            >
                              {options.map((value) => (
                                <option key={value}>{value}</option>
                              ))}
                            </select>
                          </label>
                        ))}
                        <label>
                          Time window
                          <input value="09:00–16:00" readOnly />
                        </label>
                        <label>
                          Notifications
                          <input value="Email · simulated outbox" readOnly />
                        </label>
                        <button className="sd-primary" type="submit">
                          Create watcher
                        </button>
                      </fieldset>
                    </form>
                    <div className="sd-result" aria-live="polite">
                      {state.status === "idle" ? (
                        <p>No watcher yet.</p>
                      ) : (
                        <>
                          <strong>
                            {state.index >= 6 ? "✓ Watcher saved" : "Submitting watcher…"}
                          </strong>
                          <p>
                            {submitted.licence} · {submitted.exam}
                            <br />
                            {submitted.location} · {submitted.month}
                          </p>
                          {state.index >= 17 && (
                            <p className="sd-found">
                              +1 matching time
                              <br />
                              <strong>{submitted.month}-14 · 13:30</strong>
                            </p>
                          )}
                          {state.index >= 19 && (
                            <p>
                              ✓ Demo email delivered
                              <br />
                              <small>No real email was sent.</small>
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  </>
                )}
              </section>
            )}
            <section className="sd-system">
              <div className="sd-panel-heading">02 / SYSTEM CANVAS</div>
              <p className="sd-context">
                {exploring
                  ? "Select a node. Hover or focus to reveal direct relationships."
                  : isScope
                    ? "Historical architecture experiment: same visible search does not establish a safe sharing scope."
                    : isEdit
                      ? "Revision guards discard stale results; search-defining edits establish a new baseline."
                      : isSession
                        ? "App authentication, provider authentication and identity are separate state machines."
                        : isProtection
                          ? "Controlled resilience: preserve last known-good state when the provider rate-limits a request."
                          : isPoll
                            ? "Compare the previous successful snapshot with the current result. Only genuinely new times notify."
                            : "Create-watcher route only. Nodes represent the simulated product architecture."}
              </p>
              {!exploring && (
                <div className="sd-normal-reference">
                  <button aria-pressed={compare} onClick={() => setCompare(!compare)}>
                    Compare with normal path
                  </button>
                  {compare && (
                    <p>
                      {lab.normal}
                      <br />
                      <small>Highlighted reference branch · simulation state unchanged</small>
                    </p>
                  )}
                </div>
              )}
              {!exploring && state.status !== "idle" && (
                <>
                  {isScope && <ScopePanel index={state.index} onInspect={inspect} />}
                  {isEdit && <RevisionPanel index={state.index} onInspect={inspect} />}
                  {isSession && (
                    <SessionPanel
                      index={state.index}
                      status={state.status}
                      onInspect={inspect}
                      onHover={setHovered}
                    />
                  )}
                  {isProtection && (
                    <ProtectionPanel
                      index={state.index}
                      paused={state.status === "paused"}
                      onHighlight={setPreservationHighlight}
                    />
                  )}
                  {isPoll && (
                    <SnapshotComparison index={state.index} paused={state.status === "paused"} />
                  )}
                </>
              )}
              {exploring || compare || state.status !== "idle" ? (
                <>
                  <SystemCanvas
                    nodes={
                      exploring
                        ? productTourNodes
                        : productTourNodes.filter(
                            (n) =>
                              canvasNodes.some((source) => source.id === n.id) ||
                              lab.normalNodes.includes(n.id),
                          )
                    }
                    canvasHeight={Math.max(...productTourNodes.map((n) => n.y)) + 65}
                    steps={scenario.steps}
                    index={state.index}
                    elapsed={state.elapsed}
                    status={state.status}
                    events={events}
                    onInspect={inspect}
                    selected={selected}
                    exploring={exploring}
                    links={
                      compare
                        ? [
                            ...links,
                            ...(isScope ? [] : lab.normalNodes)
                              .slice(1)
                              .map((to, i) => ({ from: lab.normalNodes[i]!, to })),
                          ].filter(
                            (edge, i, all) =>
                              all.findIndex((e) => e.from === edge.from && e.to === edge.to) === i,
                          )
                        : links
                    }
                    hoverNode={hovered}
                    highlighted={
                      compare
                        ? lab.normalNodes
                        : isProtection && preservationHighlight
                          ? ["postgres", "snapshot", "outbox"]
                          : []
                    }
                    nodeStatus={(id) =>
                      exploring
                        ? undefined
                        : isProtection && id === "provider" && failed
                          ? "429 · BLOCKED"
                          : isProtection && id === "filter" && failed
                            ? "BLOCKED · no result"
                            : isProtection && id === "snapshot" && preserved
                              ? "PRESERVED ✓"
                              : isProtection && ["outbox", "resend"].includes(id)
                                ? "○ Inactive · no notification"
                                : undefined
                    }
                  />
                </>
              ) : (
                <p className="sd-canvas-ready">
                  Use the product panel to begin. The architecture unfolds as your request
                  progresses.
                </p>
              )}
              <div className="sd-current" aria-live="polite">
                <strong>
                  {exploring
                    ? "Explore architecture · no simulation running"
                    : (step?.label ?? "Ready for your action")}
                </strong>
                <span>
                  {step
                    ? `${formatElapsed(events.at(-1)?.elapsed ?? 0)} · ${step.event}`
                    : "Deterministic local fixtures · no backend connection"}
                </span>
              </div>
            </section>
          </div>
          {!exploring && (
            <>
              <SystemActivity
                action={
                  step
                    ? (productTourNodes.find((n) => n.id === step.node)?.label ?? scenario.title)
                    : "Ready for trigger"
                }
                system={step?.label ?? lesson.what}
                why={lesson.why}
              />
              <section className="sd-lab-outcome" aria-label="Lab result" aria-live="polite">
                <small>{state.status === "complete" ? "RESULT / AFTER" : "RESULT / PENDING"}</small>
                <p>
                  {state.status === "complete"
                    ? lab.result
                    : "Run the experiment and follow the system reaction above."}
                </p>
                {lab.invariant && (
                  <>
                    <small>INVARIANT</small>
                    <p>{lab.invariant}</p>
                  </>
                )}
              </section>
              <TechnicalTrace
                overlay
                key={state.scenario}
                events={events}
                currentId={step?.id}
                onInspect={inspect}
              />
            </>
          )}
          {!exploring && state.status === "complete" && (
            <section className="sd-completion" aria-label="Scenario summary">
              <small>{isScope ? "SYSTEM TOUR COMPLETE" : "SCENARIO COMPLETE"}</small>
              <h2>{scenario.title}</h2>
              <p>{lesson.why}</p>
              <div>
                <button onClick={() => dispatch({ type: "start" })}>Replay this scenario</button>
                {scenarioNumber < 6 ? (
                  <button onClick={() => selectScenario(scenarioIds[scenarioNumber]!)}>
                    Next scenario →
                  </button>
                ) : (
                  <button onClick={explore}>Explore architecture</button>
                )}
                <Link to="/work">Back to Work</Link>
              </div>
            </section>
          )}
        </div>
      )}
      {selected && (
        <EngineeringDrawer
          node={
            inspected
              ? {
                  ...inspected,
                  details:
                    isEdit && selected === "postgres"
                      ? [
                          `Current revision: ${revisionState(state.index).revision} · rebaseline_pending: ${String(revisionState(state.index).pending)}`,
                          ...(notes ?? []),
                        ]
                      : (notes ?? []),
                }
              : undefined
          }
          event={
            exploring
              ? "Explore mode · no simulation running"
              : (events.filter((e) => e.step.node === selected).at(-1)?.step.label ??
                "Not visited in this run")
          }
          onClose={() => setSelected(null)}
          usedDuring={exploring ? "Product Tour and six Engineering Labs" : scenario.title}
        />
      )}
    </div>
  );
}
