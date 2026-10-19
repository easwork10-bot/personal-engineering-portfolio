import type { WatcherConfig } from "./productTourState";
export function FormAssembly({ config: c }: { config: WatcherConfig }) {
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
          <dt>{field}</dt>
          <dd>{value} → configuration</dd>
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
        <strong>AVAILABILITY RULES</strong>
        <pre>
          {Object.entries(availability)
            .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
            .join("\n\n")}
        </pre>
        <small>Day labels shown for readability; backend uses canonical weekday values.</small>
      </>
    );
  if (kind === "request" || kind === "config")
    return (
      <>
        {kind === "request" && <strong>POST /api/watchers</strong>}
        <FormAssembly config={c} />
        <p>
          availability: structured rules
          <br />
          searchParams: provider options + nearbyLocationIds
        </p>
        <small>
          Provider IDs represented by labels · illustrative fixture, no live lookup. No owner or SSN
          in the request.
        </small>
      </>
    );
  if (kind === "owner")
    return (
      <div className="rj-transform">
        <strong>APP SESSION ACTIVE ✓</strong>
        <span>↓ req.user.userId</span>
        <strong>WATCHER OWNER</strong>
        <small>Verified email + provider session + profile identity required</small>
      </div>
    );
  if (kind === "schema")
    return (
      <dl className="rj-fields">
        <div>
          <dt>licenceId / examinationTypeId / cityid</dt>
          <dd>Positive integer ✓</dd>
        </div>
        <div>
          <dt>availability / searchParams</dt>
          <dd>Object shape ✓ · domain checks follow</dd>
        </div>
        <div>
          <dt>notificationPreferences</dt>
          <dd>Expected preferences shape ✓</dd>
        </div>
      </dl>
    );
  if (kind === "domain")
    return (
      <>
        <strong>VALID JSON → VALID SEARCH INTENT</strong>
        <p>getSearchInformationResult → validateWatcherAgainstSearchInfo</p>
        <FormAssembly config={c} />
        <strong>Provider fixture permits search ✓</strong>
        <small>
          Real source checks live metadata, options and booking hindrances. Demo makes no provider
          request.
        </small>
      </>
    );
  if (kind === "duplicate")
    return (
      <>
        <strong>NO EXACT DUPLICATE ✓</strong>
        <p>Potential overlap: none · first watcher</p>
        <details>
          <summary>Duplicate versus overlap</summary>
          <p>
            Identical search: 409 WATCHER_DUPLICATE. Proven partial overlap: 409 WATCHER_OVERLAP
            unless explicitly confirmed with allowOverlap. That confirmation is request-only.
          </p>
        </details>
      </>
    );
  if (kind === "model" || kind === "database")
    return (
      <>
        <strong>{kind === "database" ? "PARAMETERIZED WRITE" : "DURABLE WATCHER"}</strong>
        <dl className="rj-fields">
          <div>
            <dt>user_id</dt>
            <dd>Authenticated owner</dd>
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
        <p>watchers + watcher_effectiveness baseline → saved ✓</p>
        <small>
          Search, availability, preferences and metadata persisted. Values and SQL remain separate.
        </small>
      </>
    );
  if (kind === "response")
    return (
      <>
        <strong>200 OK</strong>
        <pre>{"{ success: true, data: [public watcher] }"}</pre>
        <p>PostgreSQL → service → controller → Express → Next.js → React</p>
        <small>Response shape shown schematically; no invented resource ID.</small>
      </>
    );
  if (kind === "complete")
    return (
      <div className="rj-transform">
        <strong>ACTIVE WATCHERS · 0 → 1</strong>
        <span>
          {c.primary}
          {c.additional ? ` + ${c.additional}` : ""}
        </span>
        <strong>MONITORING ✓</strong>
        <span>FOUND TIMES · 0</span>
        <small>Simulate next check when ready · no polling has started</small>
      </div>
    );
  return (
    <>
      <strong>FORM → WATCHER CONFIGURATION</strong>
      <FormAssembly config={c} />
      <p>Dates + time windows + weekdays → availability rules</p>
    </>
  );
}
