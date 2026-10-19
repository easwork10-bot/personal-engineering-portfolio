import { useId, useRef, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { RequestToken } from "./RequestToken";
import {
  formatElapsed,
  type DemoEvent,
  type DemoNode,
  type DemoStep,
  type NodeId,
} from "./scenario";
export function SystemCanvas({
  nodes,
  steps,
  index,
  elapsed = 0,
  status = "idle",
  events,
  onInspect,
  selected = null,
  exploring = false,
  links: providedLinks,
  hoverNode = null,
  highlighted = [],
  nodeStatus,
  canvasHeight,
}: {
  canvasHeight?: number;
  hoverNode?: NodeId | null;
  highlighted?: NodeId[];
  nodeStatus?: (id: NodeId) => string | undefined;
  nodes: DemoNode[];
  steps: DemoStep[];
  index: number;
  elapsed?: number;
  status?: string;
  events: DemoEvent[];
  onInspect: (id: NodeId) => void;
  selected?: NodeId | null;
  exploring?: boolean;
  links?: { from: NodeId; to: NodeId }[];
}) {
  const [localHover, setHovered] = useState<NodeId | null>(null);
  const hovered = hoverNode ?? localHover;
  const reduced = useReducedMotion();
  const arrow = useId();
  const step = steps[index],
    active = nodes.find((n) => n.id === step?.node),
    prev = nodes.find((n) => n.id === steps[Math.max(0, index - 1)]?.node);
  const height = canvasHeight ?? Math.max(325, ...nodes.map((n) => n.y)) + 65;
  const links =
    providedLinks ??
    steps
      .flatMap((s, i) => {
        const from = steps[i - 1]?.node;
        return from && from !== s.node ? [{ from, to: s.node }] : [];
      })
      .filter((e, i, a) => a.findIndex((v) => v.from === e.from && v.to === e.to) === i);
  const progress = step ? Math.min(1, elapsed / (step.duration * 0.8)) : 1;
  const eased = 1 - (1 - progress) ** 2;
  const x = active
    ? reduced
      ? active.x
      : (prev?.x ?? active.x) + (active.x - (prev?.x ?? active.x)) * eased
    : 0;
  const y = active
    ? reduced
      ? active.y
      : (prev?.y ?? active.y) + (active.y - (prev?.y ?? active.y)) * eased
    : 0;
  return (
    <>
      <div className="sd-canvas" style={{ aspectRatio: `800/${height}` }}>
        <svg viewBox={`0 0 800 ${height}`} aria-hidden="true">
          <defs>
            <marker
              id={arrow}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10" fill="context-stroke" />
            </marker>
          </defs>
          {links.map(({ from, to }) => {
            const focus = hovered ?? selected;
            if (exploring && (!focus || (from !== focus && to !== focus))) return null;
            const a = nodes.find((n) => n.id === from),
              b = nodes.find((n) => n.id === to);
            if (!a || !b) return null;
            const dx = b.x - a.x,
              dy = b.y - a.y;
            const edge = Math.min(
              dx === 0 ? Infinity : 92 / Math.abs(dx),
              dy === 0 ? Infinity : 43 / Math.abs(dy),
            );
            return (
              <path
                key={`${from}-${to}`}
                className={`sd-path ${hovered === from || hovered === to || (active?.id === to && prev?.id === from) ? "sd-path-hot" : events.some((e) => e.step.node === to) ? "sd-path-done" : ""}`}
                markerEnd={`url(#${arrow})`}
                d={`M${a.x} ${a.y} Q${(a.x + b.x) / 2 + 25} ${(a.y + b.y) / 2 - 15} ${b.x - dx * edge} ${b.y - dy * edge}`}
              />
            );
          })}
        </svg>
        <svg className="sd-token-layer" viewBox={`0 0 800 ${height}`} aria-hidden="true">
          {active && (
            <RequestToken
              x={x}
              y={y}
              label={step?.token ?? ""}
              status={status}
              description={step?.label ?? ""}
              rejected={
                step?.event === "STALE_RESULT_DISCARDED" ||
                step?.event === "PROVIDER_REQUEST_FAILED"
              }
            />
          )}
        </svg>
        {nodes.map((n) => (
          <button
            key={n.id}
            className={`sd-node ${n.id === active?.id ? "is-active" : ""} ${selected === n.id || highlighted.includes(n.id) ? "is-inspected" : ""} ${events.some((e) => e.step.node === n.id) && n.id !== active?.id ? "is-done" : ""}`}
            style={{ left: `${n.x / 8}%`, top: `${(n.y / height) * 100}%` }}
            onMouseEnter={() => setHovered(n.id)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(n.id)}
            onBlur={() => setHovered(null)}
            onClick={() => onInspect(n.id)}
          >
            <small>{n.group}</small>
            <strong>{n.label}</strong>
            <span>
              {nodeStatus?.(n.id) ??
                (exploring
                  ? "Explore →"
                  : n.id === active?.id
                    ? status === "complete"
                      ? "✓ Complete"
                      : "● Active"
                    : events.some((e) => e.step.node === n.id)
                      ? "✓ Visited"
                      : "○ Waiting")}
            </span>
          </button>
        ))}
      </div>
      <div className="sd-mobile-step">
        <p>{exploring ? "EXPLORE SYSTEM" : "CURRENT SYSTEM STEP"}</p>
        <h2>{active?.label ?? "Ready for your action"}</h2>
        <p>{step?.label ?? "Use the product controls to begin."}</p>
        {!exploring && (
          <p>
            ↓ NEXT
            <br />
            {steps[index + 1]?.label ?? "Result ready"}
            <br />↓ EVENT
            <br />
            {step?.event ?? "No request running"}
          </p>
        )}
        {active && <button onClick={() => onInspect(active.id)}>Inspect this node</button>}
        <details>
          <summary>Explore architecture details</summary>
          {nodes.map((n) => (
            <button key={n.id} onClick={() => onInspect(n.id)}>
              {n.label}
            </button>
          ))}
        </details>
      </div>
    </>
  );
}
export function TechnicalTrace({
  overlay = false,
  events,
  currentId,
  onInspect,
}: {
  overlay?: boolean;
  events: DemoEvent[];
  currentId?: string | undefined;
  onInspect: (id: NodeId) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const el = useRef<HTMLDivElement>(null),
    follow = useRef(true);
  useEffect(() => {
    if (events.length === 0) follow.current = true;
    if (el.current && follow.current) el.current.scrollTop = el.current.scrollHeight;
  }, [events.length]);
  const contents = (
    <>
      {" "}
      <div className="sd-trace-columns">
        <span>TIME</span>
        <span>EVENT / DETAIL</span>
      </div>
      <div
        className="sd-trace-list"
        ref={el}
        tabIndex={0}
        aria-label="Event timeline"
        onScroll={() => {
          const e = el.current;
          if (e) follow.current = e.scrollHeight - e.scrollTop - e.clientHeight < 30;
        }}
      >
        {events.length === 0 ? (
          <p className="sd-empty">No events yet.</p>
        ) : (
          events.map(({ step, elapsed }, i) => (
            <button
              key={`${step.id}-${i}`}
              className={step.id === currentId ? "is-current" : ""}
              onClick={() => {
                dialog.current?.close();
                onInspect(step.node);
              }}
            >
              <time>{formatElapsed(elapsed)}</time>
              <span>{step.event}</span>
              <small>{step.token}</small>
            </button>
          ))
        )}
      </div>
    </>
  );
  return overlay ? (
    <div className="sd-technical">
      <button className="pt-trace-open" onClick={() => dialog.current?.showModal()}>
        Technical trace ↗ <span>{events.length} events · simulated time</span>
      </button>
      <dialog ref={dialog} className="pt-trace-dialog" aria-labelledby={titleId}>
        <header>
          <h2 id={titleId}>Technical trace</h2>
          <button autoFocus onClick={() => dialog.current?.close()}>
            Close trace ×
          </button>
        </header>
        {contents}
      </dialog>
    </div>
  ) : (
    <details className="sd-technical">
      <summary>
        Technical trace <span>{events.length} events · simulated time</span>
      </summary>
      {contents}
    </details>
  );
}
export function EngineeringDrawer({
  node,
  event,
  onClose,
  usedDuring,
}: {
  node: DemoNode | undefined;
  event: string;
  onClose: () => void;
  usedDuring?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (node && !ref.current?.open) ref.current?.showModal();
  }, [node]);
  return (
    <dialog
      ref={ref}
      className="sd-drawer"
      aria-labelledby="shared-drawer-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div>
        <button className="sd-close" autoFocus onClick={() => ref.current?.close()}>
          Close ×
        </button>
        <p>ENGINEERING NOTES</p>
        <h2 id="shared-drawer-title">{node?.label}</h2>
        <h3>ROLE / CURRENT RESPONSIBILITY</h3>
        <p>
          {node?.group} · {event}
        </p>
        <h3>WHAT IT DOES</h3>
        <p>{node?.details[0]}</p>
        <h3>WHY IT EXISTS</h3>
        <p>
          {node?.details[1] ?? "Keeps this responsibility explicit and independently inspectable."}
        </p>
        <h3>USED DURING</h3>
        <p>{usedDuring ?? "Product actions and Engineering Labs"}</p>
        {(node?.details.length ?? 0) > 2 && (
          <details>
            <summary>Implementation detail</summary>
            <ul>
              {node?.details.slice(2).map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </details>
        )}
        <small>Local simulation · no credentials or live services</small>
      </div>
    </dialog>
  );
}
export function SystemActivity({
  action,
  system,
  why,
}: {
  action: string;
  system: string;
  why: string;
}) {
  return (
    <section className="sd-activity" aria-label="System activity" aria-live="polite">
      <h2>System activity</h2>
      <div>
        <section>
          <small>CURRENT STATION</small>
          <p>{action}</p>
        </section>
        <section>
          <small>TRANSFORMATION</small>
          <p>{system}</p>
        </section>
        <section>
          <small>WHY</small>
          <p>{why}</p>
        </section>
      </div>
    </section>
  );
}
