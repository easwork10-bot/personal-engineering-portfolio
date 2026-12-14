import { useEffect, useState, type Dispatch } from "react";
import { localizedPath } from "@/i18n/locale";
import { useCopy, useLocale } from "@/i18n/use-copy";
import type { ProductTourState, TourAction, WatcherConfig } from "./productTourState";

export function OnboardingView({
  state: s,
  dispatch,
}: {
  state: ProductTourState;
  dispatch: Dispatch<TourAction>;
}) {
  const t = useCopy();
  const qrDemoPath = localizedPath("/work/snabbprov/demo/qr", useLocale());
  const busy = s.status === "running" || s.status === "paused";
  const run = () => dispatch({ type: "run", stage: s.stage });
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (s.stage === "account" && data.get("password") !== data.get("confirmation")) {
      dispatch({ type: "error", message: "Passwords must match." });
      return;
    }
    if (s.stage === "emailVerification" && data.get("code") !== "123456") {
      dispatch({ type: "error", message: "Use the demo code 123456." });
      return;
    }
    if (s.stage === "account") {
      dispatch({
        type: "run",
        stage: "account",
        account: {
          firstName: String(data.get("first")),
          lastName: String(data.get("last")),
          email: String(data.get("email")),
        },
      });
    } else run();
  };
  const qr =
    s.steps
      .slice(0, s.index + 1)
      .filter((step) => step.token.startsWith("QR 0"))
      .at(-1)?.token ?? "QR 01";
  const [qrMarkup, setQrMarkup] = useState<string | null>(null);
  useEffect(() => {
    if (s.stage !== "providerConnection") return;
    let cancelled = false;
    const destination = `${window.location.origin}${qrDemoPath}`;
    void import("qrcode")
      .then(({ default: qrCode }) =>
        qrCode.toString(destination, {
          type: "svg",
          margin: 1,
          color: { dark: "#111111", light: "#ffffff" },
        }),
      )
      .then((svg) => {
        if (!cancelled) setQrMarkup(svg);
      })
      .catch(() => {
        if (!cancelled) setQrMarkup("");
      });
    return () => {
      cancelled = true;
    };
  }, [s.stage, qrDemoPath]);
  return (
    <div className="pt-view">
      <p className="pt-eyebrow">{t("ONBOARDING · DEMO PROFILE")}</p>
      {s.stage === "account" && (
        <>
          <h2>{t("Create account")}</h2>
          <p>{t("Use the prefilled fictional profile. Don’t enter real credentials.")}</p>
          <form className="pt-account-form" onSubmit={submit}>
            <fieldset disabled={busy}>
              <label>
                {t("First name")}
                <input name="first" defaultValue="Demo" required maxLength={40} />
              </label>
              <label>
                {t("Last name")}
                <input name="last" defaultValue="Visitor" required maxLength={40} />
              </label>
              <label>
                {t("Email")}
                <input name="email" type="email" value="demo@snabbprov.example" readOnly />
              </label>
              <label>
                {t("Password")}
                <input
                  name="password"
                  type="password"
                  defaultValue="Demo-only-123!"
                  minLength={8}
                  required
                  autoComplete="off"
                />
              </label>
              <label>
                {t("Confirm password")}
                <input
                  name="confirmation"
                  type="password"
                  defaultValue="Demo-only-123!"
                  minLength={8}
                  required
                  autoComplete="off"
                />
              </label>
              <label className="pt-check">
                <input name="terms" type="checkbox" defaultChecked required />
                {t("Accept illustrative demo terms")}
              </label>
              <small>{t("No account is created and no credentials leave this page.")}</small>
              <button className="sd-primary">{t("Create account")}</button>
            </fieldset>
          </form>
        </>
      )}
      {s.stage === "emailVerification" && (
        <>
          <h2>{t("Verify email")}</h2>
          <p>{s.account.email}</p>
          <form onSubmit={submit}>
            <fieldset disabled={busy}>
              <label>
                {t("Six-digit verification code")}
                <input
                  className="pt-code"
                  name="code"
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  defaultValue="123456"
                  required
                  autoComplete="off"
                />
              </label>
              <small>{t("Demo code: 123456 · no email is sent.")}</small>
              <button className="sd-primary">{t("Verify")}</button>
            </fieldset>
          </form>
          <details>
            <summary>{t("Verification delivery")}</summary>
            <p>
              {t(
                "The source rate-limits confirmation and resend together. Resend invalidates older codes; this demo uses a fixed code and sends no email.",
              )}
            </p>
          </details>
        </>
      )}
      {s.stage === "identity" && (
        <>
          <h2>{t("Save identity")}</h2>
          <p>
            {t(
              "Add the identity that will later be checked against Trafikverket. Use the fictional demo value only.",
            )}
          </p>
          <form onSubmit={submit}>
            <fieldset disabled={busy}>
              <label>
                {t("Personal identity number")}
                <input
                  name="ssn"
                  type="password"
                  value="000001010000"
                  inputMode="numeric"
                  pattern="[0-9]{12}"
                  maxLength={12}
                  required
                  readOnly
                />
              </label>
              <small>{t("SIMULATED IDENTITY DATA · fixed fictional 12-digit value.")}</small>
              <button className="sd-primary">{t("Save securely")}</button>
            </fieldset>
          </form>
        </>
      )}
      {s.stage === "providerConnection" && (
        <>
          <h2>{t("Connect Trafikverket")}</h2>
          <p>{t("A healthy provider session is required for monitoring availability.")}</p>
          <p>{t("Identity saved securely ✓ · Verification pending Trafikverket connection")}</p>
          {!busy ? (
            <button className="sd-primary" onClick={run}>
              {t("Connect with BankID")}
            </button>
          ) : (
            <div className="pt-qr">
              {qrMarkup ? (
                <a
                  className="pt-qr-code"
                  href={qrDemoPath}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t("Open the simulated BankID QR page in a new tab")}
                  dangerouslySetInnerHTML={{ __html: qrMarkup }}
                />
              ) : null}
              <strong>
                {t(qr)} · {t(qr === "QR 03" ? "Authentication complete ✓" : "Waiting for BankID")}
              </strong>
              <small>
                {t("SIMULATED BANKID QR ·")}{" "}
                {t(
                  qrMarkup === "" ? (
                    <a
                      href={qrDemoPath}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Open the demo QR page in a new tab"
                      className="underline"
                    >
                      Open the demo QR page
                    </a>
                  ) : (
                    "scan or open in a new tab"
                  ),
                )}
              </small>
            </div>
          )}
        </>
      )}
      {s.stage === "providerIdentity" && (
        <>
          <h2>{t("Verify provider identity")}</h2>
          <p>{t("Simulated BankID completed ✓")}</p>
          <p>
            {t("Now secure the provider session and compare its identity with the saved profile.")}
          </p>
          <p>{t("Cookie names only: LoginValid · FpsExternalIdentity")}</p>
          <button disabled={busy} className="sd-primary" onClick={run}>
            {t("Verify provider identity")}
          </button>
          <p>{t("A valid provider session does not automatically prove an identity match.")}</p>
        </>
      )}
      {s.error && (
        <p role="alert" className="pt-error">
          {t(s.error)}
        </p>
      )}
    </div>
  );
}
export function WatcherForm({
  initial,
  busy,
  onSave,
}: {
  initial: WatcherConfig;
  busy: boolean;
  onSave: (c: WatcherConfig) => void;
}) {
  const t = useCopy();
  const [c, setC] = useState(initial);
  const [error, setError] = useState("");
  const field = (key: keyof WatcherConfig, value: string | number | boolean | string[]) =>
    setC((prev) => ({ ...prev, [key]: value }));
  return (
    <div className="pt-view">
      <h2>{t("Create watcher")}</h2>
      <p>{t("Demo search fixtures are anchored to 7 November 2026.")}</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (c.dateFrom > c.dateTo || c.timeFrom >= c.timeTo || !c.weekdays.length) {
            setError("Choose an ordered date/time range and at least one weekday.");
            return;
          }
          onSave(c);
        }}
      >
        <fieldset disabled={busy}>
          <p className="pt-eyebrow pt-form-note">
            {t("DEMO DATA · Options mirror the local search-information fixture.")}
          </p>
          <div className="pt-form-grid">
            <label>
              {t("Licence")}
              <select value={c.licence} onChange={(e) => field("licence", e.target.value)}>
                <option>B</option>
              </select>
            </label>
            <label>
              {t("Examination type")}
              <select value={c.exam} onChange={(e) => field("exam", e.target.value)}>
                <option value="Driving">{t("Driving")}</option>
              </select>
            </label>
            <label>
              {t("Primary location")}
              <select value={c.primary} onChange={(e) => field("primary", e.target.value)}>
                <option>Gävle</option>
                <option>Bollnäs</option>
              </select>
            </label>
            <label>
              {t("Additional location")}
              <select value={c.additional} onChange={(e) => field("additional", e.target.value)}>
                <option value="">{t("None")}</option>
                <option>Bollnäs</option>
                <option>Gävle</option>
              </select>
            </label>
          </div>
          <div className="pt-form-row pt-form-dates">
            <label>
              {t("Date from")}
              <input
                type="date"
                value={c.dateFrom}
                required
                onChange={(e) => field("dateFrom", e.target.value)}
              />
            </label>
            <label>
              {t("Date to")}
              <input
                type="date"
                value={c.dateTo}
                required
                onChange={(e) => field("dateTo", e.target.value)}
              />
            </label>
          </div>
          <div className="pt-form-row pt-form-times">
            <label>
              {t("Time from")}
              <input
                type="time"
                value={c.timeFrom}
                required
                onChange={(e) => field("timeFrom", e.target.value)}
              />
            </label>
            <label>
              {t("Time to")}
              <input
                type="time"
                value={c.timeTo}
                required
                onChange={(e) => field("timeTo", e.target.value)}
              />
            </label>
          </div>
          <fieldset className="pt-days">
            <legend>{t("Weekdays")}</legend>
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
              <label key={day}>
                <input
                  type="checkbox"
                  checked={c.weekdays.includes(day)}
                  onChange={(e) =>
                    field(
                      "weekdays",
                      e.target.checked ? [...c.weekdays, day] : c.weekdays.filter((d) => d !== day),
                    )
                  }
                />
                {t(day)}
              </label>
            ))}
          </fieldset>
          <div className="pt-form-row pt-form-constraints">
            <label>
              {t("Excluded dates (comma-separated)")}
              <input
                placeholder="2026-11-20"
                value={c.excluded}
                onChange={(e) => field("excluded", e.target.value)}
              />
            </label>
            <label>
              {t("Minimum days ahead")}
              <input
                type="number"
                min="0"
                max="90"
                value={c.minDays}
                onChange={(e) => field("minDays", Number(e.target.value))}
              />
            </label>
          </div>
          <div className="pt-form-notifications">
            <label className="pt-check">
              <input
                type="checkbox"
                checked={c.email}
                onChange={(e) => field("email", e.target.checked)}
              />
              {t("Email notifications")}
            </label>
            <label className="pt-check">
              <input
                type="checkbox"
                checked={c.inApp}
                onChange={(e) => field("inApp", e.target.checked)}
              />
              {t("In-app notifications")}
            </label>
          </div>
          <small>
            {t(
              "Fixtures contain Driving / B slots on Monday 16 November. Other valid searches may have no matches.",
            )}
          </small>
          {error && <p role="alert">{t(error)}</p>}
          <button className="sd-primary">{t("Create watcher")}</button>
        </fieldset>
      </form>
    </div>
  );
}
