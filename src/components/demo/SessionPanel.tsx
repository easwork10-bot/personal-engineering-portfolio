import { BankidPacketContents } from "./BankidPacketContents";
import { currentSnapshot, hasEvent, sessionExpired, type NodeId } from "./scenario";
const reached = (index: number, event: string) => hasEvent(index, event, sessionExpired);
export function AuthStateBadges({
  index,
  onInspect,
  onHover,
}: {
  index: number;
  onInspect: (id: NodeId) => void;
  onHover: (id: NodeId | null) => void;
}) {
  const active = reached(index, "PROVIDER_SESSION_ACTIVE"),
    expired = reached(index, "PROVIDER_SESSION_EXPIRED");
  return (
    <div className="sd-auth-badges">
      {(
        [
          { label: "APP", state: "ACTIVE ✓", id: "react" },
          {
            label: "PROVIDER",
            state: active ? "ACTIVE ✓" : expired ? "EXPIRED ✕" : "UNKNOWN / CHECKING",
            id: "gate",
          },
          { label: "IDENTITY", state: "VERIFIED ✓", id: "identity" },
        ] as const
      ).map((b) => (
        <button
          key={b.id}
          onClick={() => onInspect(b.id)}
          onMouseEnter={() => onHover(b.id)}
          onMouseLeave={() => onHover(null)}
          onFocus={() => onHover(b.id)}
          onBlur={() => onHover(null)}
        >
          <small>{b.label}</small>
          <strong>{b.state}</strong>
        </button>
      ))}
    </div>
  );
}
export function SessionWatcher({
  index,
  status,
  ready,
  onRun,
  onReconnect,
}: {
  index: number;
  status: string;
  ready: boolean;
  onRun: () => void;
  onReconnect: () => void;
}) {
  const expired = reached(index, "PROVIDER_SESSION_EXPIRED"),
    connected = reached(index, "RECONNECT_COMPLETE");
  return (
    <div className="sd-poll-product">
      <h2>Current watcher</h2>
      <p>Driving test B · Gävle</p>
      <strong>
        {connected ? "Watcher monitoring" : expired ? "Monitoring paused" : "Watcher active"}
      </strong>
      <p>
        {connected
          ? "Trafikverket connected ✓"
          : expired
            ? "Trafikverket connection expired"
            : "Provider session unknown / checking"}
      </p>
      <p>
        Your Snabbprov account is still active.
        <br />
        Identity verified ✓
      </p>
      <h3>Last successful availability</h3>
      <small>Simulated previous result · not fresh/live</small>
      <ul>
        {currentSnapshot.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      {status === "idle" && (
        <button className="sd-primary" disabled={!ready} onClick={onRun}>
          Run poll
        </button>
      )}
      {status === "waiting" && (
        <button className="sd-primary" onClick={onReconnect}>
          Reconnect with BankID
        </button>
      )}
      {connected && (
        <button
          className="sd-primary"
          onClick={() => document.getElementById("sd-monitoring-note")?.focus()}
        >
          Continue monitoring
        </button>
      )}
      {connected && (
        <p id="sd-monitoring-note" tabIndex={-1}>
          Monitoring ready. Reconnect complete; no availability poll is run in this scenario.
        </p>
      )}
    </div>
  );
}
export function SessionPanel({
  index,
  status,
  onInspect,
  onHover,
}: {
  index: number;
  status: string;
  onInspect: (id: NodeId) => void;
  onHover: (id: NodeId | null) => void;
}) {
  const expired = reached(index, "PROVIDER_SESSION_EXPIRED"),
    attempt = reached(index, "QR_ATTEMPT_CREATED"),
    success = reached(index, "BANKID_COMPLETED"),
    encrypted = reached(index, "PROVIDER_SESSION_ENCRYPTED"),
    replaced = reached(index, "PROVIDER_COOKIES_REPLACED"),
    verified = reached(index, "IDENTITY_VERIFIED"),
    active = reached(index, "PROVIDER_SESSION_ACTIVE");
  const qr = index >= 14 ? 3 : index >= 13 ? 2 : 1;
  const showQR = reached(index, "QR_01_SHOWN");
  return (
    <section className="sd-comparison sd-session" aria-label="Session reconnect">
      <header>
        <strong>App session healthy. Provider session {active ? "active" : "expired"}.</strong>
        <small>SIMULATED BANKID FLOW</small>
      </header>
      <AuthStateBadges index={index} onInspect={onInspect} onHover={onHover} />
      {expired && (
        <p className="sd-session-stop">
          {active
            ? "Reconnected; last snapshot still preserved."
            : "PROVIDER SESSION EXPIRED → availability request skipped → previous snapshot preserved"}
        </p>
      )}
      {status === "waiting" && <p role="status">Waiting for your action: Reconnect with BankID.</p>}
      {attempt && (
        <div className="sd-session-attempt">
          <div>
            <h3>CONNECT TRAFIKVERKET</h3>
            {showQR && (
              <>
                <svg
                  className="sd-fake-qr"
                  viewBox="0 0 120 120"
                  role="img"
                  aria-label={`Decorative, non-scannable demo QR ${qr}`}
                >
                  <rect width="120" height="120" fill="var(--surface)" />
                  {Array.from({ length: 36 }, (_, i) =>
                    (i + qr) % 3 !== 0 ? (
                      <rect
                        key={i}
                        x={8 + (i % 6) * 18}
                        y={8 + Math.floor(i / 6) * 18}
                        width={i % 2 ? 9 : 12}
                        height="9"
                        fill="currentColor"
                        opacity=".55"
                      />
                    ) : null,
                  )}
                  <rect x="2" y="43" width="116" height="34" fill="var(--surface)" />
                  <text x="60" y="64" textAnchor="middle" fontSize="14" fill="var(--primary)">
                    DEMO ONLY
                  </text>
                </svg>
                <p>{success ? "BankID completed ✓" : `QR 0${qr} · Waiting for BankID…`}</p>
              </>
            )}
            <button
              onClick={() => onInspect("bankid")}
              onMouseEnter={() => onHover("bankid")}
              onMouseLeave={() => onHover(null)}
            >
              Inspect simulated BankID
            </button>
          </div>
          <div>
            <BankidPacketContents
              kind={verified ? "compare" : replaced ? "persist" : encrypted ? "encrypt" : "attempt"}
            />
            <h3>DURABLE PROVIDER SESSION</h3>
            <p>
              {replaced ? "✓ Replaced after success" : "Existing session preserved until success"}
            </p>
            {reached(index, "PROVIDER_COOKIE_JAR_READY") && (
              <p>
                {encrypted
                  ? "AES-256-GCM · ENCRYPTED AT REST"
                  : "Provider cookies: LoginValid · FpsExternalIdentity"}
              </p>
            )}
            <button
              title="Encrypted provider session material"
              onClick={() => onInspect("storage")}
              onMouseEnter={() => onHover("storage")}
              onMouseLeave={() => onHover(null)}
            >
              Temporary → encrypt + replace → durable
            </button>
            <small>
              Failed isolated attempts would keep the existing durable session. This demo takes the
              success branch.
            </small>
          </div>
        </div>
      )}
      {verified && (
        <p>POST /information → compare canonical identity → MATCH → IDENTITY VERIFIED ✓</p>
      )}
      {reached(index, "SESSION_HEALTH_CACHE_INVALIDATED") && (
        <p>Old session-health cache invalidated{active ? " · SESSION HEALTH ACTIVE ✓" : ""}</p>
      )}
    </section>
  );
}
