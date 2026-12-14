import { useCopy } from "@/i18n/use-copy";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { FLYTTRADAR } from "@/content/portfolio";
import { ProjectDemoLanding } from "../demo/ProjectDemoLanding";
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

const stageMeta = [
  {
    label: "Uppsala source example",
    title: "Raw observation",
    why: "A source-specific record is captured with its trace ID.",
  },
  {
    label: "Adapter / normalizer",
    title: "Normalized listing",
    why: "The adapter makes different source fields comparable.",
  },
  {
    label: "Revision 02",
    title: "Revision detected",
    why: "FlyttSignal reasons about meaningful change over time.",
  },
  {
    label: "Lifecycle event",
    title: "ListingChanged",
    why: "The event preserves a link back to the observed revision.",
  },
  {
    label: "Derived signal",
    title: "Candidate signal",
    why: "Observed facts stay separate from analytical output.",
  },
  {
    label: "Demo FlyttScore",
    title: "Prioritised result",
    why: "Higher score means stronger prioritisation, not probability.",
  },
  {
    label: "Radar result",
    title: "Signal visible on radar",
    why: "The selected item is visible because its evidence is traceable and actionable.",
  },
] as const;

const LAST = stages.length - 1;

/* ---------- Stage visuals: one focal transformation at a time ---------- */

function Row({ k, v, tone }: { k: string; v: ReactNode; tone?: "changed" | "muted" }) {
  const t = useCopy();
  return (
    <div className={`frd-row ${tone ?? ""}`}>
      <dt>{t(k)}</dt>
      <dd>{t(v)}</dd>
    </div>
  );
}

function SourceView() {
  const t = useCopy();
  return (
    <div className="frd-viz">
      <div className="frd-viz-head">
        <span>{t("source record · as published")}</span>
        <span>{t("trace DEMO-001")}</span>
      </div>
      <dl className="frd-rows raw">
        <Row k="addressText" v={<q>Kvarngatan 12</q>} />
        <Row k="sourceStatus" v={<q>{t("published")}</q>} />
        <Row k="rentString" v={<q>9 450 kr</q>} />
      </dl>
      <p className="frd-note">{t("Strings, source-specific field names.")}</p>
    </div>
  );
}

