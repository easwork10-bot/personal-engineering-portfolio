import { useCopy } from "@/i18n/use-copy";
import { LocalizedLink } from "@/i18n/LocalizedLink";
import { bookingFixture } from "./tourShared";
import { SettingsView } from "./SettingsView";
import { type Dispatch } from "react";
import { OnboardingView, WatcherForm } from "./ProductForms";
import type { ProductTourState, TourAction } from "./productTourState";
export function ProductPrototype({
  state: s,
  dispatch,
}: {
  state: ProductTourState;
  dispatch: Dispatch<TourAction>;
}) {
  const t = useCopy();
  const busy = s.status === "running" || s.status === "paused";
  const run = () => dispatch({ type: "run", stage: s.stage });
  const nav = [
    ["overview", "Overview"],
    ["watchers", "Watchers"],
    ["times", "Times"],
    ["notifications", "Notifications"],
    ["bookings", "Bookings"],
    ["settings", "Settings"],
  ] as const;
  const canComplete =
    s.polls === 2 && s.deliveryResolved && s.bookingLoaded && s.settingsVisited && !s.complete;
  if (s.signedOut)
    return (
      <section className="pt-prototype">
        <div className="pt-view">
          <h2>{t("Signed out of the demo")}</h2>
          <p>
            {t(
              "App session revoked · app cookies cleared. Provider state is separate and preserved.",
            )}
          </p>
          <button onClick={() => dispatch({ type: "restoreDemo" })}>
            {t("Restore demo state")}
          </button>
          <small>{t("Portfolio-only reset; this does not restore a real revoked session.")}</small>
        </div>
      </section>
    );
  return (
    <section className="pt-prototype" aria-label={t("Product prototype")}>
      <header>
        <strong>
          SP<span>/</span>
        </strong>
        <small>{t("PRODUCT PROTOTYPE")}</small>
      </header>
      {s.identityVerified && (
        <nav aria-label={t("Product navigation")}>
          {nav.map(([id, label]) => (
            <button
              key={id}
              disabled={busy}
              aria-current={s.view === id ? "page" : undefined}
              onClick={() => dispatch({ type: "navigate", view: id })}
            >
              {t(label)}
              {id === "watchers" && s.hasWatcher ? " · 1" : ""}
              {id === "times" && s.polls > 0 ? ` · ${s.slots.length}` : ""}
              {id === "notifications" && s.notification ? " · 1" : ""}
            </button>
          ))}
        </nav>
      )}
      {s.view === "providerIdentity" && s.identityVerified ? (
        <div className="pt-view">
          <h2>{t("Connected and verified")}</h2>
          <StatusRails />
          <button
            className="sd-primary"
            onClick={() => dispatch({ type: "navigate", view: "overview" })}
          >
            {t("Continue to dashboard →")}
          </button>
        </div>
      ) : !s.identityVerified ||
        s.stage === "providerConnection" ||
        s.stage === "providerIdentity" ? (
        <OnboardingView state={s} dispatch={dispatch} />
      ) : s.view === "watcherCreation" ? (
        <WatcherForm
          initial={s.watcher}
          busy={busy}
          onSave={(watcher) => dispatch({ type: "run", stage: "watcherCreation", watcher })}
        />
      ) : (
        <div className="pt-view">
          {s.view === "overview" && (
            <>
              <p className="pt-eyebrow">{t("OVERVIEW")}</p>
              <h2>{t("Your monitoring, in one place.")}</h2>
              <StatusRails />
              <div className="pt-metrics">
                <p>
                  <strong>{s.hasWatcher ? 1 : 0}</strong>
                  {t("Active watchers")}
                </p>
                <p>
                  <strong>{s.slots.length}</strong>
                  {t("Found times")}
                </p>
              </div>
              {!s.hasWatcher ? (
                <button
                  className="sd-primary"
                  disabled={busy}
                  onClick={() => dispatch({ type: "run", stage: "dashboard" })}
                >
                  {t("Create watcher")}
                </button>
              ) : (
                <button
                  disabled={busy}
                  onClick={() => dispatch({ type: "navigate", view: "watchers" })}
                >
                  {t("View watcher")}
                </button>
              )}
            </>
          )}
          {s.view === "watchers" && (
            <>
              <p className="pt-eyebrow">{t("WATCHERS")}</p>
              <h2>{t(s.hasWatcher ? "Your search is monitoring." : "No watchers yet.")}</h2>
              {s.hasWatcher ? (
                <>
                  <div className="pt-watcher">
                    <strong>
                      {t(
                        [
                          ...new Set([s.watcher.primary, s.watcher.additional].filter(Boolean)),
                        ].join(" + "),
                      )}
                    </strong>
                    <p>
                      {t(s.watcher.exam)} / {s.watcher.licence}
                    </p>
                    <p>
                      {t(s.watcher.dateFrom)} → {t(s.watcher.dateTo)}
                      <br />
                      {t(s.watcher.timeFrom)}–{t(s.watcher.timeTo)}
                    </p>
                    <small>{t("MONITORING ✓ · CONFIGURATION SAVED")}</small>
                    <p>
                      {t("Notifications:")}{" "}
                      {t(
                        [s.watcher.email && t("Email"), s.watcher.inApp && t("In-app")]
                          .filter(Boolean)
                          .join(" + ") || t("Off"),
                      )}
                    </p>
                  </div>
                  <p>
                    {t(t("Active watchers: 1 · Found times:") + " ")}
                    {s.slots.length}
                    {t(". The next check waits for your action.")}
                  </p>
                  {s.polls > 0 && (
                    <>
                      <p>{t("Last successful check: just now · simulated")}</p>
                      <button
                        onClick={() => dispatch({ type: "navigate", view: "times" })}
                        disabled={busy}
                      >
                        {t("View times →")}
                      </button>
                    </>
                  )}
                  <p>
                    <small>
                      {t(
                        "DEMO CONTROL · advances a scheduled backend cycle. Monitoring does not require an open browser.",
                      )}
                    </small>
                  </p>
                  {s.polls < 2 && (
                    <button
                      className="sd-primary"
                      disabled={busy}
                      onClick={() =>
                        dispatch({
                          type: "run",
                          stage: s.polls === 0 ? "monitoring" : "availability",
                        })
                      }
                    >
                      {t("Simulate next check")}
                    </button>
                  )}
                </>
              ) : (
                <button
                  className="sd-primary"
                  disabled={busy}
                  onClick={() => dispatch({ type: "run", stage: "dashboard" })}
                >
                  {t("Create watcher")}
                </button>
              )}
            </>
          )}
          {s.view === "times" && (
            <>
              <p className="pt-eyebrow">{t("TIMES · DEMO DATA")}</p>
              <h2>{t("Current successful snapshot")}</h2>
              <p>
                {t(
                  s.polls
                    ? `Last successful check: demo cycle ${s.polls}`
                    : "No successful check yet.",
                )}
              </p>
              {s.slots.length ? (
                <ul className="pt-slots">
                  {s.slots.map((slot) => (
                    <li key={slot.location + slot.time}>
                      <span>
                        {slot.location}
                        <small>{t(slot.date)}</small>
                      </span>
                      <strong>{slot.time}</strong>
                      {s.added.some(
                        (a) => a.location === slot.location && a.time === slot.time,
                      ) && <b>{t("ADDED +1")}</b>}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>
                  {t("No matching demo slots. Adjust the fixture search after resetting the tour.")}
                </p>
              )}
              {s.polls === 1 && (
                <button
                  className="sd-primary"
                  disabled={busy}
                  onClick={() => dispatch({ type: "run", stage: "availability" })}
                >
                  {t("Simulate next check")}
                </button>
              )}
              {s.polls === 2 && (
                <div className="pt-diff">
                  <strong>{t("Gävle comparison")}</strong>
                  <p>
                    {s.slots
                      .filter((x) => x.location === "Gävle")
                      .map((slot) => (
                        <span key={slot.time}>
                          {slot.time} →{" "}
                          {t(
                            s.added.some(
                              (a) => a.time === slot.time && a.location === slot.location,
                            )
                              ? "ADDED"
                              : "unchanged",
                          )}
                          <br />
                        </span>
                      ))}
                  </p>
                  <small>
                    {t("UNCHANGED")}{" "}
                    {s.slots.filter((x) => x.location === "Gävle").length -
                      s.added.filter((x) => x.location === "Gävle").length}{" "}
                    {t(t("· ADDED") + " ")}
                    {s.added.filter((x) => x.location === "Gävle").length} {t("· REMOVED")}{" "}
                    {
                      s.previousSlots.filter(
                        (old) =>
                          old.location === "Gävle" &&
                          !s.slots.some(
                            (slot) =>
                              slot.location === old.location &&
                              slot.date === old.date &&
                              slot.time === old.time,
                          ),
                      ).length
                    }
                  </small>
                </div>
              )}
              {s.stage === "newTime" && (
                <button disabled={busy} className="sd-primary" onClick={run}>
                  {t(s.added.length ? "Deliver demo notification" : "Continue · no new times")}
                </button>
              )}
            </>
          )}
          {s.view === "notifications" && (
            <>
              <p className="pt-eyebrow">{t("NOTIFICATIONS")}</p>
              <button disabled={busy} onClick={() => dispatch({ type: "inspectSnapshot" })}>
                {t("Explore snapshot diff →")}
              </button>
              <h2>{t("Discovery and delivery.")}</h2>
              {s.notification ? (
                <article className="pt-notification">
                  <small>{t("NEW DRIVING-TEST TIME")}</small>
                  <h3>
                    {t(s.added[0]?.location)} · {t(s.added[0]?.time)}
                  </h3>
                  <p>{t("Just now · demo cycle 2")}</p>
                  <small>
                    {t(s.deliveryChannels?.email ? "Demo email accepted." : "Email disabled.")}{" "}
                    {t(
                      s.deliveryChannels?.inApp
                        ? "In-app enabled at delivery."
                        : "In-app disabled; showing durable event history.",
                    )}{" "}
                    {t("No real message was sent.")}
                  </small>
                </article>
              ) : (
                <p>{t("No new-time notification yet.")}</p>
              )}
              <p>
                {t(
                  "A found time is current state. A notification records discovery; delivery has its own retry state.",
                )}
              </p>
              <button
                disabled={busy}
                onClick={() => dispatch({ type: "navigate", view: "bookings" })}
              >
                {t("Open bookings")}
              </button>
            </>
          )}
          {s.view === "bookings" && (
            <>
              <p className="pt-eyebrow">{t("CURRENT BOOKINGS · DEMO DATA")}</p>
              <h2>{t("Current bookings")}</h2>
              {s.bookingLoaded && !(busy && s.operation === "bookings" && !s.replayOnly) ? (
                <article className="pt-booking">
                  <strong>
                    {t(bookingFixture.exam)} · {bookingFixture.location}
                  </strong>
                  <p>
                    {t(bookingFixture.dateLabel)} · {bookingFixture.time}
                  </p>
                  <p>{t("Booked · Last synced: simulated")}</p>
                  <small>{t("READ-ONLY PROVIDER SNAPSHOT")}</small>
                </article>
              ) : (
                <p role="status">{t("Loading saved state...")}</p>
              )}
              <p>
                {t("Opening Bookings reads saved application state. Trafikverket stays quiet.")}
              </p>
              <button
                disabled={busy || !s.bookingLoaded}
                onClick={() => dispatch({ type: "explainBookingSync" })}
              >
                {t("How is this kept current?")}
              </button>
              <p>
                {t(
                  "Watchers describe what to monitor. Bookings show the latest successful known provider booking state. They do not change your watcher preferences.",
                )}
              </p>
              <small>{t("No booking, cancellation or rescheduling actions.")}</small>
            </>
          )}
          {s.view === "settings" && <SettingsView state={s} dispatch={dispatch} />}
          {canComplete && (
            <button
              className="sd-primary"
              disabled={busy}
              onClick={() => dispatch({ type: "run", stage: "complete" })}
            >
              {t("Finish product tour")}
            </button>
          )}
        </div>
      )}
      {busy && (
        <p className="pt-busy">
          {t(s.status === "paused" ? "Paused" : "System processing")} · {t(s.steps[s.index]?.label)}
        </p>
      )}
      {s.complete && (
        <footer className="pt-complete">
          <h2>{t("Snabbprov Product Tour complete")}</h2>
          <p>
            {t(
              "You have followed the system from account creation to background monitoring and notification delivery.",
            )}
          </p>
          <dl className="pt-final-state">
            {[
              ["Account", s.verifiedEmail ? "VERIFIED" : "UNVERIFIED"],
              ["Provider", s.providerConnected ? "CONNECTED" : "MISSING"],
              ["Identity", s.identityVerified ? "VERIFIED" : "UNVERIFIED"],
              ["Watcher", s.hasWatcher ? "ACTIVE" : "NONE"],
              ["Availability", `${s.slots.length} CURRENT TIMES`],
              ["Notifications", `${s.notification ? 1 : 0} NEW-TIME EVENTS`],
              ["Bookings", s.bookingLoaded ? "SAVED SNAPSHOT" : "NOT READ"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{t(label)}</dt>
                <dd>{t(value)}</dd>
              </div>
            ))}
          </dl>
          <LocalizedLink to="/work">{t("Back to Work")}</LocalizedLink>
        </footer>
      )}
    </section>
  );
}
export function StatusRails() {
  const t = useCopy();
  return (
    <div className="pt-status-rails">
      <p>
        <small>{t("APP SESSION")}</small>
        <strong>{t("ACTIVE ✓")}</strong>
      </p>
      <p>
        <small>{t("PROVIDER SESSION")}</small>
        <strong>{t("ACTIVE ✓")}</strong>
      </p>
      <p>
        <small>{t("IDENTITY")}</small>
        <strong>{t("VERIFIED ✓")}</strong>
      </p>
    </div>
  );
}
