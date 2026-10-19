export function EmailPacketContents({ kind }: { kind: string }) {
  const masked = '{ "code": "••••••" }';
  if (kind === "digits")
    return (
      <div className="rj-transform">
        <div className="rj-digits" aria-label="Illustrative demo digits">
          {"123456".split("").map((digit, i) => (
            <span key={i}>{digit}</span>
          ))}
        </div>
        <span>↓ combine into one string</span>
        <strong>code: ••••••</strong>
        <small>Fixed demo input · not a real one-time code</small>
      </div>
    );
  if (kind === "email-gates")
    return (
      <div className="rj-transform">
        <span>
          requireAuth<strong>SESSION CONTEXT ✓</strong>
        </span>
        <span>↓</span>
        <span>
          emailVerificationLimiter<strong>5 / 15 min / user</strong>
        </span>
        <span>↓ registrationEmailVerificationSchema</span>
      </div>
    );
  if (kind === "email-schema")
    return (
      <dl className="rj-fields">
        <div>
          <dt>code: ••••••</dt>
          <dd>string → trim → exactly 6 digits ✓</dd>
        </div>
        <div>
          <dt>Account context</dt>
          <dd>Provided by authenticated session ✓</dd>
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
            <dd>████████████ · abstract hash</dd>
          </div>
          <div>
            <dt>used_at</dt>
            <dd>NULL · unused</dd>
          </div>
          <div>
            <dt>expires_at</dt>
            <dd>Later than NOW() ✓</dd>
          </div>
        </dl>
        <p>Newest matching record → FOR UPDATE</p>
        <small>Stored at issuance with bcrypt (12 rounds); expires after 15 minutes.</small>
      </>
    );
  if (kind === "email-compare")
    return (
      <div className="rj-transform">
        <span>
          SUBMITTED CODE<strong>••••••</strong>
        </span>
        <span>
          STORED code_hash<strong>████████████</strong>
        </span>
        <span>↓ bcrypt.compare(submittedCode, code_hash)</span>
        <strong>MATCH ✓</strong>
        <details>
          <summary>One-time code protection</summary>
          <p>
            Incorrect, expired or used codes are rejected. Rate limits protect repeated attempts.
            The pending row is locked while comparing; plaintext codes are never stored durably.
          </p>
        </details>
      </div>
    );
  if (kind === "email-database")
    return (
      <>
        <p>BEGIN → row locked → MATCH ✓</p>
        <dl className="rj-fields">
          <div>
            <dt>users.email_verified_at</dt>
            <dd>NULL → timestamp ✓</dd>
          </div>
          <div>
            <dt>account_verifications.used_at</dt>
            <dd>NULL → timestamp ✓</dd>
          </div>
        </dl>
        <strong>COMMIT · VERIFIED</strong>
        <p>The code is consumed and cannot verify twice.</p>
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
          EMAIL<strong>UNVERIFIED → VERIFIED ✓</strong>
        </span>
        <span>← Back to Product Prototype</span>
        <strong>IDENTITY</strong>
        <small>Ready for the next action · no identity request started</small>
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
      <pre>{masked}</pre>
      <small>Session-owned context · no email or user ID in the body</small>
    </>
  );
}
