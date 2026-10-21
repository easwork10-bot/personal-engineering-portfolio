import { monitoringJourney, monitoringRail } from "./monitoringJourney";
import { MonitoringPacketContents } from "./MonitoringPacketContents";
import { watcherJourney } from "./watcherJourney";
import { WatcherPacketContents } from "./WatcherPacketContents";
import { bankidJourney, bankidRail } from "./bankidJourney";
import { BankidPacketContents } from "./BankidPacketContents";
import { identityJourney } from "./identityJourney";
import { IdentityPacketContents } from "./IdentityPacketContents";
import { emailJourney } from "./emailJourney";
import { EmailPacketContents } from "./EmailPacketContents";
import { useState, type CSSProperties, type ReactNode } from "react";
import { accountJourney, journeyRail, type AccountData } from "./accountJourney";
import type { ProductTourState } from "./productTourState";
import "./request-journey.css";

export function JourneyRail({
  current,
  inspected,
  onInspect,
  labels,
  monitoring = false,
  bankid = false,
  identity = false,
}: {
  labels?: string[];
  current: number;
  inspected: number;
  onInspect: (index: number) => void;
  monitoring?: boolean;
  bankid?: boolean;
  identity?: boolean;
}) {
  return (
    <ol className="rj-rail" aria-label="Request journey stations">
      {(labels ?? (monitoring ? monitoringRail : bankid ? bankidRail : journeyRail)).map(
        (label, i) => (
          <li
            key={`${i}-${identity && i === 5 ? "Encryption" : label}`}
            data-state={i === current ? "current" : i < current ? "complete" : "future"}
          >
            <button
              aria-current={i === current ? "step" : undefined}
              aria-pressed={i === inspected}
              onClick={() => onInspect(i)}
            >
              <span>{i < current ? "✓" : String(i + 1).padStart(2, "0")}</span>
              {identity && i === 5 ? "Encryption" : label}
            </button>
          </li>
        ),
      )}
    </ol>
  );
}
export function DataPacket({
  title,
  children,
  returning,
  label = "ACCOUNT / 01",
  caption,
}: {
  title: string;
  children: ReactNode;
  returning?: boolean;
  label?: string;
  caption?: string | undefined;
}) {
  return (
    <div className="rj-packet" data-direction={returning ? "return" : "outbound"}>
      <header>
        <span>{caption ?? (returning ? "← RESPONSE" : "→ REQUEST")}</span>
        <span>{label}</span>
      </header>
      <h3>{title}</h3>
      <div className="rj-packet-body">{children}</div>
    </div>
  );
}
const body = (data: AccountData) => ({
  ...data,
  password: "••••••••",
  acceptTerms: true,
  termsVersion: "2026-demo-1",
});
export function SchemaCheck() {
  return (
    <dl className="rj-fields">
      {[
        ["firstName / lastName", "trimmed · 1–80 · letter required"],
        ["email", "valid email · trim · lowercase"],
        ["password", "string · at least 8 characters"],
        ["acceptTerms", "true"],
        ["termsVersion", '"2026-demo-1"'],
      ].map(([field, rule]) => (
        <div key={field}>
          <dt>{field}</dt>
          <dd>
            {rule} <b>✓</b>
          </dd>
        </div>
      ))}
    </dl>
  );
}
export function SecurityTransform() {
  return (
    <div className="rj-transform">
      <span>
        PASSWORD<strong>••••••••</strong>
      </span>
      <span>↓</span>
      <span>
        bcrypt<strong>12 rounds</strong>
      </span>
      <span>↓</span>
      <span>
        password_hash<strong>████████████</strong>
      </span>
      <small>Illustrative hash · merged into persistence values</small>
    </div>
  );
}
export function DatabaseOperation({ data, committed }: { data: AccountData; committed: boolean }) {
  return committed ? (
    <>
      <div className="rj-db-count">
        <span>0 demo rows</span>
        <b>INSERT → +1</b>
      </div>
      <dl className="rj-fields">
        <div>
          <dt>email</dt>
          <dd>{data.email}</dd>
        </div>
        <div>
          <dt>password_hash</dt>
          <dd>████████</dd>
        </div>
        <div>
          <dt>email_verified_at</dt>
          <dd>NULL · unverified</dd>
        </div>
      </dl>
      <p>BEGIN → user + terms + verification + session → COMMIT</p>
    </>
  ) : (
    <>
      <pre>
        {
          "INSERT INTO users\n(email, password_hash, first_name, last_name,\n notification_email, email_verified_at)\nVALUES ($1, $2, $3, $4, $1, NULL)"
        }
      </pre>
      <dl className="rj-fields">
        {[
          ["$1", data.email],
          ["$2", "████████ · password hash"],
          ["$3", data.firstName],
          ["$4", data.lastName],
        ].map(([key, value]) => (
          <div key={key}>
            <dt>{key} ←</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <small>Values are bound separately from this SQL command.</small>
    </>
  );
}
function PacketContents({ kind, data }: { kind: string; data: AccountData }) {
  if (kind === "schema") return <SchemaCheck />;
  if (kind === "hash") return <SecurityTransform />;
  if (kind === "sql" || kind === "database")
    return <DatabaseOperation data={data} committed={kind === "database"} />;
  if (kind === "gates")
    return (
      <div className="rj-transform">
        <span>
          Global API limiter<strong>ALLOWED ✓</strong>
        </span>
        <span>↓</span>
        <span>
          createAccountLimiter<strong>5 / 15 min / IP · ALLOWED ✓</strong>
        </span>
        <span>↓ registerSchema</span>
      </div>
    );
  if (kind === "result")
    return (
      <>
        <p>PostgreSQL → registerUserWithSession → register</p>
        <dl className="rj-fields">
          <div>
            <dt>App session</dt>
            <dd>created · email unverified</dd>
          </div>
          <div>
            <dt>HttpOnly cookies</dt>
            <dd>access + refresh · values hidden</dd>
          </div>
          <div>
            <dt>Verification email</dt>
            <dd>delivery attempted</dd>
          </div>
        </dl>
      </>
    );
  if (kind === "response")
    return (
      <>
        <b>202 Accepted</b>
        <pre>
          {JSON.stringify({ success: true, data: { registration: { next: "CONTINUE" } } }, null, 2)}
        </pre>
        <small>Express → Next.js → React · session checked separately</small>
      </>
    );
  if (kind === "complete")
    return (
      <div className="rj-transform">
        <span>
          React · getSession()<strong>Unverified app session ✓</strong>
        </span>
        <span>← Back to the product</span>
        <strong>VERIFY EMAIL</strong>
        <small>New-account demo branch · no real account created</small>
      </div>
    );
  return (
    <>
      {kind === "request" && (
        <p className="rj-http">
          POST /api/auth/register
          <br />
          Content-Type: application/json
        </p>
      )}
      {kind === "command" && <small>register → registerUserWithSession</small>}
      <pre>{JSON.stringify(body(data), null, 2)}</pre>
      {kind === "form" && <small>Form fields → one data object · password masked</small>}
    </>
  );
}
export function SystemExplanation({
  index,
  complete,
  watcher = false,
  email = false,
  monitoring = false,
  bankid = false,
  identity = false,
}: {
  index: number;
  complete: boolean;
  watcher?: boolean;
  email?: boolean;
  monitoring?: boolean;
  bankid?: boolean;
  identity?: boolean;
}) {
  const stage = (
    monitoring
      ? monitoringJourney
      : watcher
        ? watcherJourney
        : bankid
          ? bankidJourney
          : identity
            ? identityJourney
            : email
              ? emailJourney
              : accountJourney
  )[index]!;
  return (
    <div className="rj-explanation" aria-live="polite">
      <div>
        <small>CURRENT STATION</small>
        <p>{complete ? `${stage.title} · complete` : stage.title}</p>
      </div>
      <div>
        <small>TRANSFORMATION</small>
        <p>{stage.transformation}</p>
      </div>
      <div>
        <small>WHY</small>
        <p>{stage.why}</p>
      </div>
    </div>
  );
}

export function AccountRequestJourney({
  state,
  onPause,
  onReplay,
}: {
  state: ProductTourState;
  onPause: () => void;
  onReplay: () => void;
}) {
  const monitoring = state.operation === "monitoring";
  const watcher = state.operation === "watcherCreation";
  const bankid = state.operation === "providerConnection";
  const identity = state.operation === "identity";
  const email = state.operation === "emailVerification";
  const stages = monitoring
    ? monitoringJourney
    : watcher
      ? watcherJourney
      : bankid
        ? bankidJourney
        : identity
          ? identityJourney
          : email
            ? emailJourney
            : accountJourney;
  const [inspection, setInspection] = useState<{ index: number; run: number } | null>(null);
  const current = Math.max(0, state.index);
  const inspecting = inspection?.run === state.run && state.status !== "running";
  const index = inspecting ? inspection.index : current;
  const stage = stages[index]!;
  const begun =
    state.operation === "account" || email || identity || bankid || watcher || monitoring;
  const inspect = (i: number) => {
    onPause();
    setInspection({ index: i, run: state.run });
  };
  return (
    <div
      className={monitoring ? "rj rj-monitoring" : "rj"}
      style={
        {
          "--rj-progress": `${(stages[current]!.rail / (monitoring ? 11 : 8)) * 100}%`,
        } as CSSProperties
      }
    >
      <div className="rj-heading">
        <span>
          {monitoring
            ? "BACKGROUND MONITORING"
            : watcher
              ? "CREATE WATCHER"
              : bankid
                ? "TRAFIKVERKET / BANKID"
                : identity
                  ? "IDENTITY / SSN"
                  : email
                    ? "VERIFY EMAIL"
                    : "CREATE ACCOUNT"}{" "}
          / REQUEST JOURNEY
        </span>
        <span>{begun ? `${current + 1} / ${stages.length}` : "READY"}</span>
      </div>
      {email && (
        <p className="rj-completed">✓ Create Account completed · same system, next request</p>
      )}
      {identity && (
        <p className="rj-completed">
          ✓ Account created · Email verified · Same path, sensitive data
        </p>
      )}
      <JourneyRail
        monitoring={monitoring}
        bankid={bankid}
        identity={identity}
        current={begun ? stages[current]!.rail : -1}
        inspected={stage.rail}
        onInspect={(rail) => inspect(stages.findIndex((s) => s.rail === rail))}
      />
      <div className="rj-travel" aria-hidden="true">
        <span />
      </div>
      <div className="rj-focus">
        <div className="rj-focus-label">
          <span>{inspecting ? "INSPECTING" : "CURRENT TRANSFORMATION"}</span>
          <span>
            {state.status === "paused"
              ? "PAUSED"
              : begun
                ? state.status === "complete"
                  ? "COMPLETE"
                  : "PROCESSING"
                : "SUBMIT THE FORM TO BEGIN"}
          </span>
        </div>
        <div className="rj-station-tabs" aria-label="Transformation steps">
          {stages.map(
            (s, i) =>
              s.rail === stage.rail && (
                <button key={s.title} aria-pressed={i === index} onClick={() => inspect(i)}>
                  {s.title}
                </button>
              ),
          )}
        </div>
        <DataPacket
          title={stage.kind === "command" ? "CREATE ACCOUNT COMMAND" : stage.title}
          label={
            monitoring
              ? "FIRST CHECK / 06"
              : watcher
                ? "WATCHER / 05"
                : bankid
                  ? "PROVIDER / 04"
                  : identity
                    ? "IDENTITY / 03"
                    : email
                      ? "VERIFY EMAIL / 02"
                      : "ACCOUNT / 01"
          }
          returning={!monitoring && stage.rail >= 7}
          caption={
            monitoring
              ? stage.rail === 11
                ? "← PERSISTED STATE READ"
                : "→ BACKGROUND WORK"
              : undefined
          }
        >
          {monitoring ? (
            <MonitoringPacketContents kind={stage.kind} config={state.watcher} />
          ) : watcher ? (
            <WatcherPacketContents kind={stage.kind} config={state.watcher} />
          ) : bankid ? (
            <BankidPacketContents kind={stage.kind} />
          ) : identity ? (
            <IdentityPacketContents kind={stage.kind} />
          ) : email ? (
            <EmailPacketContents kind={stage.kind} />
          ) : (
            <PacketContents kind={stage.kind} data={state.account} />
          )}
        </DataPacket>
        <div className="rj-controls">
          <button disabled={index === 0} onClick={() => inspect(index - 1)}>
            ← Previous detail
          </button>
          <button disabled={index === stages.length - 1} onClick={() => inspect(index + 1)}>
            Next detail →
          </button>
          {begun && (
            <button
              onClick={() => {
                setInspection(null);
                onReplay();
              }}
            >
              {monitoring
                ? "Replay first check"
                : watcher
                  ? "Replay watcher"
                  : bankid
                    ? "Replay connection"
                    : identity
                      ? "Replay identity"
                      : email
                        ? "Replay verification"
                        : "Replay account"}
            </button>
          )}
        </div>
      </div>
      <SystemExplanation
        monitoring={monitoring}
        watcher={watcher}
        bankid={bankid}
        identity={identity}
        email={email}
        index={index}
        complete={state.status === "complete" && !inspecting}
      />
    </div>
  );
}
