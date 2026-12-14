import { useCopy } from "@/i18n/use-copy";
export function SensitiveDataTransform({ provider = false }: { provider?: boolean }) {
  const t = useCopy();
  return (
    <div className="rj-transform">
      <span>
        {t(provider ? "PROVIDER COOKIES · VALUES HIDDEN" : "CONCEPTUAL PLAINTEXT · MASKED")}
        <strong>{t(provider ? "LoginValid · FpsExternalIdentity" : "••••••••••••")}</strong>
      </span>
      <span>{t("↓ SENSITIVE DATA BOUNDARY")}</span>
      <span>
        AES-256-GCM<strong>{t("ENCRYPT")}</strong>
      </span>
      <span>↓</span>
      <span>
        {t(provider ? "Encrypted provider session" : "ssn_encrypted")}
        <strong>████ ███████ █████</strong>
      </span>
      <details>
        <summary>{t("Authenticated encryption")}</summary>
        <p>
          {t(
            "Confidentiality and integrity protection. The key comes from application secrets. These blocks are illustrative; no key, ciphertext or identity is generated or exposed.",
          )}
        </p>
      </details>
    </div>
  );
}
export function IdentityPacketContents({ kind }: { kind: string }) {
  const t = useCopy();
  if (kind === "identity-encryption") return <SensitiveDataTransform />;
  if (kind === "identity-gates")
    return (
      <div className="rj-transform">
        <span>
          {t("Existing app session")}
          <strong>requireAuth ✓</strong>
        </span>
        <span>↓ updateProfile</span>
        <span>↓ updateUserProfile</span>
        <small>{t("Global API limiter · no route-specific Zod validation")}</small>
      </div>
    );
  if (kind === "identity-validation")
    return (
      <>
        <dl className="rj-fields">
          <div>
            <dt>{t("Demo input")}</dt>
            <dd>{t("12 numeric digits ✓")}</dd>
          </div>
          <div>
            <dt>normalizeAndValidateSSN</dt>
            <dd>{t("Remove spaces/hyphens; 10 or 12 digits → 12")}</dd>
          </div>
          <div>
            <dt>{t("Date checks")}</dt>
            <dd>{t("Month 1–12; day 1–31")}</dd>
          </div>
        </dl>
        <small>
          {t(
            "No Luhn or full calendar validation in this helper. The fixed demo value is fictional.",
          )}
        </small>
      </>
    );
  if (kind === "identity-model")
    return (
      <>
        <dl className="rj-fields">
          <div>
            <dt>users.ssn_encrypted</dt>
            <dd>████ ███████ ✓</dd>
          </div>
          <div>
            <dt>{t("Provider identity")}</dt>
            <dd>{t("Not verified yet")}</dd>
          </div>
          <div>
            <dt>{t("User profile")}</dt>
            <dd>{t("Canonical encrypted identity ✓")}</dd>
          </div>
          <div>
            <dt>{t("Watcher")}</dt>
            <dd>{t("No SSN copy ✕")}</dd>
          </div>
        </dl>
        <details>
          <summary>{t("When identity is updated")}</summary>
          <p>
            {t(
              "Writing an SSN resets trafikverket_identity_verified to false, verified_at to NULL and last_error to SSN_CHANGED. Existing verification cannot prove a new identity. The controller then attempts verification if a provider session is available.",
            )}
          </p>
        </details>
      </>
    );
  if (kind === "identity-database")
    return (
      <>
        <strong>{t("PARAMETERIZED WRITE")}</strong>
        <pre>{"UPDATE users\nSET ssn_encrypted = $1, …\nWHERE id = $2"}</pre>
        <dl className="rj-fields">
          <div>
            <dt>$1</dt>
            <dd>{t("████ ███████ · encrypted payload")}</dd>
          </div>
          <div>
            <dt>$2</dt>
            <dd>{t("Session-owned user ID")}</dd>
          </div>
        </dl>
        <strong>{t("SAVED ✓")}</strong>
        <p>{t("No readable SSN is persisted.")}</p>
      </>
    );
  if (kind === "identity-response")
    return (
      <>
        <strong>200 OK</strong>
        <pre>
          {JSON.stringify(
            { success: true, data: { has_ssn: true, identity_verification: "session_required" } },
            null,
            2,
          )}
        </pre>
        <small>
          {t(
            "Relevant fields shown; the actual response also contains public profile fields. No SSN or ciphertext is returned.",
          )}
        </small>
        <p>Service → controller → Express → Next.js → React</p>
      </>
    );
  if (kind === "identity-complete")
    return (
      <div className="rj-transform">
        <strong>{t("SAVED SECURELY ✓")}</strong>
        <span>
          {t("Identity verification")}
          <strong>{t("PENDING TRAFIKVERKET CONNECTION")}</strong>
        </span>
        <span>{t("← Product state updated")}</span>
        <small>{t("BankID is available as the next action, not started.")}</small>
      </div>
    );
  return (
    <>
      {kind === "identity-request" && (
        <p>
          PUT /api/user/profile
          <br />
          Content-Type: application/json
        </p>
      )}
      <pre>{'{ "ssn": "••••••••••••" }'}</pre>
      <small>{t("Masked conceptual plaintext · never retained in trace or demo state")}</small>
    </>
  );
}
