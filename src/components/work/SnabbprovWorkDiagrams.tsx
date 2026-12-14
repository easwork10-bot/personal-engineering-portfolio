import { useCopy } from "@/i18n/use-copy";
import { useId } from "react";
import { IsometricTile } from "@/components/geometry/IsometricTile";
import { SNABBPROV } from "@/content/portfolio";
import "./snabbprov-work-diagrams.css";

const signalLine = "M1 48C31 48 37 23 53 23s21 19 32 17C101 37 112 6 126 5c15 0 21 43 61 43";

// Schematic change-detection motif. No measured values or live data.
function SignalChart() {
  const hatch = useId();

  return (
    <svg className="sp-work-flow__signal" viewBox="0 0 188 50" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={hatch} width="7" height="7" patternUnits="userSpaceOnUse">
          <path d="M-1 8 8-1" stroke="currentColor" strokeWidth=".65" opacity=".52" />
        </pattern>
      </defs>
      <path d={`${signalLine}Z`} fill={`url(#${hatch})`} />
      <path d={signalLine} stroke="currentColor" strokeWidth="1.25" fill="none" />
      <circle cx="126" cy="5" r="4.5" fill="currentColor" />
    </svg>
  );
}

export function SnabbprovWorkFlow() {
  const t = useCopy();
  return (
    <section className="sp-work-flow" aria-label={t("Snabbprov workflow")}>
      <p className="sp-work-flow__label">
        <span aria-hidden="true">/</span> {t("Flow")}
      </p>
      <ol className="sp-work-flow__steps" role="list">
        {SNABBPROV.exhibit.workflow.map((step) => (
          <li key={step}>
            <span className="sp-work-flow__marker" aria-hidden="true" />
            <span>{t(step)}</span>
          </li>
        ))}
      </ol>
      <SignalChart />
    </section>
  );
}

function DraftMarks() {
  const id = useId();
  const grid = `${id}-grid`;
  const fade = `${id}-fade`;
  const rects = [
    [-32, 12, 114, 74],
    [597, 4, 173, 108],
    [1099, 13, 148, 123],
    [-40, 221, 119, 103],
    [608, 619, 181, 138],
    [1191, 533, 132, 148],
    [1589, 275, 118, 113],
    [1471, 698, 200, 158],
  ] as const;

  return (
    <svg
      className="sp-work-drafting__marks"
      viewBox="0 0 1672 860"
      preserveAspectRatio="none"
      focusable="false"
    >
      <defs>
        <pattern id={grid} width="19" height="19" patternUnits="userSpaceOnUse">
          <path d="M.5 0v19M0 .5h19" fill="none" stroke="currentColor" strokeWidth=".6" />
        </pattern>
        <radialGradient id={fade}>
          <stop offset=".14" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
      </defs>
      {rects.map(([x, y, width, height], index) => {
        const mask = `${id}-patch-${index}`;
        return (
          <g key={mask}>
            <mask id={mask}>
              <ellipse
                cx={x + width / 2}
                cy={y + height / 2}
                rx={width / 2}
                ry={height / 2}
                fill={`url(#${fade})`}
              />
            </mask>
            <rect
              x={x}
              y={y}
              width={width}
              height={height}
              mask={`url(#${mask})`}
              fill={`url(#${grid})`}
              opacity=".18"
            />
          </g>
        );
      })}
      <g fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M54 82h9m-4.5-4.5v9M1252 40h17m-8.5-8.5v17M29 595h18m-9-9v18M1633 752h18m-9-9v18" />
        <path d="M1260 67v52m0 15v67m-1223 392v-35M26 82H0" opacity=".18" />
        <path d="M1250 120h24m-13-3v6m334 632h22m-19-3v6m9-6v6m8-6v6" opacity=".33" />
      </g>
      <g stroke="currentColor" strokeWidth=".7" fill="none" opacity=".19">
        <path d="M88 364 151 329 214 364 151 399ZM108 353l63 35m-42-47 63 35m-83 1 64-35m-43 47 64-35" />
        <path d="m1080 713 49-27 49 27-49 27Zm16-9 49 27m-33-36 49 27m-65 0 48-27m-32 36 49-27" />
      </g>
      <path
        d="M271 64h12m9 0h5m1152 743h42m11 0h6m6 0h6"
        stroke="currentColor"
        strokeWidth=".8"
        strokeDasharray="1 4"
        opacity=".36"
      />
    </svg>
  );
}

export function SnabbprovWorkBackdrop() {
  return (
    <div className="sp-work-drafting" aria-hidden="true">
      <DraftMarks />
      <svg className="sp-work-drafting__top" viewBox="0 0 145 143" focusable="false">
        <g fill="none" stroke="currentColor" opacity=".16" strokeWidth=".7">
          <path d="M84 26 112 10l28 16-28 16Zm7-4 28 16m-21-20 28 16m-21-20 28 16M91 30l28-16m-21 20 28-16m-21 20 28-16" />
          <path d="m84 123 29-16 29 16-29 16Zm7-4 29 16m-22-20 29 16m-22-20 29 16m-43 0 29-16m-22 20 29-16m-22 20 29-16" />
        </g>
        <IsometricTile
          size={31}
          depth={0.3}
          tile={{ col: 0, row: 0, x: 13, y: 40, tone: 6, opacity: 0.29, shadow: 0 }}
        />
        <IsometricTile
          size={47}
          depth={0.49}
          tile={{ col: 0, row: 0, x: 46, y: 33, tone: 8, opacity: 0.69, shadow: 0 }}
        />
        <IsometricTile
          size={24}
          depth={0.34}
          tile={{ col: 0, row: 0, x: 16, y: 70, tone: 2, opacity: 0.64, shadow: 0 }}
        />
        <IsometricTile
          size={66}
          depth={0.48}
          tile={{ col: 0, row: 0, x: 86, y: 46, tone: 1, opacity: 0.73, shadow: 0 }}
        />
      </svg>
      <svg className="sp-work-drafting__bottom" viewBox="0 0 92 144" focusable="false">
        <IsometricTile
          size={51}
          depth={0.46}
          tile={{ col: 0, row: 0, x: -26, y: 1, tone: 7, opacity: 0.46, shadow: 0 }}
        />
        <IsometricTile
          size={44}
          depth={0.45}
          tile={{ col: 0, row: 0, x: 22, y: 42, tone: 2, opacity: 0.77, shadow: 0 }}
        />
        <IsometricTile
          size={61}
          depth={0.48}
          tile={{ col: 0, row: 0, x: -29, y: 49, tone: 1, opacity: 0.76, shadow: 0 }}
        />
        <IsometricTile
          size={50}
          depth={0.48}
          tile={{ col: 0, row: 0, x: 19, y: 95, tone: 6, opacity: 0.77, shadow: 0 }}
        />
      </svg>
    </div>
  );
}
