/** Research figure: deviation vectors on a coordinate grid. Schematic, not thesis data. */
const POINTS = Array.from({ length: 48 }, (_, i) => {
  const x = (i % 8) * 40 + 30;
  const y = Math.floor(i / 8) * 36 + 26;
  const a = Math.sin(i * 1.7) * 1.4 + Math.cos(i * 0.6);
  const m = 8 + ((i * 37) % 11);
  return { x, y, dx: Math.cos(a) * m, dy: Math.sin(a) * m, hi: m > 16 };
});

export function ThesisFrame() {
  return (
    <figure className="border bg-surface">
      <div className="label-mono flex justify-between border-b px-4 py-2.5 text-[10px] text-muted-foreground">
        <span>Fig. A — Transformation deviation</span>
        <span className="text-academic">2D view</span>
      </div>
      <svg
        viewBox="0 0 340 240"
        className="block w-full"
        role="img"
        aria-label="Schematic deviation vector field"
      >
        {Array.from({ length: 9 }, (_, i) => (
          <line
            key={`v${i}`}
            x1={i * 40 + 10}
            y1="0"
            x2={i * 40 + 10}
            y2="240"
            className="stroke-border"
            strokeWidth="0.5"
          />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line
            key={`h${i}`}
            x1="0"
            y1={i * 36 + 8}
            x2="340"
            y2={i * 36 + 8}
            className="stroke-border"
            strokeWidth="0.5"
          />
        ))}
        {POINTS.map((p, i) => (
          <g key={i}>
            <circle
              cx={p.x}
              cy={p.y}
              r={p.hi ? 9 : 5}
              className={p.hi ? "fill-academic/15" : "fill-academic/5"}
            />
            <line
              x1={p.x}
              y1={p.y}
              x2={p.x + p.dx}
              y2={p.y + p.dy}
              className={p.hi ? "stroke-primary" : "stroke-academic"}
              strokeWidth="1.2"
            />
            <circle cx={p.x} cy={p.y} r="1.4" className="fill-foreground" />
          </g>
        ))}
      </svg>
      <figcaption className="label-mono border-t px-4 py-2.5 text-[10px] text-muted-foreground">
        Schematic illustration — not thesis results
      </figcaption>
    </figure>
  );
}