function NormalizeView() {
  const t = useCopy();
  const map = [
    ["addressText", "address", "Kvarngatan 12"],
    ["sourceStatus", "status", "published"],
    ["rentString", "rent", "9450"],
    ["—", "publishedAt", "2026-10-18"],
  ];
  return (
    <div className="frd-viz">
      <div className="frd-viz-head">
        <span>{t("source field")}</span>
        <span>{t("canonical field")}</span>
      </div>
      <ol className="frd-map-rows">
        {map.map(([from, to, value], i) => (
          <li key={to} style={{ animationDelay: `${i * 70}ms` }}>
            <span className="from">{t(from)}</span>
            <span className="arrow" aria-hidden="true" />
            <span className="to">
              {t(to)}
              <b>{t(value)}</b>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function RevisionView() {
  const t = useCopy();
  return (
    <div className="frd-viz">
      <div className="frd-rev">
        <div>
          <span className="frd-rev-tag">{t("REV-001 · previous")}</span>
          <dl className="frd-rows">
            <Row k="address" v="Kvarngatan 12" tone="muted" />
            <Row k="status" v="published" tone="muted" />
            <Row k="rent" v={<s>9 450 kr</s>} />
          </dl>
        </div>
        <div>
          <span className="frd-rev-tag current">{t("REV-002 · current")}</span>
          <dl className="frd-rows">
            <Row k="address" v="Kvarngatan 12" tone="muted" />
            <Row k="status" v="published" tone="muted" />
            <Row k="rent" v="9 250 kr" tone="changed" />
          </dl>
        </div>
      </div>
      <p className="frd-note">
        {t(t("changed:") + " ")}
        <strong>{t("rent")}</strong> {t("· unchanged fields are not new signals.")}
      </p>
    </div>
  );
}

function EventView() {
  const t = useCopy();
  return (
    <div className="frd-viz">
      <div className="frd-event">
        <span className="frd-event-type">LISTING_CHANGED</span>
        <dl className="frd-rows">
          <Row k="observedAt" v="2026-10-19" />
          <Row k="revision" v="REV-002" />
        </dl>
      </div>
      <div className="frd-lineage" aria-label={t("Event links back to revision REV-002")}>
        <span>{t("EVENT")}</span>
        <i aria-hidden="true" />
        <span>REV-002</span>
        <i aria-hidden="true" />
        <span>{t("SOURCE · DEMO-001")}</span>
      </div>
    </div>
  );
}

function SignalView() {
  const t = useCopy();
  return (
    <div className="frd-viz frd-split">
      <section className="frd-observed" aria-label={t("Observed facts")}>
        <span className="frd-kind">{t("Observed · fact")}</span>
        <ul>
          <li>{t("source record changed")}</li>
          <li>{t("revision timestamp")}</li>
        </ul>
      </section>
      <div className="frd-infer" aria-hidden="true">
        <span>{t("inference")}</span>
      </div>
      <section className="frd-derived" aria-label={t("Derived signal")}>
        <span className="frd-kind">{t("Derived · inferred")}</span>
        <ul>
          <li>{t("candidate signal created")}</li>
        </ul>
        <p>{t("Not a confirmed move.")}</p>
      </section>
    </div>
  );
}

function Segments({ value, max = 3 }: { value: number; max?: number }) {
  const t = useCopy();
  return (
    <span className="frd-seg" aria-label={t("{id} of {total}", { id: value, total: max })}>
      {Array.from({ length: max }, (_, i) => (
        <i key={i} className={i < value ? "on" : ""} />
      ))}
    </span>
  );
}

function ScoreView() {
  const t = useCopy();
  const inputs = [
    ["Evidence", 3],
    ["Timing", 2],
    ["Data quality", 3],
  ] as const;
  return (
    <div className="frd-viz">
      <dl className="frd-score-inputs">
        {inputs.map(([k, v]) => (
          <div key={k}>
            <dt>{t(k)}</dt>
            <dd>
              <Segments value={v} />
              <span>{v} / 3</span>
            </dd>
          </div>
        ))}
      </dl>
      <div className="frd-score">
        <div className="frd-score-head">
          <span>{t("Demo FlyttScore")}</span>
          <strong>78</strong>
        </div>
        <div className="frd-scale" aria-hidden="true">
          <span className="fill" style={{ width: "78%" }} />
          {[25, 50, 75].map((t) => (
            <span key={t} className="tick" style={{ left: `${t}%` }} />
          ))}
        </div>
        <div className="frd-scale-labels" aria-hidden="true">
          <span>{t("lower priority")}</span>
          <span>{t("higher priority")}</span>
        </div>
        <p className="frd-note">{t("Relative prioritisation · not a probability.")}</p>
      </div>
    </div>
  );
}

function RadarView() {
  const t = useCopy();
  return (
    <div className="frd-viz">
      <dl className="frd-rows">
        <Row k="location" v="Kvarngatan 12" />
        <Row k="category" v="price revision" />
        <Row k="evidence" v="3" />
        <Row k="trace" v="DEMO-001" />
      </dl>
      <p className="frd-note">{t("Placed on the radar. Traceable back to its source record.")}</p>
    </div>
  );
}

const VIEWS = [
  SourceView,
  NormalizeView,
  RevisionView,
  EventView,
  SignalView,
  ScoreView,
  RadarView,
];

/* ---------- Map ---------- */

function RadarMap({ stage }: { stage: number }) {
  const t = useCopy();
  const located = stage >= 1;
  const onRadar = stage === LAST;
  return (
    <div
      className={`frd-map stage-${stage}`}
      aria-label={t(
        onRadar
          ? "Illustrative geographic radar with one selected signal at Kvarngatan"
          : "Illustrative geographic radar; the traced record is not yet a radar signal",
      )}
      role="img"
    >
      <svg viewBox="0 0 640 420" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <g className="frd-grid">
          {[80, 160, 240, 320, 400, 480, 560].map((x) => (
            <line key={`x${x}`} x1={x} y1="0" x2={x} y2="420" />
          ))}
          {[70, 140, 210, 280, 350].map((y) => (
            <line key={`y${y}`} x1="0" y1={y} x2="640" y2={y} />
          ))}
        </g>
        <path
          className="frd-water"
          d="M0 300 C110 285 170 340 260 330 S420 360 640 320 L640 420 L0 420Z"
        />
        <path className="frd-road" d="M40 335 C170 260 160 150 300 115 S500 100 610 35" />
        <path className="frd-road" d="M10 95 C150 130 235 270 380 250 S530 220 635 350" />
        <path className="frd-road faint" d="M120 20 C220 100 260 155 260 400" />
        <path className="frd-road faint" d="M470 0 C430 120 450 230 560 420" />
        <g className="frd-place">
          <text x="72" y="64">
            {t("NORTH DISTRICT")}
          </text>
          <text x="440" y="392">
            {t("SOUTH DISTRICT")}
          </text>
        </g>
        <circle className="frd-context" cx="165" cy="260" r="3.5" />
        <circle className="frd-context" cx="490" cy="178" r="3.5" />
        <circle className="frd-context" cx="220" cy="120" r="3.5" />
        <g className={`frd-target ${located ? "located" : ""} ${onRadar ? "active" : ""}`}>
          <line className="cross" x1="350" y1="0" x2="350" y2="420" />
          <line className="cross" x1="0" y1="190" x2="640" y2="190" />
          <circle className="frd-ring" cx="350" cy="190" r="26" />
          <circle className="frd-ring outer" cx="350" cy="190" r="52" />
          <circle className="frd-signal" cx="350" cy="190" r="6" />
          <text x="364" y="178" className="frd-target-label">
            Kvarngatan 12
          </text>
        </g>
      </svg>
      <div className="frd-map-state">
        <span>
          {t(
            onRadar ? "On radar" : located ? "Located · not yet a signal" : "Unlocated · raw text",
          )}
        </span>
      </div>
      <span className="frd-map-caption">{t("Illustrative geography · demo data")}</span>
    </div>
  );
}

/* ---------- Shell ---------- */

export function FlyttRadarSignalDemo() {
  const t = useCopy();
  const [started, setStarted] = useState(false);
  const [stage, setStage] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const current = stageMeta[stage]!;
  const View = VIEWS[stage]!;

  const go = useCallback((n: number) => setStage(Math.max(0, Math.min(LAST, n))), []);

  useEffect(() => {
    if (!started) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
      if (e.key === "ArrowRight") go(stage + 1);
      if (e.key === "ArrowLeft") go(stage - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [started, stage, go]);

  return (
    <div className="frd-shell">
      {!started && (
        <ProjectDemoLanding
          eyebrow={t(`${FLYTTRADAR.itemId} / ${FLYTTRADAR.name}`)}
          title={t(FLYTTRADAR.name)}
          type="SIGNAL INVESTIGATION DEMO"
          description={t(
            "Follow one public-data observation from source ingestion to prioritised radar signal.",
          )}
          note={t("ILLUSTRATIVE DEMO DATA")}
          actionLabel={t("START SIGNAL TRACE →")}
          onStart={() => setStarted(true)}
        />
      )}

      {started ? (
        <section
          className="frd-workspace"
          aria-label={t("FlyttRadar signal investigation workspace")}
        >
          <div className="frd-toolbar">
            <span>
              {t(t("SIGNAL TRACE /") + " ")}
              {t(stages[stage]![0])}
            </span>
            <div>
              <button onClick={() => setReplayKey((key) => key + 1)}>{t("Replay")}</button>
              <button onClick={() => setStage(0)}>{t("Reset")}</button>
            </div>
          </div>
          <div className="frd-main">
            <div className="frd-map-col">
              <RadarMap key={`${stage}-${replayKey}`} stage={stage} />
            </div>
            <article className="frd-inspector" aria-live="polite">
              <header className="frd-inspector-head">
                <span className="frd-stage">
                  {t(String(stage + 1).padStart(2, "0"))} · {t(stages[stage]![0])}
                </span>
                <span className="frd-label">{t(current.label)}</span>
              </header>
              <h2>{t(current.title)}</h2>
              <div key={`${stage}-${replayKey}`} className="frd-viz-wrap">
                <View />
              </div>
              <footer className="frd-why">
                <small>{t("Why")}</small>
                <p>{t(current.why)}</p>
              </footer>
            </article>
          </div>

          <nav
            className="frd-pipeline"
            aria-label={t("Signal trace stages")}
            style={{ ["--frd-progress" as string]: `${(stage / LAST) * 100}%` }}
          >
            <div className="frd-track" aria-hidden="true">
              <span className="frd-track-fill" />
              <span className="frd-marker" />
            </div>
            {stages.map(([label, hint], index) => (
              <button
                key={label}
                className={index === stage ? "active" : index < stage ? "complete" : ""}
                aria-current={index === stage ? "step" : undefined}
                onClick={() => go(index)}
              >
                <span className="n">{String(index + 1).padStart(2, "0")}</span>
                <span className="l">{t(label)}</span>
                <span className="h">{t(hint)}</span>
              </button>
            ))}
          </nav>

          <div className="frd-controls">
            <div className="frd-prev">
              <button disabled={stage === 0} onClick={() => go(stage - 1)}>
                {t("← Previous")}
              </button>
            </div>
            <div className="frd-trace">
              {t(t("Trace") + " ")}
              <strong>DEMO-001</strong> {t("· one record")}
            </div>
            <div className="frd-next">
              <button className="next" disabled={stage === LAST} onClick={() => go(stage + 1)}>
                {t("Next stage →")}
              </button>
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
