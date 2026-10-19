import { BrowserFrame } from "@/components/previews/BrowserPreview";

const SIGNALS = [
  { id: "SIGNAL A", direction: "INBOUND", x: 240, y: 155 },
  { id: "SIGNAL B", direction: "OUTBOUND", x: 420, y: 250 },
  { id: "SIGNAL C", direction: "INBOUND", x: 180, y: 330 },
];

/** Abstract, deliberately non-geocoded exhibit; no production results or verified moves. */
export function FlyttRadarPreview() {
  return (
    <BrowserFrame url="flyttradar / signals · illustrative concept data">
      <div className="flytt-exhibit grid md:grid-cols-[190px_minmax(0,1fr)]">
        <aside className="min-w-0 bg-graphite p-5 text-graphite-foreground">
          <div className="font-display text-lg">
            FlyttRadar<span className="text-primary">/</span>
          </div>
          <p className="label-mono mt-2 text-graphite-foreground/60">Data / Geo / Signals</p>
          <div className="label-mono mt-7 border-b border-line-dark pb-3">
            Ranked signals / Concept
          </div>
          <ol>
            {SIGNALS.map((signal, i) => (
              <li
                key={signal.id}
                className="grid grid-cols-[24px_minmax(0,1fr)] gap-2 border-b border-line-dark py-4"
              >
                <span className="label-mono text-primary">0{i + 1}</span>
                <div className="min-w-0">
                  <p className="label-mono">{signal.id}</p>
                  <p className="label-mono mt-2 text-[9px] text-graphite-foreground/60">
                    {signal.direction}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="label-mono mt-6 text-[9px] text-graphite-foreground/60">
            FlyttSignal / Data engine
          </p>
        </aside>
        <div className="grid min-w-0 lg:grid-cols-[minmax(0,1fr)_190px]">
          <div className="relative min-w-0 bg-background">
            <div className="label-mono absolute top-4 left-4 z-10 text-muted-foreground">
              Geographic signal map
            </div>
            <svg
              viewBox="0 0 600 460"
              role="img"
              aria-label="Abstract geographic signal map with conceptual points and clusters"
              className="flytt-map h-full w-full"
            >
              <path
                d="M280 -20 C220 90 370 140 295 235 S300 355 230 480 L315 480 C390 350 360 300 365 235 S300 70 360 -20Z"
                className="fill-academic/15"
              />
              <g className="fill-none stroke-border" strokeWidth="2">
                <path d="M-20 80L190 100 400 30 620 100M-20 190L130 160 270 180 490 140 620 180M-20 300L210 270 450 310 620 260M-20 410L190 390 390 430 620 360" />
                <path d="M75 -20L110 200 50 480M180 -20L200 170 165 290 195 480M450 -20L400 200 440 480M550 -20L510 250 570 480" />
              </g>
              <g className="fill-primary/5 stroke-primary/25" strokeDasharray="4 5">
                <circle cx="240" cy="155" r="52" />
                <circle cx="420" cy="250" r="65" />
              </g>
              {SIGNALS.map(({ id, x, y }, i) => (
                <g key={id}>
                  <circle cx={x} cy={y} r="17" className="fill-primary/15" />
                  <circle cx={x} cy={y} r="6" className="fill-primary" />
                  <text x={x + 24} y={y + 4} className="fill-foreground font-mono text-[12px]">
                    0{i + 1}
                  </text>
                </g>
              ))}
              <g className="fill-academic">
                <circle cx="216" cy="130" r="4" />
                <circle cx="260" cy="180" r="4" />
                <circle cx="450" cy="230" r="4" />
                <circle cx="400" cy="282" r="4" />
              </g>
            </svg>
            <p className="label-mono absolute bottom-4 left-4 text-[9px] text-muted-foreground">
              Abstract geography / No verified moves
            </p>
          </div>
          <div className="min-w-0 border-t p-5 lg:border-t-0 lg:border-l">
            <p className="label-mono text-primary">Signal A / Inbound</p>
            <h3 className="mt-5 font-display text-xl">FlyttScore</h3>
            <p className="label-mono mt-2 text-[9px] text-muted-foreground">Decision support</p>
            <dl className="mt-6">
              {[
                ["Evidence", "Observed facts"],
                ["Timing", "Directional window"],
                ["Data Quality", "Traceable sources"],
              ].map(([label, value]) => (
                <div key={label} className="border-t py-4">
                  <dt className="label-mono text-[10px]">{label}</dt>
                  <dd className="mt-2 text-xs text-muted-foreground">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="label-mono mt-3 text-[9px] text-muted-foreground">
              Illustrative / Concept data
            </p>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}
