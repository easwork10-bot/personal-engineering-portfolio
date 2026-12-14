import { LocalizedLink } from "@/i18n/LocalizedLink";
import { experimentState } from "./scopeScenario";
import type { NodeId } from "./scenario";
type Props = { index: number; onInspect: (id: NodeId) => void };
export function ScopeKey({ onInspect }: Pick<Props, "onInspect">) {
  return (
    <button className="sd-scope-key" onClick={() => onInspect("cacheA")}>
      <small>AVAILABILITY KEY · CONCEPTUAL</small>
      <strong>userId + providerContext + canonicalQuery + SwedishSearchDay</strong>
    </button>
  );
}
export function SingleFlightBoundary({ onInspect }: Pick<Props, "onInspect">) {
  return (
    <div className="sd-scope-flight">
      <h3>SAFE-SCOPE SINGLE-FLIGHT</h3>
      <p>
        A request 1 + A request 2 → one provider request ✓<br />
        Same user · same provider context · same canonical query · same search day
      </p>
      <p>
        B request → separate provider request ✓<br />A + B shared single-flight ✕
      </p>
      <button onClick={() => onInspect("singleflight")}>Explore single-flight</button>
    </div>
  );
}
export function ScopeProduct({
  index,
  status,
  ready,
  onRun,
  onInspect,
  onExplore,
}: Props & { status: string; ready: boolean; onRun: () => void; onExplore?: () => void }) {
  const s = experimentState(index);
  return (
    <div className="sd-poll-product sd-scope-product">
      <small>
        OBSERVED DEVELOPMENT EXPERIMENT
        <br />
        Historical evidence · not current availability
      </small>
      {s.complete ? (
        <>
          <h2>Engineering decision</h2>
          <p>We tested: GLOBAL SHARED AVAILABILITY</p>
          <strong>A → 11 · B → 0 · A → 11</strong>
          <p>GLOBAL CACHE ✕</p>
          <p>
            Implemented direction:
            <br />
            <strong>USER-SCOPED AVAILABILITY ✓</strong>
          </p>
          <p>Optimize only inside a context proven safe to share.</p>
          <h3>6 / 6</h3>
          <strong>ARCHITECTURE DECISION COMPLETE</strong>
          <div className="sd-scope-actions">
            <button className="sd-primary" onClick={onRun}>
              Replay scenario
            </button>
            <button onClick={onExplore ?? (() => onInspect("decision"))}>
              Explore architecture
            </button>
            <LocalizedLink to="/work">Back to Work</LocalizedLink>
          </div>
        </>
      ) : (
        <>
          {(["A", "B"] as const).map((u) => (
            <div className="sd-user-context" key={u}>
              <h3>PERSON {u}</h3>
              <p>
                Licence: B<br />
                Exam: Driving
                <br />
                Location: Gävle
                <br />
                Query: Q-42
              </p>
              <small>Provider context {u}</small>
              <strong>
                {(u === "A" ? s.a : s.b) === null
                  ? "Awaiting experiment"
                  : `${u === "A" ? s.a : s.b} observed slots`}
              </strong>
            </div>
          ))}
          <p>
            VISIBLE QUERY · SAME ✓<br />
            PROVIDER CONTEXT · DIFFERENT
          </p>
          {status === "idle" && (
            <button className="sd-primary" disabled={!ready} onClick={onRun}>
              Run experiment
            </button>
          )}
        </>
      )}
    </div>
  );
}
export function ScopePanel({ index, onInspect }: Props) {
  const s = experimentState(index);
  return (
    <section className="sd-comparison sd-scope" aria-label="User-scoped availability experiment">
      <header>
        <strong>Same visible search. Different provider context. Different result.</strong>
        <small>OBSERVED DEVELOPMENT EXPERIMENT</small>
      </header>
      <p>
        Historical architecture evidence, replayed locally. Counts are not current availability;
        trace times are simulated.
      </p>
      <table className="sd-scope-table">
        <caption>Equivalent visible search</caption>
        <thead>
          <tr>
            <th scope="col">Parameter</th>
            <th scope="col">Person A</th>
            <th scope="col">Person B</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Licence", "B"],
            ["Exam", "Driving"],
            ["Location", "Gävle"],
            ["Query", "Q-42"],
          ].map(([k, v]) => (
            <tr key={k}>
              <th scope="row">{k}</th>
              <td>{v}</td>
              <td>{v}</td>
            </tr>
          ))}
          <tr>
            <th scope="row">Observed slots</th>
            <td>{s.a ?? "—"}</td>
            <td>{s.b ?? "—"}</td>
          </tr>
        </tbody>
      </table>
      {s.mismatch && (
        <p className="sd-session-stop">
          B → A CACHE NOT ELIGIBLE ✕<br />
          USER CONTEXT MISMATCH · B makes a separate provider request.
        </p>
      )}
      {s.b !== null && <h3 className="sd-scope-insight">SAME VISIBLE QUERY ≠ SAME AVAILABILITY</h3>}
      {s.again && (
        <p>
          <strong>A → 11 · B → 0 · A → 11</strong>
          <br />A again uses a fresh request in the same provider context, not a cached replay.
        </p>
      )}
      <div className="sd-auth-badges">
        {(["A", "B"] as const).map((u) => (
          <button key={u} onClick={() => onInspect(u === "A" ? "cacheA" : "cacheB")}>
            <small>ILLUSTRATIVE SCOPE {u}</small>
            <strong>
              user:{u} · query:Q-42 · slots:{(u === "A" ? s.a : s.b) ?? "—"}
            </strong>
          </button>
        ))}
      </div>
      {s.rejected && (
        <p className="sd-session-stop">
          GLOBAL CACHE · query Q-42 → shared result · REJECTED ✕<br />
          Identity/provider context can change authoritative availability.
        </p>
      )}
      {s.scoped && (
        <>
          <h3>USER-SCOPED AVAILABILITY · CURRENT DESIGN ✓</h3>
          <ScopeKey onInspect={onInspect} />
          <p>CURRENT LOCAL IMPLEMENTATION · pending full release verification.</p>
          <SingleFlightBoundary onInspect={onInspect} />
          <p>
            <strong>Redis responsibilities</strong>
            <br />
            Coordination: distributed lock
            <br />
            Single-flight: one safe-scope provider request
            <br />
            Availability cache: short-lived user-scoped normalized result
          </p>
        </>
      )}
    </section>
  );
}
