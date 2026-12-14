import { useCopy } from "@/i18n/use-copy";
import { firstProviderSlots, matchingSlots, type WatcherConfig } from "./productTourState";
export function FilterStage({ config }: { config: WatcherConfig }) {
  const t = useCopy();
  const matches = matchingSlots(firstProviderSlots, config);
  return (
    <>
      <p>
        {t(t("Saved rules:") + " ")}
        {t(config.timeFrom)}–{t(config.timeTo)} · {t(config.weekdays.join(" / "))}
      </p>
      <dl className="rj-fields">
        {firstProviderSlots.map((s) => (
          <div key={s.location + s.time}>
            <dt>
              {s.location} · {s.time}
            </dt>
            <dd>{t(matches.includes(s) ? "✓ MATCH" : "✕ EXCLUDED")}</dd>
          </div>
        ))}
      </dl>
      <strong>
        {matches.length} {t("matching slots")}
      </strong>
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
  const t = useCopy();
  const slots = matchingSlots(firstProviderSlots, c);
  if (kind === "timing")
    return (
      <div className="rj-transform">
        <strong>10m ─── ● ─── 18m</strong>
        <span>{t("Random delay after cycle completion")}</span>
        <small>{t("Illustration only · no real timer")}</small>
      </div>
    );
  if (kind === "group")
    return (
      <>
        <strong>{t("ONE DEMO USER / PROVIDER CONTEXT")}</strong>
        <p>{t("Illustrative A + B · equivalent query → grouped ✓")}</p>
        <p>{t("Illustrative C · different query → separate")}</p>
        <small>{t("Extra tokens explain grouping; they do not create additional watchers.")}</small>
      </>
    );
  if (kind === "lock" || kind === "singleflight")
    return (
      <div className="rj-transform">
        <strong>
          {t(kind === "lock" ? "DISTRIBUTED GROUP LOCK" : "AVAILABILITY SINGLE-FLIGHT")}
        </strong>
        <span>{t("Job A → acquired ✓")}</span>
        <span>
          {t(
            kind === "lock"
              ? "Job B → skip locked group"
              : "Equivalent fetch → wait / reuse / defer",
          )}
        </span>
        <small>{t("Distinct coordination responsibilities · one safe scope")}</small>
      </div>
    );
  if (kind === "gate")
    return (
      <>
        <p>{t("App session · active ✓")}</p>
        <p>{t("Provider identity · verified ✓")}</p>
        <strong>keepAlive → forceLive → ACTIVE ✓</strong>
        <details>
          <summary>{t("Session-health cache distinction")}</summary>
          <p>
            {t(
              "Dashboard reads can reuse health state for five minutes. This worker path requests fresh health and does not trust that cached answer.",
            )}
          </p>
        </details>
      </>
    );
  if (kind === "cache")
    return (
      <>
        <strong>{t("USER-SCOPED CACHE · MISS")}</strong>
        <p>{t("User + provider-context epoch + canonical query")}</p>
        <small>{t("CURRENT LOCAL ARCHITECTURE · not fully release-verified")}</small>
      </>
    );
  if (kind === "request")
    return (
      <>
        <strong>POST /occasion-bundles</strong>
        <p>
          {c.licence} / {t(c.exam)} · {t(c.primary)} + {t(c.additional || "no extra location")}
        </p>
        <small>{t("Backend-owned provider context · secret values hidden")}</small>
      </>
    );
  if (kind === "result")
    return (
      <>
        <strong>{t("SIMULATED PROVIDER DATA")}</strong>
        <dl className="rj-fields">
          {firstProviderSlots.map((s) => (
            <div key={s.location + s.time}>
              <dt>{s.location}</dt>
              <dd>
                {s.time} · {t(s.date)}
              </dd>
            </div>
          ))}
        </dl>
        <p>{t("Successful collected pages ✓ → normalization")}</p>
        <small>
          {t(
            "Source stops pagination on empty bundles and throws on failed requests; no stronger schema guarantee is implied.",
          )}
        </small>
      </>
    );
  if (kind === "normalize")
    return (
      <div className="rj-transform">
        <span>bundles → occasions → duration / location</span>
        <span>↓ normalizeCanonicalSlots</span>
        <strong>start · end · locationId · slotKey</strong>
        <span>{t("Deduplicate → sort → canonical slots")}</span>
        <small>{t("External representation becomes internal data")}</small>
      </div>
    );
  if (kind === "filter") return <FilterStage config={c} />;
  if (kind === "snapshot" || kind === "persist")
    return (
      <>
        <strong>
          {t(
            kind === "snapshot"
              ? "FIRST SUCCESSFUL STATE"
              : "found_times · REPLACE CURRENT SNAPSHOT",
          )}
        </strong>
        <p>
          {t(t("Previous: no rows → Current:") + " ")}
          {slots.length} {t("matching slots")}
        </p>
        <p>{t("Lock watcher + verify revision → replace rows → update counters → COMMIT ✓")}</p>
        <details>
          <summary>{t("First-poll source semantics")}</summary>
          <p>
            {t(
              "New watchers start with rebaseline=false. First results can count as additions and lead to notifications in the real source. This teaching pass stops at persistence and deliberately does not deliver notifications.",
            )}
          </p>
        </details>
      </>
    );
  if (kind === "read")
    return (
      <div className="rj-transform">
        <strong>{t("BACKGROUND WRITE COMMITTED ✓")}</strong>
        <span>{t("Later product read")}</span>
        <strong>GET /api/found-times</strong>
        <span>{t("Authenticated user → PostgreSQL → Product UI")}</span>
      </div>
    );
  if (kind === "complete")
    return (
      <div className="rj-transform">
        <strong>
          {t(t("FOUND TIMES · 0 →") + " ")}
          {slots.length}
        </strong>
        <span>{t("Current successful snapshot saved ✓")}</span>
        <small>{t("DEMO DATA · View times when ready")}</small>
      </div>
    );
  return (
    <>
      <strong>{t(kind === "saved" ? "WATCHER ALREADY SAVED ✓" : "BACKEND SCHEDULER")}</strong>
      <p>
        {c.licence} / {t(c.exam)} · {t(c.primary)} + {t(c.additional || "no extra location")}
      </p>
      <p>getActiveWatchersForPolling → runScheduler</p>
      <small>{t("Backend runtime owns this work. Browser is an observer.")}</small>
    </>
  );
}
