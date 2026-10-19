import { useState, type Dispatch } from "react";
import type { ProductTourState, TourAction } from "./productTourState";
export function SettingsView({
  state: s,
  dispatch,
  onSessionLab,
}: {
  state: ProductTourState;
  dispatch: Dispatch<TourAction>;
  onSessionLab?: () => void;
}) {
  const [tab, setTab] = useState("Profile");
  const [confirm, setConfirm] = useState(false);
  const busy = s.status === "running" || s.status === "paused";
  const run = (action: "session" | "refresh" | "password" | "reconnect" | "logout") =>
    dispatch({ type: "settingsAction", action });
  return (
    <>
      <p className="pt-eyebrow">SETTINGS · SIMULATED STATE</p>
      <h2>Profile & security</h2>
      <nav aria-label="Settings sections">
        {["Profile", "Security", "Notifications", "Trafikverket", "Account"].map((t) => (
          <button
            key={t}
            disabled={busy}
            aria-pressed={tab === t}
            onClick={() => {
              setTab(t);
              setConfirm(false);
            }}
          >
            {t}
          </button>
        ))}
      </nav>
      <p>
        Account active · Email {s.verifiedEmail ? "verified" : "unverified"} · Watcher{" "}
        {s.hasWatcher ? "monitoring" : "not created"}
      </p>
      {tab === "Trafikverket" && onSessionLab && (
        <button disabled={busy} onClick={onSessionLab}>
          Explore session expiry →
        </button>
      )}
      {tab === "Profile" && (
        <>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.currentTarget);
              dispatch({
                type: "settingsAction",
                action: "profile",
                draft: {
                  firstName: String(d.get("first")).trim(),
                  lastName: String(d.get("last")).trim(),
                },
              });
            }}
          >
            <fieldset disabled={busy}>
              <label>
                First name
                <input name="first" defaultValue={s.account.firstName} required maxLength={80} />
              </label>
              <label>
                Last name
                <input name="last" defaultValue={s.account.lastName} required maxLength={80} />
              </label>
              <button>Save profile</button>
            </fieldset>
          </form>
          <p>
            Login email: {s.account.email}
            <br />
            Personal identity: Saved securely ✓
          </p>
          <details>
            <summary>Email and identity changes</summary>
            <p>
              Login and notification email have separate request/confirm flows with current-password
              verification and a code sent to the new address. This tour keeps the fictional
              addresses fixed.
            </p>
            <p>
              Changing canonical identity resets verification and invalidates provider availability
              and booking context. The backend immediately tries verification against the existing
              provider session; success may restore VERIFIED. No identity value is displayed here.
            </p>
          </details>
        </>
      )}
      {tab === "Security" && (
        <>
          <div className="pt-status-rails">
            <p>
              <small>APP SESSION</small>
              <strong>ACTIVE ✓</strong>
            </p>
            <p>
              <small>TRAFIKVERKET SESSION</small>
              <strong>{s.providerConnected ? "ACTIVE ✓" : "MISSING"}</strong>
            </p>
            <p>
              <small>IDENTITY</small>
              <strong>{s.identityVerified ? "VERIFIED ✓" : "UNVERIFIED"}</strong>
            </p>
          </div>
          <button disabled={busy} onClick={() => run("session")}>
            Inspect app session
          </button>
          <button disabled={busy} onClick={() => run("refresh")}>
            Simulate access expiry
          </button>
          <details>
            <summary>Change password</summary>
            <p>
              Current password: supplied by simulation
              <br />
              New password: supplied by simulation
            </p>
            <p>
              No secret input is collected. This illustrates verifying the current password,
              replacing it securely, revoking prior app sessions and issuing a fresh session.
            </p>
            <button disabled={busy} onClick={() => run("password")}>
              Simulate password change
            </button>
            <p>Completed demo changes: {s.passwordChanges}</p>
          </details>
        </>
      )}
      {tab === "Notifications" && (
        <>
          <p>
            Selected watcher · {s.watcher.primary} · {s.watcher.licence}
          </p>
          <form
            key={`${s.watcher.email}-${s.watcher.inApp}-${JSON.stringify(s.quietHours)}`}
            onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.currentTarget);
              dispatch({
                type: "settingsAction",
                action: "notifications",
                draft: {
                  email: d.has("email"),
                  inApp: d.has("inApp"),
                  quietHours: d.has("quiet")
                    ? { start: String(d.get("start")), end: String(d.get("end")) }
                    : null,
                },
              });
            }}
          >
            <fieldset disabled={busy || !s.hasWatcher}>
              <label className="pt-check">
                <input type="checkbox" name="email" defaultChecked={s.watcher.email} />
                Email
              </label>
              <label className="pt-check">
                <input type="checkbox" name="inApp" defaultChecked={s.watcher.inApp} />
                In-app
              </label>
              <label className="pt-check">
                <input type="checkbox" name="quiet" defaultChecked={!!s.quietHours} />
                Email quiet hours · Europe/Stockholm
              </label>
              <label>
                Quiet hours start
                <input
                  type="time"
                  name="start"
                  defaultValue={s.quietHours?.start ?? "22:00"}
                  required
                />
              </label>
              <label>
                Quiet hours end
                <input
                  type="time"
                  name="end"
                  defaultValue={s.quietHours?.end ?? "07:00"}
                  required
                />
              </label>
              <button>Save notification preferences</button>
            </fieldset>
          </form>
          {!s.hasWatcher && <p>Create a watcher before editing its preferences.</p>}
          {s.error && <p role="alert">{s.error}</p>}
          <p>
            Preference: should this channel be used? Delivery: was a particular notification queued,
            sent or retried? Saving preferences does not rewrite earlier delivery history.
          </p>
        </>
      )}
      {tab === "Trafikverket" && (
        <>
          <p>
            Connection: Connected ✓<br />
            Session: ACTIVE
            <br />
            Identity: VERIFIED
            <br />
            Last health state: ACTIVE · simulated
          </p>
          <details>
            <summary>Reconnect</summary>
            <p>
              A healthy session normally blocks a new QR attempt. This demo illustrates an
              explicitly authorized replacement after an identity change or mismatch. Existing
              durable state survives until successful replacement.
            </p>
            <button disabled={busy} onClick={() => run("reconnect")}>
              Simulate authorized reconnect
            </button>
          </details>
          <details>
            <summary>View session model</summary>
            <p>GET /api/traffic/session-status</p>
            <dl>
              {Object.entries({
                ACTIVE: "Provider session can be used.",
                EXPIRED: "Provider no longer authorizes the session.",
                MISSING: "No stored provider session.",
                BLOCKED: "Provider protection, CAPTCHA or rate-related restriction.",
                UNAVAILABLE: "Network/server failure; not evidence of logout.",
                UNKNOWN: "Insufficient information to classify confidently.",
              }).map(([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p>An ACTIVE session can have a MISMATCH identity. That is different from EXPIRED.</p>
          </details>
        </>
      )}
      {tab === "Account" && (
        <>
          <p>Verified fictional account. All changes stay in this tour.</p>
          {!confirm ? (
            <button disabled={busy} onClick={() => setConfirm(true)}>
              Sign out of demo
            </button>
          ) : (
            <div>
              <p>End the simulated app session? You can restore this demo afterward.</p>
              <button disabled={busy} onClick={() => run("logout")}>
                Confirm demo sign out
              </button>
              <button disabled={busy} onClick={() => setConfirm(false)}>
                Keep exploring
              </button>
            </div>
          )}
          <details>
            <summary>Other supported account controls</summary>
            <p>
              The source supports revoking other/all app sessions and deleting your account.
              Deletion requires the current password and an explicit confirmation phrase; the final
              administrator is protected. These destructive actions are documented here, not
              executed by this tour.
            </p>
          </details>
        </>
      )}
      {s.operation === "settings" && s.status === "complete" && s.settingsAction !== "overview" && (
        <p role="status">Demo action completed ✓</p>
      )}
    </>
  );
}
