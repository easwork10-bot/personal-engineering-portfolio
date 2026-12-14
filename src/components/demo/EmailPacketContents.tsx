import { useCopy } from "@/i18n/use-copy";
export function EmailPacketContents({ kind }: { kind: string }) {
  const t = useCopy();
  const masked = '{ "code": "••••••" }';
  if (kind === "digits")
    return (
      <div className="rj-transform">
        <div className="rj-digits" aria-label={t("Illustrative demo digits")}>
          {"123456".split("").map((digit, i) => (
            <span key={i}>{t(digit)}</span>
          ))}
        </div>
        <span>{t("↓ combine into one string")}</span>
        <strong>code: ••••••</strong>
        <small>{t("Fixed demo input · not a real one-time code")}</small>
      </div>
    );
  if (kind === "email-gates")
    return (
      <div className="rj-transform">
        <span>
          requireAuth<strong>{t("SESSION CONTEXT ✓")}</strong>
        </span>
        <span>↓</span>
        <span>
          emailVerificationLimiter<strong>{t("5 / 15 min / user")}</strong>
        </span>
        <span>↓ registrationEmailVerificationSchema</span>
      </div>
    );
  if (kind === "email-schema")
    return (
      <dl className="rj-fields">
        <div>
          <dt>code: ••••••</dt>
          <dd>{t("string → trim → exactly 6 digits ✓")}</dd>
        </div>
        <div>
          <dt>{t("Account context")}</dt>
          <dd>{t("Provided by authenticated session ✓")}</dd>
        </div>
      </dl>
    );
  if (kind === "email-command")
    return (
      <>
        <small>confirmRegistrationEmail</small>
        <p>↓ completeRegistrationEmailVerification</p>
        <pre>{'{ userId: [session-owned],\n  submittedCode: "••••••" }'}</pre>
      </>
    );
  if (kind === "email-storage")
    return (
      <>
        <p>account_verifications · registration_email</p>
        <dl className="rj-fields">
          <div>
            <dt>code_hash</dt>
            <dd>{t("████████████ · abstract hash")}</dd>
          </div>
          <div>
            <dt>used_at</dt>
            <dd>{t("NULL · unused")}</dd>
          </div>
          <div>
            <dt>expires_at</dt>
            <dd>{t("Later than NOW() ✓")}</dd>
          </div>
        </dl>
        <p>{t("Newest matching record → FOR UPDATE")}</p>
        <small>{t("Stored at issuance with bcrypt (12 rounds); expires after 15 minutes.")}</small>
      </>
    );
  if (kind === "email-compare")
    return (
      <div className="rj-transform">
        <span>
          {t("SUBMITTED CODE")}
          <strong>••••••</strong>
        </span>
        <span>
          {t("STORED code_hash")}
          <strong>████████████</strong>
        </span>
        <span>↓ bcrypt.compare(submittedCode, code_hash)</span>
        <strong>{t("MATCH ✓")}</strong>
        <details>
          <summary>{t("One-time code protection")}</summary>
          <p>
            {t(
              "Incorrect, expired or used codes are rejected. Rate limits protect repeated attempts. The pending row is locked while comparing; plaintext codes are never stored durably.",
            )}
          </p>
        </details>
      </div>
    );
  if (kind === "email-database")
    return (
      <>
        <p>{t("BEGIN → row locked → MATCH ✓")}</p>
        <dl className="rj-fields">
          <div>
            <dt>users.email_verified_at</dt>
            <dd>{t("NULL → timestamp ✓")}</dd>
          </div>
          <div>
            <dt>account_verifications.used_at</dt>
            <dd>{t("NULL → timestamp ✓")}</dd>
          </div>
        </dl>
        <strong>{t("COMMIT · VERIFIED")}</strong>
        <p>{t("The code is consumed and cannot verify twice.")}</p>
      </>
    );
  if (kind === "email-response")
    return (
      <>
        <strong>200 OK</strong>
        <pre>
          {JSON.stringify(
            { success: true, data: { email: "demo@snabbprov.example", emailVerified: true } },
            null,
            2,
          )}
        </pre>
        <small>Service → controller → Express → Next.js → React</small>
      </>
    );
  if (kind === "email-complete")
    return (
      <div className="rj-transform">
        <span>
          {t("EMAIL")}
          <strong>{t("UNVERIFIED → VERIFIED ✓")}</strong>
        </span>
        <span>{t("← Back to Product Prototype")}</span>
        <strong>{t("IDENTITY")}</strong>
        <small>{t("Ready for the next action · no identity request started")}</small>
      </div>
    );
  return (
    <>
      {kind === "email-request" && (
        <p className="rj-http">
          POST /api/auth/email-verification/confirm
          <br />
          Content-Type: application/json
        </p>
      )}
      <pre>{t(masked)}</pre>
      <small>{t("Session-owned context · no email or user ID in the body")}</small>
    </>
  );
}
