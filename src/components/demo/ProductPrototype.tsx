import { bookingFixture } from "./tourShared";
import { SettingsView } from "./SettingsView";
import { type Dispatch } from "react";
import { Link } from "@tanstack/react-router";
import { OnboardingView, WatcherForm } from "./ProductForms";
import type { ProductTourState, TourAction } from "./productTourState";
import type { ScenarioId } from "./scenario";
export function ProductPrototype({
  state: s,
  dispatch,
  onLab,
  onExplore,
}: {
  state: ProductTourState;
  dispatch: Dispatch<TourAction>;
  onLab: (id?: ScenarioId) => void;
  onExplore: () => void;
}) {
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
          <h2>Signed out of the demo</h2>
          <p>
            App session revoked · app cookies cleared. Provider state is separate and preserved.
          </p>
          <button onClick={() => dispatch({ type: "restoreDemo" })}>Restore demo state</button>
          <small>Portfolio-only reset; this does not restore a real revoked session.</small>
        </div>
      </section>
    );
  return (
    <section className="pt-prototype" aria-label="Product prototype">
      <header>
        <strong>
          SP<span>/</span>
        </strong>
        <small>PRODUCT PROTOTYPE</small>
      </header>
      {s.identityVerified && (
        <nav aria-label="Product navigation">
          {nav.map(([id, label]) => (
            <button
              key={id}
              disabled={busy}
              aria-current={s.view === id ? "page" : undefined}
              onClick={() => dispatch({ type: "navigate", view: id })}
            >
              {label}
              {id === "watchers" && s.hasWatcher ? " · 1" : ""}
              {id === "times" && s.polls > 0 ? ` · ${s.slots.length}` : ""}
              {id === "notifications" && s.notification ? " · 1" : ""}
            </button>
          ))}
        </nav>
      )}
      {s.view === "providerIdentity" && s.identityVerified ? (
        <div className="pt-view">
          <h2>Connected and verified</h2>
          <StatusRails />
          <button
            className="sd-primary"
            onClick={() => dispatch({ type: "navigate", view: "overview" })}
          >
            Continue to dashboard →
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
              <p className="pt-eyebrow">OVERVIEW</p>
              <h2>Your monitoring, in one place.</h2>
              <StatusRails />
              <div className="pt-metrics">
                <p>
                  <strong>{s.hasWatcher ? 1 : 0}</strong>Active watchers
                </p>
                <p>
                  <strong>{s.slots.length}</strong>Found times
                </p>
              </div>
              {!s.hasWatcher ? (
                <button
                  className="sd-primary"
                  disabled={busy}
                  onClick={() => dispatch({ type: "run", stage: "dashboard" })}
                >
                  Create watcher
                </button>
              ) : (
                <button
                  disabled={busy}
                  onClick={() => dispatch({ type: "navigate", view: "watchers" })}
                >
                  View watcher
                </button>
              )}
            </>
          )}
          {s.view === "watchers" && (
            <>
              <p className="pt-eyebrow">WATCHERS</p>
              <h2>{s.hasWatcher ? "Your search is monitoring." : "No watchers yet."}</h2>
              {s.hasWatcher ? (
                <>
                  <div className="pt-watcher">
                    <strong>
                      {[...new Set([s.watcher.primary, s.watcher.additional].filter(Boolean))].join(
                        " + ",
                      )}
                    </strong>
                    <p>
                      {s.watcher.exam} / {s.watcher.licence}
                    </p>
                    <p>
                      {s.watcher.dateFrom} → {s.watcher.dateTo}
                      <br />
                      {s.watcher.timeFrom}–{s.watcher.timeTo}
                    </p>
                    <small>MONITORING ✓ · CONFIGURATION SAVED</small>
                    <p>
                      Notifications:{" "}
                      {[s.watcher.email && "Email", s.watcher.inApp && "In-app"]
                        .filter(Boolean)
                        .join(" + ") || "Off"}
                    </p>
                  </div>
                  <p>
                    Active watchers: 1 · Found times: {s.slots.length}. The next check waits for
                    your action.
                  </p>
                  {s.polls > 0 && (
                    <>
                      <p>Last successful check: just now · simulated</p>
                      <button
                        onClick={() => dispatch({ type: "navigate", view: "times" })}
                        disabled={busy}
                      >
                        View times →
                      </button>
                    </>
                  )}
                  <p>
                    <small>
                      DEMO CONTROL · advances a scheduled backend cycle. Monitoring does not require
                      an open browser.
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
                      Simulate next check
                    </button>
                  )}
                  <button disabled={busy} onClick={() => onLab("429-protection")}>
                    Explore provider 429 →
                  </button>
                  <button disabled={busy} onClick={() => onLab("edit-during-poll")}>
                    Explore edit race condition →
                  </button>
                </>
              ) : (
                <button
                  className="sd-primary"
                  disabled={busy}
                  onClick={() => dispatch({ type: "run", stage: "dashboard" })}
                >
                  Create watcher
                </button>
              )}
            </>
          )}
          {s.view === "times" && (
            <>
              <p className="pt-eyebrow">TIMES · DEMO DATA</p>
              <h2>Current successful snapshot</h2>
              <p>
                {s.polls
                  ? `Last successful check: demo cycle ${s.polls}`
                  : "No successful check yet."}
              </p>
              {s.slots.length ? (
                <ul className="pt-slots">
                  {s.slots.map((slot) => (
                    <li key={slot.location + slot.time}>
                      <span>
                        {slot.location}
                        <small>{slot.date}</small>
                      </span>
                      <strong>{slot.time}</strong>
                      {s.added.some(
                        (a) => a.location === slot.location && a.time === slot.time,
                      ) && <b>ADDED +1</b>}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No matching demo slots. Adjust the fixture search after resetting the tour.</p>
              )}
              {s.polls === 1 && (
                <button
                  className="sd-primary"
                  disabled={busy}
                  onClick={() => dispatch({ type: "run", stage: "availability" })}
                >
                  Simulate next check
                </button>
              )}
              {s.polls === 2 && (
                <div className="pt-diff">
                  <strong>Gävle comparison</strong>
                  <p>
                    {s.slots
                      .filter((x) => x.location === "Gävle")
                      .map((slot) => (
                        <span key={slot.time}>
                          {slot.time} →{" "}
                          {s.added.some((a) => a.time === slot.time && a.location === slot.location)
                            ? "ADDED"
                            : "unchanged"}
                          <br />
                        </span>
                      ))}
                  </p>
                  <small>
                    UNCHANGED{" "}
                    {s.slots.filter((x) => x.location === "Gävle").length -
                      s.added.filter((x) => x.location === "Gävle").length}{" "}
                    · ADDED {s.added.filter((x) => x.location === "Gävle").length} · REMOVED{" "}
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
                  {s.added.length ? "Deliver demo notification" : "Continue · no new times"}
                </button>
              )}
              <button disabled={busy} onClick={() => onLab("user-scoped-availability")}>
                Explore user-scoped availability →
              </button>
            </>
          )}
          {s.view === "notifications" && (
            <>
              <p className="pt-eyebrow">NOTIFICATIONS</p>
              <button disabled={busy} onClick={() => onLab("new-slot-found")}>
                Explore snapshot diff →
              </button>
              <h2>Discovery and delivery.</h2>
              {s.notification ? (
                <article className="pt-notification">
                  <small>NEW DRIVING-TEST TIME</small>
                  <h3>
                    {s.added[0]?.location} · {s.added[0]?.time}
                  </h3>
                  <p>Just now · demo cycle 2</p>
                  <small>
                    {s.deliveryChannels?.email ? "Demo email accepted." : "Email disabled."}{" "}
                    {s.deliveryChannels?.inApp
                      ? "In-app enabled at delivery."
                      : "In-app disabled; showing durable event history."}{" "}
                    No real message was sent.
                  </small>
                </article>
              ) : (
                <p>No new-time notification yet.</p>
              )}
              <p>
                A found time is current state. A notification records discovery; delivery has its
                own retry state.
              </p>
              <button
                disabled={busy}
                onClick={() => dispatch({ type: "navigate", view: "bookings" })}
              >
                Open bookings
              </button>
            </>
          )}
          {s.view === "bookings" && (
            <>
              <p className="pt-eyebrow">CURRENT BOOKINGS · DEMO DATA</p>
              <h2>Current bookings</h2>
              {s.bookingLoaded && !(busy && s.operation === "bookings" && !s.replayOnly) ? (
                <article className="pt-booking">
                  <strong>
                    {bookingFixture.exam} · {bookingFixture.location}
                  </strong>
                  <p>
                    {bookingFixture.dateLabel} · {bookingFixture.time}
                  </p>
                  <p>Booked · Last synced: simulated</p>
                  <small>READ-ONLY PROVIDER SNAPSHOT</small>
                </article>
              ) : (
                <p role="status">Loading saved state...</p>
              )}
              <p>Opening Bookings reads saved application state. Trafikverket stays quiet.</p>
              <button
                disabled={busy || !s.bookingLoaded}
                onClick={() => dispatch({ type: "explainBookingSync" })}
              >
                How is this kept current?
              </button>
              <p>
                Watchers describe what to monitor. Bookings show the latest successful known
                provider booking state. They do not change your watcher preferences.
              </p>
              <small>No booking, cancellation or rescheduling actions.</small>
            </>
          )}
          {s.view === "settings" && (
            <SettingsView
              state={s}
              dispatch={dispatch}
              onSessionLab={() => onLab("session-expired")}
            />
          )}
          {canComplete && (
            <button
              className="sd-primary"
              disabled={busy}
              onClick={() => dispatch({ type: "run", stage: "complete" })}
            >
              Finish product tour
            </button>
          )}
        </div>
      )}
      {busy && (
        <p className="pt-busy">
          {s.status === "paused" ? "Paused" : "System processing"} · {s.steps[s.index]?.label}
        </p>
      )}
      {s.complete && (
        <footer className="pt-complete">
          <h2>Snabbprov Product Tour complete</h2>
          <p>
            You have followed the system from account creation to background monitoring and
            notification delivery.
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
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p>
            Engineering Labs tests failure, concurrency and edge cases. Explore System lets you
            inspect the architecture without running a scenario.
          </p>
          <button onClick={() => onLab()}>Explore Engineering Labs</button>
          <button onClick={onExplore}>Explore System</button>
          <Link to="/work">Back to Work</Link>
        </footer>
      )}
    </section>
  );
}
export function StatusRails() {
  return (
    <div className="pt-status-rails">
      <p>
        <small>APP SESSION</small>
        <strong>ACTIVE ✓</strong>
      </p>
      <p>
        <small>PROVIDER SESSION</small>
        <strong>ACTIVE ✓</strong>
      </p>
      <p>
        <small>IDENTITY</small>
        <strong>VERIFIED ✓</strong>
      </p>
    </div>
  );
}
