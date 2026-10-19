import { FLYTTRADAR_MURAL as content } from "@/content/portfolio";
import "./flyttradar-mural.css";

function Database() {
  return (
    <svg width="27" height="32" viewBox="0 0 30 36" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        <ellipse cx="15" cy="6" rx="11" ry="4" />
        <path d="M4 6v23c0 6 22 6 22 0V6 M4 16c0 5 22 5 22 0 M4 24c0 5 22 5 22 0" />
      </g>
    </svg>
  );
}
function Marks() {
  return (
    <svg className="fr-marks" viewBox="0 0 140 50" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth=".6" opacity=".25">
        <path d="M4 4v35m12-35v28m12-28v35M0 12h36M0 25h30M72 20h55m-50-4v8m12-6v4m12-6v8m12-6v4" />
      </g>
      <path
        d="M50 5v12m-6-6h12m72 27 7-4"
        fill="none"
        stroke="var(--primary)"
        strokeWidth=".8"
        opacity=".45"
      />
    </svg>
  );
}
export function FlyttRadarMural() {
  return (
    <div className="fr-mural" aria-hidden="true">
      <div className="fr-system">
        <p className="fr-caption">Engineering sketch / illustrative sources & model</p>
        <div className="fr-system-stages">
          {content.stages.map((stage, i) => (
            <div key={stage.title}>
              <h3>{stage.title}</h3>
              <div className={`fr-stage-body fr-stage-${i}`}>
                {i === 2 && (
                  <svg className="fr-model-icon" width="45" height="32" viewBox="0 0 45 32">
                    <path d="M10 24L23 16 28 4 M23 16L38 27" fill="none" stroke="currentColor" />
                    <g fill="var(--surface)" stroke="currentColor">
                      <circle cx="10" cy="24" r="4" />
                      <circle cx="23" cy="16" r="4" />
                      <circle cx="28" cy="4" r="3" />
                    </g>
                    <circle cx="38" cy="27" r="4" fill="none" stroke="var(--primary)" />
                  </svg>
                )}
                {i === 3 && <Database />}
                {(i === 0 || i === 1 || i === 4
                  ? stage.lines.flatMap((line) => line.split(" · "))
                  : stage.lines
                ).map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              {i < 4 && <span className="fr-stage-arrow">⟶</span>}
            </div>
          ))}
        </div>
      </div>
      <ol className="fr-lifecycle">
        {content.lifecycle.map((stage, i) => (
          <li key={stage} className={i === 0 || i === 4 ? "fr-accent" : ""}>
            <i />
            {stage}
          </li>
        ))}
      </ol>
      <div className="fr-cluster fr-score">
        <h3 className="fr-hand">
          Signals from
          <br />
          real world data.
        </h3>
        <span className="fr-guide">↓</span>
        <svg width="132" height="54" viewBox="0 0 132 54">
          <path d="M1 49H130" stroke="currentColor" opacity=".25" />
          {[19, 32, 24, 43, 36, 47].map((h, i) => (
            <rect
              key={i}
              x={i * 21 + 4}
              y={49 - h}
              width="12"
              height={h}
              fill={i === 5 ? "var(--primary)" : "currentColor"}
              opacity={i === 5 ? 0.7 : 0.18 + i * 0.06}
            />
          ))}
        </svg>
        <h3>FlyttScore</h3>
        <small>Illustrative score / not live</small>
        <dl>
          {content.scores.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <Marks />
      </div>
      <div className="fr-cluster fr-pipeline">
        <h3>Data pipeline</h3>
        <ol>
          {content.pipeline.map((stage) => (
            <li key={stage}>{stage}</li>
          ))}
        </ol>
      </div>
      <div className="fr-cluster fr-db">
        <div className="fr-icon-title">
          <Database />
          <h3>PostgreSQL</h3>
        </div>
        <p>
          raw data · normalized
          <br />
          event log
          <br />
          revisions / Alembic
        </p>
        <pre>{"SELECT signal_id\nFROM signals\nWHERE evidence > :min;"} </pre>
        <small>schematic query</small>
        <Marks />
      </div>
      <div className="fr-cluster fr-geo">
        <svg width="134" height="97" viewBox="0 0 134 97">
          <path
            d="M39 3l10 5-3 12-8 11 2 12-8 9-2 16-10 22-8-4 3-12-2-10 9-16 2-15 8-14 2-12z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity=".45"
          />
          <path d="M32 49Q25 57 28 67" fill="none" stroke="var(--primary)" strokeWidth="1" />
          <circle cx="28" cy="67" r="9" fill="var(--primary)" opacity=".08" />
          <g fill="var(--primary)">
            <circle cx="32" cy="49" r="2.5" />
            <circle cx="28" cy="67" r="2.5" />
          </g>
          <g fill="currentColor" fontSize="9" fontFamily="monospace">
            <text x="48" y="49">
              Bollnäs
            </text>
            <text x="45" y="70">
              Gävle
            </text>
            <text x="75" y="88">
              Signal
            </text>
          </g>
        </svg>
        <small>Schematic / no verified moves</small>
        <h3>Geospatial analysis</h3>
        <ul>
          {content.geo.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
      <div className="fr-cluster fr-stack">
        <h3>
          <span className="fr-accent">⌘</span> Tech stack
        </h3>
        <small>Concept architecture</small>
        <ul>
          {content.stack.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <Marks />
      </div>
      <div className="fr-cluster fr-domain">
        <h3>Domain model</h3>
        <small>Simplified / illustrative</small>
        <pre>{content.schema.join("\n")}</pre>
      </div>
      <div className="fr-trend">
        <h3>
          Signal trend <small>/ illustrative</small>
        </h3>
        <svg width="210" height="60" viewBox="0 0 210 60">
          <g fill="none" strokeWidth="1.2">
            <path d="M2 51L29 42 55 44 83 27 109 35 137 17 164 25 206 5" stroke="var(--primary)" />
            <path
              d="M2 47L29 46 55 32 83 37 109 24 137 31 164 16 206 23"
              stroke="currentColor"
              opacity=".5"
            />
            <path
              d="M2 53L29 50 55 45 83 46 109 39 137 38 164 29 206 30"
              stroke="var(--academic)"
              strokeDasharray="3 3"
            />
          </g>
          <g fill="var(--primary)">
            <circle cx="83" cy="27" r="2" />
            <circle cx="137" cy="17" r="2" />
            <circle cx="206" cy="5" r="2" />
          </g>
        </svg>
        <p>
          <span className="fr-accent">— FlyttScore</span> · Evidence · Data quality
        </p>
      </div>
      <div className="fr-bottom-note">
        Observations → evidence → inference
        <br />
        <small>Conceptual analysis · not verified residential moves</small>
      </div>
    </div>
  );
}
