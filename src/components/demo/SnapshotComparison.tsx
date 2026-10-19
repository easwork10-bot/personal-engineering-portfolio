import { currentSnapshot, previousSnapshot, slotDiff, hasEvent } from "./scenario";
export function CurrentWatcher({
  index,
  ready,
  status,
  onRun,
}: {
  index: number;
  ready: boolean;
  status: string;
  onRun: () => void;
}) {
  const committed = hasEvent(index, "SNAPSHOT_REPLACED"),
    notified = hasEvent(index, "UI_NOTIFICATION_VISIBLE");
  return (
    <div className="sd-poll-product">
      <h2>Current watcher</h2>
      <p>
        Driving test B<br />
        Gävle
        <br />
        <strong>Monitoring</strong>
      </p>
      <small>Simulated watcher / demo times</small>
      <h3>{committed ? "FOUND TIMES" : "PREVIOUS SNAPSHOT"}</h3>
      <ul>
        {(committed ? currentSnapshot : previousSnapshot).map((t) => (
          <li key={t}>
            {t}
            {committed && slotDiff.added.includes(t) && <b> NEW</b>}
          </li>
        ))}
      </ul>
      <button
        className="sd-primary"
        disabled={!ready || status === "running" || status === "paused"}
        onClick={onRun}
      >
        Run next poll
      </button>
      {notified && (
        <div className="sd-result" role="status">
          <strong>New time found</strong>
          <p>13:30</p>
          <small>Demo notification · no real email sent</small>
        </div>
      )}
    </div>
  );
}
export function SnapshotComparison({ index, paused }: { index: number; paused: boolean }) {
  const comparing = hasEvent(index, "SNAPSHOT_COMPARISON_STARTED"),
    added = hasEvent(index, "ADDED_1330"),
    committed = hasEvent(index, "SNAPSHOT_REPLACED"),
    tx = hasEvent(index, "SNAPSHOT_TRANSACTION_STARTED"),
    queued = hasEvent(index, "EMAIL_DELIVERY_QUEUED"),
    notified = hasEvent(index, "NOTIFICATION_CREATED");
  return (
    <section className="sd-comparison" aria-label="Snapshot comparison">
      <header>
        <strong>Previous → Current → Added</strong>
        <small>Deterministic demo data</small>
      </header>
      <div className="sd-snapshot-columns">
        <div>
          <h3>PREVIOUS</h3>
          {previousSnapshot.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <div>
          <h3>CURRENT RESULT</h3>
          {comparing ? (
            currentSnapshot.map((t, i) => (
              <p key={t} className={t === "13:30" && added ? "sd-added" : ""}>
                {t}{" "}
                <small>
                  {i === 0 && hasEvent(index, "UNCHANGED_0900")
                    ? "→ unchanged"
                    : i === 1 && hasEvent(index, "UNCHANGED_1100")
                      ? "→ unchanged"
                      : t === "13:30" && added
                        ? "→ added"
                        : ""}
                </small>
              </p>
            ))
          ) : (
            <p>Awaiting filtered result</p>
          )}
        </div>
        <div>
          <h3>ADDED ONLY</h3>
          {added ? (
            <p
              className="sd-added sd-slot-transfer"
              style={{ animationPlayState: paused ? "paused" : "running" }}
            >
              13:30 <strong>+1</strong>
            </p>
          ) : (
            <p>Awaiting comparison</p>
          )}
          {added && <small>REMOVED 0 · UNCHANGED 2</small>}
        </div>
      </div>
      {tx && (
        <div className="sd-transaction">
          <strong>{committed ? "✓ COMMITTED" : "TRANSACTION"}</strong>
          <p>replace current found_times · update watcher count · create notification event</p>
          {committed && <code>found_times = 09:00 · 11:00 · 13:30</code>}
        </div>
      )}
      {notified && (
        <p className="sd-delivery">
          {queued ? "Delivery row queued" : "Notification created"} · payload:{" "}
          <strong>13:30 only</strong>
          {hasEvent(index, "EMAIL_DELIVERY_SUCCEEDED") ? " · demo email accepted" : ""}
        </p>
      )}
    </section>
  );
}
