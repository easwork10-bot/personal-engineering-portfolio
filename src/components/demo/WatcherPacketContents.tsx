import { useCopy } from "@/i18n/use-copy";
import type { WatcherConfig } from "./productTourState";
export function FormAssembly({ config: c }: { config: WatcherConfig }) {
  const t = useCopy();
  return (
    <dl className="rj-fields">
      {[
        ["licenceId", c.licence],
        ["examinationTypeId", c.exam],
        ["cityid", c.primary],
        ["searchParams.nearbyLocationIds", c.additional || "None"],
        [
          "notificationPreferences",
          [c.email && "Email", c.inApp && "In-app"].filter(Boolean).join(" + ") || "Off",
        ],
      ].map(([field, value]) => (
        <div key={field}>
          <dt>{t(field)}</dt>
          <dd>
            {t(value)} {t("→ configuration")}
          </dd>
        </div>
      ))}
    </dl>
  );
}
export function WatcherPacketContents({
  kind,
  config: c,
}: {
  kind: string;
  config: WatcherConfig;
}) {
  const t = useCopy();
  const availability = {
    dateRanges: [{ from: c.dateFrom, to: c.dateTo }],
    timeWindows: [{ start: c.timeFrom, end: c.timeTo }],
    weekdays: c.weekdays,
    excludedDates: c.excluded
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean),
    minimumDaysAhead: c.minDays,
  };
  if (kind === "availability")
    return (
      <>
        <strong>{t("AVAILABILITY RULES")}</strong>
        <pre>
          {t(
            Object.entries(availability)
              .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
              .join("\n\n"),
          )}
        </pre>
        <small>
          {t("Day labels shown for readability; backend uses canonical weekday values.")}
        </small>
      </>
    );
  if (kind === "request" || kind === "config")
    return (
      <>
        {kind === "request" && <strong>POST /api/watchers</strong>}
        <FormAssembly config={c} />
        <p>
          {t("availability: structured rules")}
          <br />
          {t("searchParams: provider options + nearbyLocationIds")}
        </p>
        <small>
          {t(
            "Provider IDs represented by labels · illustrative fixture, no live lookup. No owner or SSN in the request.",
          )}
        </small>
      </>
    );
  if (kind === "owner")
    return (
      <div className="rj-transform">
        <strong>{t("APP SESSION ACTIVE ✓")}</strong>
        <span>↓ req.user.userId</span>
        <strong>{t("WATCHER OWNER")}</strong>
        <small>{t("Verified email + provider session + profile identity required")}</small>
      </div>
    );
  if (kind === "schema")
    return (
      <dl className="rj-fields">
        <div>
          <dt>licenceId / examinationTypeId / cityid</dt>
          <dd>{t("Positive integer ✓")}</dd>
        </div>
        <div>
          <dt>availability / searchParams</dt>
          <dd>{t("Object shape ✓ · domain checks follow")}</dd>
        </div>
        <div>
          <dt>notificationPreferences</dt>
          <dd>{t("Expected preferences shape ✓")}</dd>
        </div>
      </dl>
    );
  if (kind === "domain")
    return (
      <>
        <strong>{t("VALID JSON → VALID SEARCH INTENT")}</strong>
        <p>getSearchInformationResult → validateWatcherAgainstSearchInfo</p>
        <FormAssembly config={c} />
        <strong>{t("Provider fixture permits search ✓")}</strong>
        <small>
          {t(
            "Real source checks live metadata, options and booking hindrances. Demo makes no provider request.",
          )}
        </small>
      </>
    );
  if (kind === "duplicate")
    return (
      <>
        <strong>{t("NO EXACT DUPLICATE ✓")}</strong>
        <p>{t("Potential overlap: none · first watcher")}</p>
        <details>
          <summary>{t("Duplicate versus overlap")}</summary>
          <p>
            {t(
              "Identical search: 409 WATCHER_DUPLICATE. Proven partial overlap: 409 WATCHER_OVERLAP unless explicitly confirmed with allowOverlap. That confirmation is request-only.",
            )}
          </p>
        </details>
      </>
    );
  if (kind === "model" || kind === "database")
    return (
      <>
        <strong>{t(kind === "database" ? "PARAMETERIZED WRITE" : "DURABLE WATCHER")}</strong>
        <dl className="rj-fields">
          <div>
            <dt>user_id</dt>
            <dd>{t("Authenticated owner")}</dd>
          </div>
          <div>
            <dt>is_active</dt>
            <dd>true</dd>
          </div>
          <div>
            <dt>snapshot_revision</dt>
            <dd>0</dd>
          </div>
          <div>
            <dt>snapshot_rebaseline_pending</dt>
            <dd>false</dd>
          </div>
        </dl>
        <p>{t("watchers + watcher_effectiveness baseline → saved ✓")}</p>
        <small>
          {t(
            "Search, availability, preferences and metadata persisted. Values and SQL remain separate.",
          )}
        </small>
      </>
    );
  if (kind === "response")
    return (
      <>
        <strong>200 OK</strong>
        <pre>{"{ success: true, data: [public watcher] }"}</pre>
        <p>PostgreSQL → service → controller → Express → Next.js → React</p>
        <small>{t("Response shape shown schematically; no invented resource ID.")}</small>
      </>
    );
  if (kind === "complete")
    return (
      <div className="rj-transform">
        <strong>{t("ACTIVE WATCHERS · 0 → 1")}</strong>
        <span>
          {t(c.primary)}
          {t(c.additional ? ` + ${c.additional}` : "")}
        </span>
        <strong>{t("MONITORING ✓")}</strong>
        <span>{t("FOUND TIMES · 0")}</span>
        <small>{t("Simulate next check when ready · no polling has started")}</small>
      </div>
    );
  return (
    <>
      <strong>{t("FORM → WATCHER CONFIGURATION")}</strong>
      <FormAssembly config={c} />
      <p>{t("Dates + time windows + weekdays → availability rules")}</p>
    </>
  );
}
