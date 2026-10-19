import { firstProviderSlots, matchingSlots, type WatcherConfig } from "./productTourState";
export function FilterStage({ config }: { config: WatcherConfig }) {
  const matches = matchingSlots(firstProviderSlots, config);
  return (
    <>
      <p>
        Saved rules: {config.timeFrom}–{config.timeTo} · {config.weekdays.join(" / ")}
      </p>
      <dl className="rj-fields">
        {firstProviderSlots.map((s) => (
          <div key={s.location + s.time}>
            <dt>
              {s.location} · {s.time}
            </dt>
            <dd>{matches.includes(s) ? "✓ MATCH" : "✕ EXCLUDED"}</dd>
          </div>
        ))}
      </dl>
      <strong>{matches.length} matching slots</strong>
    </>
  );
}
export function MonitoringPacketContents({
  kind,
  config: c,
}: {
  kind: string;
  config: WatcherConfig;
}) {
  const slots = matchingSlots(firstProviderSlots, c);
  if (kind === "timing")
    return (
      <div className="rj-transform">
        <strong>10m ─── ● ─── 18m</strong>
        <span>Random delay after cycle completion</span>
        <small>Illustration only · no real timer</small>
      </div>
    );
  if (kind === "group")
    return (
      <>
        <strong>ONE DEMO USER / PROVIDER CONTEXT</strong>
        <p>Illustrative A + B · equivalent query → grouped ✓</p>
        <p>Illustrative C · different query → separate</p>
        <small>Extra tokens explain grouping; they do not create additional watchers.</small>
      </>
    );
  if (kind === "lock" || kind === "singleflight")
    return (
      <div className="rj-transform">
        <strong>{kind === "lock" ? "DISTRIBUTED GROUP LOCK" : "AVAILABILITY SINGLE-FLIGHT"}</strong>
        <span>Job A → acquired ✓</span>
        <span>
          {kind === "lock"
            ? "Job B → skip locked group"
            : "Equivalent fetch → wait / reuse / defer"}
        </span>
        <small>Distinct coordination responsibilities · one safe scope</small>
      </div>
    );
  if (kind === "gate")
    return (
      <>
        <p>App session · active ✓</p>
        <p>Provider identity · verified ✓</p>
        <strong>keepAlive → forceLive → ACTIVE ✓</strong>
        <details>
          <summary>Session-health cache distinction</summary>
          <p>
            Dashboard reads can reuse health state for five minutes. This worker path requests fresh
            health and does not trust that cached answer.
          </p>
        </details>
      </>
    );
  if (kind === "cache")
    return (
      <>
        <strong>USER-SCOPED CACHE · MISS</strong>
        <p>User + provider-context epoch + canonical query</p>
        <small>CURRENT LOCAL ARCHITECTURE · not fully release-verified</small>
      </>
    );
  if (kind === "request")
    return (
      <>
        <strong>POST /occasion-bundles</strong>
        <p>
          {c.licence} / {c.exam} · {c.primary} + {c.additional || "no extra location"}
        </p>
        <small>Backend-owned provider context · secret values hidden</small>
      </>
    );
  if (kind === "result")
    return (
      <>
        <strong>SIMULATED PROVIDER DATA</strong>
        <dl className="rj-fields">
          {firstProviderSlots.map((s) => (
            <div key={s.location + s.time}>
              <dt>{s.location}</dt>
              <dd>
                {s.time} · {s.date}
              </dd>
            </div>
          ))}
        </dl>
        <p>Successful collected pages ✓ → normalization</p>
        <small>
          Source stops pagination on empty bundles and throws on failed requests; no stronger schema
          guarantee is implied.
        </small>
      </>
    );
  if (kind === "normalize")
    return (
      <div className="rj-transform">
        <span>bundles → occasions → duration / location</span>
        <span>↓ normalizeCanonicalSlots</span>
        <strong>start · end · locationId · slotKey</strong>
        <span>Deduplicate → sort → canonical slots</span>
        <small>External representation becomes internal data</small>
      </div>
    );
  if (kind === "filter") return <FilterStage config={c} />;
  if (kind === "snapshot" || kind === "persist")
    return (
      <>
        <strong>
          {kind === "snapshot"
            ? "FIRST SUCCESSFUL STATE"
            : "found_times · REPLACE CURRENT SNAPSHOT"}
        </strong>
        <p>Previous: no rows → Current: {slots.length} matching slots</p>
        <p>Lock watcher + verify revision → replace rows → update counters → COMMIT ✓</p>
        <details>
          <summary>First-poll source semantics</summary>
          <p>
            New watchers start with rebaseline=false. First results can count as additions and lead
            to notifications in the real source. This teaching pass stops at persistence and
            deliberately does not deliver notifications.
          </p>
        </details>
      </>
    );
  if (kind === "read")
    return (
      <div className="rj-transform">
        <strong>BACKGROUND WRITE COMMITTED ✓</strong>
        <span>Later product read</span>
        <strong>GET /api/found-times</strong>
        <span>Authenticated user → PostgreSQL → Product UI</span>
      </div>
    );
  if (kind === "complete")
    return (
      <div className="rj-transform">
        <strong>FOUND TIMES · 0 → {slots.length}</strong>
        <span>Current successful snapshot saved ✓</span>
        <small>DEMO DATA · View times when ready</small>
      </div>
    );
  return (
    <>
      <strong>{kind === "saved" ? "WATCHER ALREADY SAVED ✓" : "BACKEND SCHEDULER"}</strong>
      <p>
        {c.licence} / {c.exam} · {c.primary} + {c.additional || "no extra location"}
      </p>
      <p>getActiveWatchersForPolling → runScheduler</p>
      <small>Backend runtime owns this work. Browser is an observer.</small>
    </>
  );
}
