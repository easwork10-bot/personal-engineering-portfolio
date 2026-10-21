import { useState } from "react";
import "./flyttradar-signal-demo.css";

const stages = [
  ["SOURCE", "Public source record"],
  ["NORMALIZE", "Shared listing"],
  ["REVISION", "Lifecycle change"],
  ["EVENT", "Traceable event"],
  ["SIGNAL", "Derived signal"],
  ["SCORE", "Prioritisation"],
  ["RADAR", "Operational result"],
] as const;

const stageData = [
  {
    label: "Uppsala source example",
    title: "Raw observation",
    body: 'addressText: "Kvarngatan 12"\nsourceStatus: "published"\nrentString: "9 450 kr"',
    why: "A source-specific record is captured with its trace ID.",
  },
  {
    label: "Adapter / normalizer",
    title: "Normalized listing",
    body: "address: Kvarngatan 12\npublishedAt: 2026-10-18\nrent: 9450\nstatus: published",
    why: "The adapter makes different source fields comparable.",
  },
  {
    label: "Revision 02",
    title: "Revision detected",
    body: "PREVIOUS  rent: 9 450 kr\nCURRENT   rent: 9 250 kr\nchanged: rent",
    why: "FlyttSignal reasons about meaningful change over time.",
  },
  {
    label: "Lifecycle event",
    title: "ListingChanged",
    body: "eventType: LISTING_CHANGED\nobservedAt: 2026-10-19\nrevision: REV-002",
    why: "The event preserves a link back to the observed revision.",
  },
  {
    label: "Derived signal",
    title: "Candidate signal",
    body: "OBSERVED\n• source record changed\n• revision timestamp\n\nDERIVED SIGNAL\n• candidate signal created",
    why: "Observed facts stay separate from analytical output.",
  },
  {
    label: "Demo FlyttScore",
    title: "Prioritised result",
    body: "EVIDENCE       3 / 3\nTIMING         2 / 3\nDATA QUALITY   3 / 3\n\nDEMO FLYTTSCORE 78",
    why: "Higher score means stronger prioritisation, not probability.",
  },
  {
    label: "Radar result",
    title: "Signal visible on radar",
    body: "location: Kvarngatan 12\ncategory: price revision\nevidence: 3\ntrace: DEMO-001",
    why: "The selected item is visible because its evidence is traceable and actionable.",
  },
] as const;

function RadarMap({ active }: { active: boolean }) {
  return (
    <div
      className="frd-map"
      aria-label="Illustrative geographic radar with one selected signal"
      role="img"
    >
      <svg viewBox="0 0 640 420" aria-hidden="true">
        <path className="frd-road" d="M40 335 C170 260 160 150 300 115 S500 100 610 35" />
        <path className="frd-road" d="M10 95 C150 130 235 270 380 250 S530 220 635 350" />
        <path className="frd-road faint" d="M120 20 C220 100 260 155 260 400" />
        <path className="frd-road faint" d="M470 0 C430 120 450 230 560 420" />
        <g className="frd-place">
          <text x="72" y="74">
            NORTH DISTRICT
          </text>
          <text x="430" y="365">
            SOUTH DISTRICT
          </text>
          <text x="275" y="215">
            Kvarngatan
          </text>
        </g>
        <circle className="frd-context" cx="165" cy="260" r="5" />
        <circle className="frd-context" cx="490" cy="178" r="5" />
        <circle className={active ? "frd-signal active" : "frd-signal"} cx="350" cy="190" r="8" />
        <circle className={active ? "frd-ring active" : "frd-ring"} cx="350" cy="190" r="25" />
      </svg>
      <span className="frd-map-caption">GEOGRAPHIC LAYER · SELECTED SIGNAL</span>
    </div>
  );
}

export function FlyttRadarSignalDemo() {
  const [started, setStarted] = useState(false);
  const [stage, setStage] = useState(0);
  const current = stageData[stage]!;
  return (
    <div className="frd-shell">
      {!started ? (
        <section className="frd-intro">
          <span className="frd-eyebrow">WORK / FLYTTRADAR</span>
          <h1>FlyttRadar</h1>
          <p>Signal investigation demo</p>
          <div className="frd-intro-copy">
            Follow one public-data observation from source ingestion to prioritised radar signal.
          </div>
          <small>ILLUSTRATIVE DEMO DATA · TRACE ID DEMO-001</small>
          <button className="frd-primary" onClick={() => setStarted(true)}>
            Start signal trace →
          </button>
        </section>
      ) : (
        <section className="frd-workspace" aria-label="FlyttRadar signal investigation workspace">
          <header className="frd-toolbar">
            <span>SIGNAL TRACE / {current.title.toUpperCase()}</span>
            <div>
              <button onClick={() => setStage(0)}>Replay</button>
              <button onClick={() => setStarted(false)}>Reset</button>
            </div>
          </header>
          <div className="frd-main">
            <div>
              <div className="frd-panel-label">RADAR / MAP</div>
              <RadarMap active={stage === 6} />
              <div className="frd-trace">
                TRACE ID <strong>DEMO-001</strong>
                <span> ONE RECORD · {current.label.toUpperCase()}</span>
              </div>
            </div>
            <article className="frd-inspector">
              <div className="frd-panel-label">SIGNAL INSPECTOR</div>
              <span className="frd-stage">CURRENT STAGE · {stages[stage]![0]}</span>
              <h2>{current.title}</h2>
              <div className="frd-data">{current.body}</div>
              <div className="frd-why">
                <small>WHY IT MATTERS</small>
                <p>{current.why}</p>
              </div>
            </article>
          </div>
          <nav className="frd-pipeline" aria-label="Signal trace stages">
            {stages.map(([label], index) => (
              <button
                key={label}
                className={index === stage ? "active" : index < stage ? "complete" : ""}
                aria-current={index === stage ? "step" : undefined}
                onClick={() => setStage(index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {label}
              </button>
            ))}
          </nav>
          <div className="frd-actions">
            <button disabled={stage === 0} onClick={() => setStage(stage - 1)}>
              ← Previous
            </button>
            <button disabled={stage === stages.length - 1} onClick={() => setStage(stage + 1)}>
              Next stage →
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
