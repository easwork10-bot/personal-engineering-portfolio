import { currentSnapshot, hasEvent, protectionMode } from "./scenario";
const reached = (index: number, event: string) => hasEvent(index, event, protectionMode);
export function ProtectionWatcher({
  index,
  status,
  ready,
  onRun,
}: {
  index: number;
  status: string;
  ready: boolean;
  onRun: () => void;
}) {
  const failed = reached(index, "PROVIDER_REQUEST_FAILED"),
    deferred = reached(index, "RETRY_DEFERRED");
  return (
    <div className="sd-poll-product">
      <h2>Current watcher</h2>
      <p>Driving test B · Gävle</p>
      <strong>
        {deferred
          ? "Monitoring paused temporarily"
          : failed
            ? "Provider rate limited"
            : status === "idle"
              ? "Monitoring"
              : "Checking…"}
      </strong>
      <p>{failed ? "Last known availability preserved" : "Last successful result: healthy"}</p>
      <small>Simulated data · snapshot healthy</small>
      <h3>FOUND TIMES</h3>
      <ul>
        {currentSnapshot.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <button
        className="sd-primary"
        disabled={!ready || status === "running" || status === "paused"}
        onClick={onRun}
      >
        Run next poll
      </button>
      {deferred && <p role="status">Retry scheduled later</p>}
    </div>
  );
}
export function ProtectionPanel({
  index,
  paused,
  onHighlight,
}: {
  index: number;
  paused: boolean;
  onHighlight: (active: boolean) => void;
}) {
  const failed = reached(index, "PROVIDER_REQUEST_FAILED"),
    blocked = reached(index, "PROVIDER_BLOCKED"),
    backoff = reached(index, "GROUP_BACKOFF_APPLIED"),
    stopped = reached(index, "SNAPSHOT_WRITE_BLOCKED"),
    preserved = reached(index, "SNAPSHOT_PRESERVED"),
    deferred = reached(index, "RETRY_DEFERRED");
  return (
    <section className="sd-comparison sd-protection" aria-label="Protection mode">
      <header>
        <strong>Provider failure ≠ empty availability</strong>
        <small>Deterministic demo data</small>
      </header>
      <div className="sd-snapshot-columns">
        <div>
          <h3>CURRENT SNAPSHOT</h3>
          {currentSnapshot.map((t) => (
            <p key={t}>{t}</p>
          ))}
          {preserved && (
            <button
              className="sd-preserved"
              onMouseEnter={() => onHighlight(true)}
              onMouseLeave={() => onHighlight(false)}
              onFocus={() => onHighlight(true)}
              onBlur={() => onHighlight(false)}
              onClick={() => onHighlight(true)}
            >
              PRESERVED ✓
            </button>
          )}
        </div>
        <div>
          <h3>PROVIDER RESULT</h3>
          <p>{failed ? "429 TOO MANY REQUESTS" : "Awaiting provider response"}</p>
          {blocked && <p>↓ BLOCKED / RATE LIMITED</p>}
          {backoff && (
            <>
              <p>
                Backoff · cooldown
                <br />
                protection state updated
              </p>
              <small>Failure recorded; this does not mean the global circuit is open.</small>
            </>
          )}
          {deferred && <p>→ RETRY LATER</p>}
        </div>
        <div>
          <h3>DOWNSTREAM</h3>
          <p>
            NEW_TIME_FOUND
            <br />
            <strong>not emitted</strong>
          </p>
          <p>
            EMAIL
            <br />
            <strong>not queued</strong>
          </p>
          <small>DB state stays. Notification path stays inactive.</small>
        </div>
      </div>
      {stopped && (
        <div className="sd-failure-gate">
          <span>Failed result</span>
          <span className="sd-stop">→ ⊣ STOP</span>
          <span>Snapshot replacement</span>
          <strong>NO AUTHORITATIVE RESULT → KEEP LAST GOOD STATE</strong>
        </div>
      )}
      {preserved && (
        <div className="sd-preservation-lesson">
          <p className="sd-wrong" style={{ animationPlayState: paused ? "paused" : "running" }}>
            WRONG (not executed): provider failed → [] → 3 removals ✕
          </p>
          <p>CORRECT: provider failed → preserve snapshot → 0 state changes ✓</p>
        </div>
      )}
      {backoff && (
        <div className="sd-transaction">
          <strong>Redis coordination / resilience</strong>
          <p>group backoff · cooldown state · distributed coordination</p>
          <small>
            Repeated/systemic failures can contribute to circuit-breaker protection. The scheduler
            retries; Redis does not generate HTTP retries.
          </small>
          <p>now ───── × ───── retry later</p>
        </div>
      )}
    </section>
  );
}
