import { useCopy } from "@/i18n/use-copy";
import { SensitiveDataTransform } from "./IdentityPacketContents";
export function TemporaryState() {
  const t = useCopy();
  return (
    <>
      <strong>{t("QR AUTH ATTEMPT · TEMPORARY")}</strong>
      <dl className="rj-fields">
        <div>
          <dt>userId</dt>
          <dd>{t("Authenticated owner ✓")}</dd>
        </div>
        <div>
          <dt>flow</dt>
          <dd>{t("Reference + QR state · values hidden")}</dd>
        </div>
        <div>
          <dt>cookieJar</dt>
          <dd>{t("Temporary provider cookies · values hidden")}</dd>
        </div>
        <div>
          <dt>Redis / temporaryStore</dt>
          <dd>{t("TTL-bound · not durable session storage")}</dd>
        </div>
      </dl>
      <details>
        <summary>{t("Owner-scoped attempt")}</summary>
        <p>
          {t(
            "The server loads a QR session only for its authenticated owner. Existing fresh attempts can be reused; cooldown and poll throttling protect repeated requests.",
          )}
        </p>
      </details>
    </>
  );
}
export function PollingLoop({ cycle }: { cycle: number }) {
  const t = useCopy();
  return (
    <div className="rj-transform">
      <strong>
        {t("QR STATE 0")}
        {cycle}
      </strong>
      <span>GET /api/login/qr/:sessionId/status</span>
      <span>{t("↓ backend poll")}</span>
      <span>POST /check-authentication-status-qr</span>
      <strong>{t(cycle === 3 ? "COMPLETE ✓" : "WAITING")}</strong>
      <small>
        {t(t("Illustrative cycle") + " ")}
        {cycle}
        {t("/3 · decorative QR in Product Prototype")}
      </small>
    </div>
  );
}
export function BankidPacketContents({ kind }: { kind: string }) {
  const t = useCopy();
  if (kind.startsWith("QR 0")) return <PollingLoop cycle={Number(kind.slice(-1))} />;
  if (kind === "attempt") return <TemporaryState />;
  if (kind === "encrypt") return <SensitiveDataTransform provider />;
  if (kind === "begin")
    return (
      <>
        <strong>POST /begin-authentication</strong>
        <pre>
          {
            "referenceId: [hidden]\nqrStartToken: [hidden]\nqrStartSecret: [hidden]\nqrCode: [provider state]"
          }
        </pre>
        <small>{t("Provider-issued state → owner-scoped temporary attempt")}</small>
      </>
    );
  if (kind === "jar")
    return (
      <>
        <strong>{t("TEMPORARY COOKIE JAR")}</strong>
        <p>{t("LoginValid · [hidden]")}</p>
        <p>{t("FpsExternalIdentity · [hidden]")}</p>
        <p>{t("Auth succeeded ✓ · durable replacement pending")}</p>
        <details>
          <summary>{t("Safe session replacement")}</summary>
          <p>
            {t(
              "An old durable session survives a failed replacement attempt. Only confirmed success replaces it.",
            )}
          </p>
        </details>
      </>
    );
  if (kind === "persist")
    return (
      <>
        <strong>{t("ENCRYPTED DURABLE SESSION")}</strong>
        <pre>{"cookies (user_id, data)\n$1: current user\n$2: ████ ███████\nUPSERT ✓"}</pre>
        <small>{t("Provider cookie values remain encrypted at rest.")}</small>
      </>
    );
  if (kind === "cache")
    return (
      <>
        <p>{t("Session health cache → invalidate ✓")}</p>
        <p>{t("Completed temporary QR attempt → delete ✓")}</p>
        <small>{t("Fresh provider session is now durable.")}</small>
      </>
    );
  if (kind === "information")
    return (
      <>
        <strong>POST /information</strong>
        <p>{t("Backend → Trafikverket → masked identity")}</p>
        <pre>{t("provider identity: ••••••••••••")}</pre>
        <small>{t("No raw provider response is displayed or persisted as identity.")}</small>
      </>
    );
  if (kind === "compare")
    return (
      <div className="rj-transform">
        <span>
          {t("Profile identity")}
          <strong>████ █████</strong>
        </span>
        <span>{t("↓ controlled decrypt + normalize")}</span>
        <span>
          {t("Provider identity")}
          <strong>••••••••••••</strong>
        </span>
        <strong>{t("MATCH ✓")}</strong>
        <details>
          <summary>{t("Session versus identity")}</summary>
          <p>
            {t(
              "A valid provider session can belong to the wrong person. It must match the canonical profile identity.",
            )}
          </p>
        </details>
      </div>
    );
  if (kind === "verified")
    return (
      <pre>
        {
          "users\ntrafikverket_identity_verified: true\ntrafikverket_identity_verified_at: set\ntrafikverket_identity_last_error: null"
        }
      </pre>
    );
  if (kind === "response")
    return (
      <>
        <strong>200 OK</strong>
        <pre>{JSON.stringify({ status: "success", identityMismatch: false }, null, 2)}</pre>
        <small>{t("Controller → Express → Next.js → React")}</small>
      </>
    );
  if (kind === "complete")
    return (
      <div className="rj-transform">
        <strong>{t("APP SESSION · ACTIVE ✓")}</strong>
        <strong>{t("PROVIDER SESSION · ACTIVE ✓")}</strong>
        <strong>{t("IDENTITY · VERIFIED ✓")}</strong>
        <small>{t("Three separate states · continue to dashboard when ready")}</small>
      </div>
    );
  return (
    <>
      <strong>POST /api/login/qr/start</strong>
      <p>{t("App session active ✓ · email verified ✓")}</p>
      <small>{t("Same API boundary · authenticated user owns the request")}</small>
    </>
  );
}
