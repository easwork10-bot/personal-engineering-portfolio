import { SensitiveDataTransform } from "./IdentityPacketContents";
export function TemporaryState() {
  return (
    <>
      <strong>QR AUTH ATTEMPT · TEMPORARY</strong>
      <dl className="rj-fields">
        <div>
          <dt>userId</dt>
          <dd>Authenticated owner ✓</dd>
        </div>
        <div>
          <dt>flow</dt>
          <dd>Reference + QR state · values hidden</dd>
        </div>
        <div>
          <dt>cookieJar</dt>
          <dd>Temporary provider cookies · values hidden</dd>
        </div>
        <div>
          <dt>Redis / temporaryStore</dt>
          <dd>TTL-bound · not durable session storage</dd>
        </div>
      </dl>
      <details>
        <summary>Owner-scoped attempt</summary>
        <p>
          The server loads a QR session only for its authenticated owner. Existing fresh attempts
          can be reused; cooldown and poll throttling protect repeated requests.
        </p>
      </details>
    </>
  );
}
export function PollingLoop({ cycle }: { cycle: number }) {
  return (
    <div className="rj-transform">
      <strong>QR STATE 0{cycle}</strong>
      <span>GET /api/login/qr/:sessionId/status</span>
      <span>↓ backend poll</span>
      <span>POST /check-authentication-status-qr</span>
      <strong>{cycle === 3 ? "COMPLETE ✓" : "WAITING"}</strong>
      <small>Illustrative cycle {cycle}/3 · decorative QR in Product Prototype</small>
    </div>
  );
}
export function BankidPacketContents({ kind }: { kind: string }) {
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
        <small>Provider-issued state → owner-scoped temporary attempt</small>
      </>
    );
  if (kind === "jar")
    return (
      <>
        <strong>TEMPORARY COOKIE JAR</strong>
        <p>LoginValid · [hidden]</p>
        <p>FpsExternalIdentity · [hidden]</p>
        <p>Auth succeeded ✓ · durable replacement pending</p>
        <details>
          <summary>Safe session replacement</summary>
          <p>
            An old durable session survives a failed replacement attempt. Only confirmed success
            replaces it.
          </p>
        </details>
      </>
    );
  if (kind === "persist")
    return (
      <>
        <strong>ENCRYPTED DURABLE SESSION</strong>
        <pre>{"cookies (user_id, data)\n$1: current user\n$2: ████ ███████\nUPSERT ✓"}</pre>
        <small>Provider cookie values remain encrypted at rest.</small>
      </>
    );
  if (kind === "cache")
    return (
      <>
        <p>Session health cache → invalidate ✓</p>
        <p>Completed temporary QR attempt → delete ✓</p>
        <small>Fresh provider session is now durable.</small>
      </>
    );
  if (kind === "information")
    return (
      <>
        <strong>POST /information</strong>
        <p>Backend → Trafikverket → masked identity</p>
        <pre>provider identity: ••••••••••••</pre>
        <small>No raw provider response is displayed or persisted as identity.</small>
      </>
    );
  if (kind === "compare")
    return (
      <div className="rj-transform">
        <span>
          Profile identity<strong>████ █████</strong>
        </span>
        <span>↓ controlled decrypt + normalize</span>
        <span>
          Provider identity<strong>••••••••••••</strong>
        </span>
        <strong>MATCH ✓</strong>
        <details>
          <summary>Session versus identity</summary>
          <p>
            A valid provider session can belong to the wrong person. It must match the canonical
            profile identity.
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
        <small>Controller → Express → Next.js → React</small>
      </>
    );
  if (kind === "complete")
    return (
      <div className="rj-transform">
        <strong>APP SESSION · ACTIVE ✓</strong>
        <strong>PROVIDER SESSION · ACTIVE ✓</strong>
        <strong>IDENTITY · VERIFIED ✓</strong>
        <small>Three separate states · continue to dashboard when ready</small>
      </div>
    );
  return (
    <>
      <strong>POST /api/login/qr/start</strong>
      <p>App session active ✓ · email verified ✓</p>
      <small>Same API boundary · authenticated user owns the request</small>
    </>
  );
}
