import { useCopy } from "@/i18n/use-copy";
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
import { Fragment, useState, type CSSProperties, type ReactNode } from "react";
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
  const t = useCopy();
  const stations = labels ?? (monitoring ? monitoringRail : bankid ? bankidRail : journeyRail);
  return (
    <ol
      className="rj-rail"
      aria-label={t("Request journey stations")}
      data-idle={current < 0 ? "" : undefined}
      style={{ "--rj-stations": stations.length } as CSSProperties}
    >
      {stations.map((label, i) => (
        <li
          key={`${i}-${identity && i === 5 ? "Encryption" : label}`}
          data-state={i === current ? "current" : i < current ? "complete" : "future"}
        >
          <button
            aria-current={i === current ? "step" : undefined}
            aria-pressed={i === inspected}
            onClick={() => onInspect(i)}
          >
            <span className="rj-node" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="rj-node-label">{t(identity && i === 5 ? "Encryption" : label)}</span>
          </button>
        </li>
      ))}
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
  const t = useCopy();
  return (
    <div className="rj-packet" data-direction={returning ? "return" : "outbound"}>
      <header>
        <span>{t(caption ?? (returning ? "← RESPONSE" : "→ REQUEST"))}</span>
        <span>{t(label)}</span>
      </header>
      <h3>{t(title)}</h3>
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

function NumberedJson({ data }: { data: object }) {
  const lines = JSON.stringify(data, null, 2).split("\n");
  return (
    <pre className="rj-json">
      <code>
        {lines.map((line, index) => {
          const primitive = line.match(/^(\s*"[^"]+":\s*)(true|false|null)(,?)$/);
          return (
            <Fragment key={index}>
              {index > 0 && "\n"}
              <span className="rj-json-line">
                <span className="rj-json-number" aria-hidden="true">
                  {index + 1}
                </span>
                {primitive ? (
                  <>
                    {primitive[1]}
                    <span className="rj-json-literal">{primitive[2]}</span>
                    {primitive[3]}
                  </>
                ) : (
                  line
                )}
              </span>
            </Fragment>
          );
        })}
      </code>
    </pre>
  );
}
export function SchemaCheck() {
  const t = useCopy();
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
          <dt>{t(field)}</dt>
          <dd>
            {t(rule)} <b>✓</b>
          </dd>
        </div>
      ))}
    </dl>
  );
}
export function SecurityTransform() {
  const t = useCopy();
  return (
    <div className="rj-transform">
      <span>
        {t("PASSWORD")}
        <strong>••••••••</strong>
      </span>
      <span>↓</span>
      <span>
        bcrypt<strong>{t("12 rounds")}</strong>
      </span>
      <span>↓</span>
      <span>
        password_hash<strong>████████████</strong>
      </span>
      <small>{t("Illustrative hash · merged into persistence values")}</small>
    </div>
  );
}
export function DatabaseOperation({ data, committed }: { data: AccountData; committed: boolean }) {
  const t = useCopy();
  return committed ? (
    <>
      <div className="rj-db-count">
        <span>{t("0 demo rows")}</span>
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
          <dd>{t("NULL · unverified")}</dd>
        </div>
      </dl>
      <p>{t("BEGIN → user + terms + verification + session → COMMIT")}</p>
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
            <dt>{t(key)} ←</dt>
            <dd>{t(value)}</dd>
          </div>
        ))}
      </dl>
      <small>{t("Values are bound separately from this SQL command.")}</small>
    </>
  );
}
function PacketContents({ kind, data }: { kind: string; data: AccountData }) {
  const t = useCopy();
  if (kind === "schema") return <SchemaCheck />;
  if (kind === "hash") return <SecurityTransform />;
  if (kind === "sql" || kind === "database")
    return <DatabaseOperation data={data} committed={kind === "database"} />;
  if (kind === "gates")
    return (
      <div className="rj-transform">
        <span>
          {t("Global API limiter")}
          <strong>{t("ALLOWED ✓")}</strong>
        </span>
        <span>↓</span>
        <span>
          createAccountLimiter<strong>{t("5 / 15 min / IP · ALLOWED ✓")}</strong>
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
            <dt>{t("App session")}</dt>
            <dd>{t("created · email unverified")}</dd>
          </div>
          <div>
            <dt>{t("HttpOnly cookies")}</dt>
            <dd>{t("access + refresh · values hidden")}</dd>
          </div>
          <div>
            <dt>{t("Verification email")}</dt>
            <dd>{t("delivery attempted")}</dd>
          </div>
        </dl>
      </>
    );
  if (kind === "response")
    return (
      <>
        <b>202 Accepted</b>
        <NumberedJson data={{ success: true, data: { registration: { next: "CONTINUE" } } }} />
        <small>{t("Express → Next.js → React · session checked separately")}</small>
      </>
    );
  if (kind === "complete")
    return (
      <div className="rj-transform">
        <span>
          React · getSession()<strong>{t("Unverified app session ✓")}</strong>
        </span>
        <span>{t("← Back to the product")}</span>
        <strong>{t("VERIFY EMAIL")}</strong>
        <small>{t("New-account demo branch · no real account created")}</small>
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
      <NumberedJson data={body(data)} />
      {kind === "form" && <small>{t("Form fields → one data object · password masked")}</small>}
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
  const t = useCopy();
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
        <small>{t("CURRENT STATION")}</small>
        <p>
          {t(stage.title)}
          {complete && ` · ${t("complete")}`}
        </p>
      </div>
      <div>
        <small>{t("TRANSFORMATION")}</small>
        <p>{t(stage.transformation)}</p>
      </div>
      <div>
        <small>{t("WHY")}</small>
        <p>{t(stage.why)}</p>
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
  const t = useCopy();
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
  const stationSteps = stages
    .map((step, index) => ({ step, index }))
    .filter(({ step }) => step.rail === stage.rail);
  const begun =
    state.operation === "account" || email || identity || bankid || watcher || monitoring;
  const inspect = (i: number) => {
    onPause();
    setInspection({ index: i, run: state.run });
  };
  return (
    <div className={monitoring ? "rj rj-monitoring" : "rj"}>
      <div
        className="rj-heading"
        data-background-label={monitoring ? t("Background · browser not involved") : undefined}
      >
        <span>
          {t(
            monitoring
              ? "BACKGROUND MONITORING"
              : watcher
                ? "CREATE WATCHER"
                : bankid
                  ? "TRAFIKVERKET / BANKID"
                  : identity
                    ? "IDENTITY / SSN"
                    : email
                      ? "VERIFY EMAIL"
                      : "CREATE ACCOUNT",
          )}{" "}
          <span className="rj-heading-divider" aria-hidden="true">
            /
          </span>{" "}
          {t("/ REQUEST JOURNEY").replace(/^\/\s*/, "")}
        </span>
        <span>{t(begun ? `${current + 1} / ${stages.length}` : "READY")}</span>
      </div>
      {email && (
        <p className="rj-completed">
          {t("✓ Create Account completed · same system, next request")}
        </p>
      )}
      {identity && (
        <p className="rj-completed">
          {t("✓ Account created · Email verified · Same path, sensitive data")}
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
      <div className="rj-focus">
        {stationSteps.length > 1 && (
          <div className="rj-station-tabs" role="group" aria-label={t("Transformation steps")}>
            {stationSteps.map(({ step, index: stepIndex }) => (
              <button
                key={step.title}
                aria-pressed={stepIndex === index}
                onClick={() => inspect(stepIndex)}
              >
                {t(step.title)}
              </button>
            ))}
          </div>
        )}
        <DataPacket
          title={t(stage.kind === "command" ? "CREATE ACCOUNT COMMAND" : stage.title)}
          label={t(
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
                      : "ACCOUNT / 01",
          )}
          returning={!monitoring && stage.rail >= 7}
          caption={t(
            monitoring
              ? stage.rail === 11
                ? "← PERSISTED STATE READ"
                : "→ BACKGROUND WORK"
              : inspecting
                ? "INSPECTING"
                : "CURRENT TRANSFORMATION",
          )}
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
            {t("← Previous detail")}
          </button>
          <button disabled={index === stages.length - 1} onClick={() => inspect(index + 1)}>
            {t("Next detail →")}
          </button>
          {begun && (
            <button
              onClick={() => {
                setInspection(null);
                onReplay();
              }}
            >
              {t(
                monitoring
                  ? "Replay first check"
                  : watcher
                    ? "Replay watcher"
                    : bankid
                      ? "Replay connection"
                      : identity
                        ? "Replay identity"
                        : email
                          ? "Replay verification"
                          : "Replay account",
              )}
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
