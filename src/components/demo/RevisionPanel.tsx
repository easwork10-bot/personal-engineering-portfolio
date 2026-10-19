import { useState } from "react";
import { revisionState } from "./editScenario";
import type { NodeId } from "./scenario";
type Inspect = { onInspect: (id: NodeId) => void };
export function EditWatcher({
  index,
  status,
  ready,
  onRun,
  onContinue,
  onInspect,
}: Inspect & {
  index: number;
  status: string;
  ready: boolean;
  onRun: () => void;
  onContinue: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [window, setWindow] = useState("08:00–15:00");
  const s = revisionState(index);
  return (
    <div className="sd-poll-product">
      <h2>Current watcher</h2>
      <p>Driving test B · Gävle</p>
      <button onClick={() => onInspect("postgres")}>Watcher revision {s.revision}</button>
      <p>{s.window}</p>
      <strong>{s.pending ? "Waiting for new baseline" : "Monitoring"}</strong>
      <p>rebaseline_pending: {String(s.pending)}</p>
      <h3>{s.established ? "Current baseline" : "Last successful snapshot"}</h3>
      <ul>
        {s.times.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      {s.revision === 5 && !s.established && (
        <small>Previous search snapshot preserved; not fresh results for the new window.</small>
      )}
      {status === "idle" && (
        <button className="sd-primary" disabled={!ready} onClick={onRun}>
          Start poll
        </button>
      )}
      {status === "waiting" && !s.discarded && !editing && (
        <button className="sd-primary" onClick={() => setEditing(true)}>
          Edit watcher
        </button>
      )}
      {status === "waiting" && editing && !s.discarded && (
        <form
          className="sd-edit-form"
          onSubmit={(e) => {
            e.preventDefault();
            setEditing(false);
            onContinue();
          }}
        >
          <label htmlFor="sd-edit-window">Time window</label>
          <select
            id="sd-edit-window"
            value={window}
            onChange={(e) => setWindow(e.target.value)}
            autoFocus
          >
            <option>08:00–15:00</option>
            <option>13:00–18:00</option>
          </select>
          <small>Change the search window to 13:00–18:00.</small>
          <button className="sd-primary" disabled={window !== "13:00–18:00"}>
            Save changes
          </button>
        </form>
      )}
      {status === "waiting" && s.discarded && (
        <button className="sd-primary" onClick={onContinue}>
          Run next poll
        </button>
      )}
      {s.established && (
        <p>
          Baseline established ✓<br />
          No notification generated.
        </p>
      )}
    </div>
  );
}
export function RevisionPanel({ index, onInspect }: Inspect & { index: number }) {
  const s = revisionState(index);
  return (
    <section className="sd-comparison sd-revision" aria-label="Revision protection">
      <header>
        <strong>Old requests must not overwrite newer watcher state.</strong>
        <small>SIMULATED CONCURRENCY</small>
      </header>
      <p>
        See how Snabbprov prevents stale provider responses from overwriting a watcher that changed
        while polling was still in progress.
      </p>
      <div className="sd-auth-badges">
        <button onClick={() => onInspect("provider")}>
          <small>ORIGINAL REQUEST</small>
          <strong>
            REV 4 ·{" "}
            {s.discarded
              ? "DISCARDED ✕"
              : s.inFlight
                ? "IN FLIGHT"
                : index < 4
                  ? "NOT STARTED"
                  : "RETURNED"}
          </strong>
        </button>
        <button onClick={() => onInspect("postgres")}>
          <small>CURRENT WATCHER</small>
          <strong>
            REV {s.revision} · {s.window}
          </strong>
        </button>
        <button onClick={() => onInspect("baseline")}>
          <small>REBASELINE PENDING</small>
          <strong>{String(s.pending).toUpperCase()}</strong>
        </button>
      </div>
      {s.inFlight && (
        <p className="sd-session-stop">
          POLL · revision 4 ─── provider request in flight
          <br />
          Your edit changes the watcher while this request is still running.
        </p>
      )}
      {s.stale && (
        <div className="sd-revision-result">
          <h3>IN-FLIGHT RESULT / ORIGINAL REQUEST</h3>
          <p>
            Started with revision: 4<br />
            Current revision: 5
          </p>
          <strong>4 ≠ 5 → STALE ✕ → {s.discarded ? "DISCARD" : "REJECTING"}</strong>
          <p>No snapshot replacement · no found_times mutation · no notification.</p>
          <button onClick={() => onInspect("guard")}>Inspect revision guard</button>
        </div>
      )}
      {s.revision === 5 && (
        <p>
          SEARCH-DEFINING EDIT → revision increments → next successful poll establishes a new
          baseline. Cosmetic edits need not behave the same.
        </p>
      )}
      {s.established && (
        <div className="sd-session-stop">
          <strong>NEW BASELINE · 13:30 · 14:30 · 16:00</strong>
          <p>
            BASELINE ESTABLISHED ✓ · NO NOTIFICATION
            <br />
            These results establish the changed search; they are not “+3 new times”.
          </p>
        </div>
      )}
    </section>
  );
}
