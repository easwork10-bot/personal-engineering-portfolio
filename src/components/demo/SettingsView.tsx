import { useCopy } from "@/i18n/use-copy";
import { useState, type Dispatch } from "react";
import type { ProductTourState, TourAction } from "./productTourState";
export function SettingsView({
  state: s,
  dispatch,
}: {
  state: ProductTourState;
  dispatch: Dispatch<TourAction>;
}) {
  const t = useCopy();
  const [tab, setTab] = useState("Profile");
  const [confirm, setConfirm] = useState(false);
  const busy = s.status === "running" || s.status === "paused";
  const run = (action: "session" | "refresh" | "password" | "reconnect" | "logout") =>
    dispatch({ type: "settingsAction", action });
  return (
    <>
      <p className="pt-eyebrow">{t("SETTINGS · SIMULATED STATE")}</p>
      <h2>{t("Profile & security")}</h2>
      <nav aria-label={t("Settings sections")}>
        {["Profile", "Security", "Notifications", "Trafikverket", "Account"].map((name) => (
          <button
            key={name}
            disabled={busy}
            aria-pressed={tab === name}
            onClick={() => {
              setTab(name);
              setConfirm(false);
            }}
          >
            {t(name)}
          </button>
        ))}
      </nav>
      <p>
        {t(t("Account active · Email") + " ")}
        {t(s.verifiedEmail ? "verified" : "unverified")} {t("· Watcher")}{" "}
        {t(s.hasWatcher ? "monitoring" : "not created")}
      </p>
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
                {t("First name")}
                <input name="first" defaultValue={s.account.firstName} required maxLength={80} />
              </label>
              <label>
                {t("Last name")}
                <input name="last" defaultValue={s.account.lastName} required maxLength={80} />
              </label>
              <button>{t("Save profile")}</button>
            </fieldset>
          </form>
          <p>
            {t(t("Login email:") + " ")}
            {s.account.email}
            <br />
            {t("Personal identity: Saved securely ✓")}
          </p>
          <details>
            <summary>{t("Email and identity changes")}</summary>
            <p>
              {t(
                "Login and notification email have separate request/confirm flows with current-password verification and a code sent to the new address. This tour keeps the fictional addresses fixed.",
              )}
            </p>
            <p>
              {t(
                "Changing canonical identity resets verification and invalidates provider availability and booking context. The backend immediately tries verification against the existing provider session; success may restore VERIFIED. No identity value is displayed here.",
              )}
            </p>
          </details>
        </>
      )}
      {tab === "Security" && (
        <>
          <div className="pt-status-rails">
            <p>
              <small>{t("APP SESSION")}</small>
              <strong>{t("ACTIVE ✓")}</strong>
            </p>
            <p>
              <small>{t("TRAFIKVERKET SESSION")}</small>
              <strong>{t(s.providerConnected ? "ACTIVE ✓" : "MISSING")}</strong>
            </p>
            <p>
              <small>{t("IDENTITY")}</small>
              <strong>{t(s.identityVerified ? "VERIFIED ✓" : "UNVERIFIED")}</strong>
            </p>
          </div>
          <button disabled={busy} onClick={() => run("session")}>
            {t("Inspect app session")}
          </button>
          <button disabled={busy} onClick={() => run("refresh")}>
            {t("Simulate access expiry")}
          </button>
          <details>
            <summary>{t("Change password")}</summary>
            <p>
              {t("Current password: supplied by simulation")}
              <br />
              {t("New password: supplied by simulation")}
            </p>
            <p>
              {t(
                "No secret input is collected. This illustrates verifying the current password, replacing it securely, revoking prior app sessions and issuing a fresh session.",
              )}
            </p>
            <button disabled={busy} onClick={() => run("password")}>
              {t("Simulate password change")}
            </button>
            <p>
              {t(t("Completed demo changes:") + " ")}
              {s.passwordChanges}
            </p>
          </details>
        </>
      )}
      {tab === "Notifications" && (
        <>
          <p>
            {t(t("Selected watcher ·") + " ")}
            {t(s.watcher.primary)} · {s.watcher.licence}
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
                {t("Email")}
              </label>
              <label className="pt-check">
                <input type="checkbox" name="inApp" defaultChecked={s.watcher.inApp} />
                {t("In-app")}
              </label>
              <label className="pt-check">
                <input type="checkbox" name="quiet" defaultChecked={!!s.quietHours} />
                {t("Email quiet hours · Europe/Stockholm")}
              </label>
              <label>
                {t("Quiet hours start")}
                <input
                  type="time"
                  name="start"
                  defaultValue={s.quietHours?.start ?? "22:00"}
                  required
                />
              </label>
              <label>
                {t("Quiet hours end")}
                <input
                  type="time"
                  name="end"
                  defaultValue={s.quietHours?.end ?? "07:00"}
                  required
                />
              </label>
              <button>{t("Save notification preferences")}</button>
            </fieldset>
          </form>
          {!s.hasWatcher && <p>{t("Create a watcher before editing its preferences.")}</p>}
          {s.error && <p role="alert">{t(s.error)}</p>}
          <p>
            {t(
              "Preference: should this channel be used? Delivery: was a particular notification queued, sent or retried? Saving preferences does not rewrite earlier delivery history.",
            )}
          </p>
        </>
      )}
      {tab === "Trafikverket" && (
        <>
          <p>
            {t("Connection: Connected ✓")}
            <br />
            {t("Session: ACTIVE")}
            <br />
            {t("Identity: VERIFIED")}
            <br />
            {t("Last health state: ACTIVE · simulated")}
          </p>
          <details>
            <summary>{t("Reconnect")}</summary>
            <p>
              {t(
                "A healthy session normally blocks a new QR attempt. This demo illustrates an explicitly authorized replacement after an identity change or mismatch. Existing durable state survives until successful replacement.",
              )}
            </p>
            <button disabled={busy} onClick={() => run("reconnect")}>
              {t("Simulate authorized reconnect")}
            </button>
          </details>
          <details>
            <summary>{t("View session model")}</summary>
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
                  <dt>{t(key)}</dt>
                  <dd>{t(value)}</dd>
                </div>
              ))}
            </dl>
            <p>
              {t("An ACTIVE session can have a MISMATCH identity. That is different from EXPIRED.")}
            </p>
          </details>
        </>
      )}
      {tab === "Account" && (
        <>
          <p>{t("Verified fictional account. All changes stay in this tour.")}</p>
          {!confirm ? (
            <button disabled={busy} onClick={() => setConfirm(true)}>
              {t("Sign out of demo")}
            </button>
          ) : (
            <div>
              <p>{t("End the simulated app session? You can restore this demo afterward.")}</p>
              <button disabled={busy} onClick={() => run("logout")}>
                {t("Confirm demo sign out")}
              </button>
              <button disabled={busy} onClick={() => setConfirm(false)}>
                {t("Keep exploring")}
              </button>
            </div>
          )}
          <details>
            <summary>{t("Other supported account controls")}</summary>
            <p>
              {t(
                "The source supports revoking other/all app sessions and deleting your account. Deletion requires the current password and an explicit confirmation phrase; the final administrator is protected. These destructive actions are documented here, not executed by this tour.",
              )}
            </p>
          </details>
        </>
      )}
      {s.operation === "settings" && s.status === "complete" && s.settingsAction !== "overview" && (
        <p role="status">{t("Demo action completed ✓")}</p>
      )}
    </>
  );
}
