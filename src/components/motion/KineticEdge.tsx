import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Decorative isometric cube fragments that sit in a section's outer whitespace.
 * Purely visual: absolute, pointer-events none, never affects layout.
 * Mask legend: R red · P pink · W off-white · L light gray · M mid gray · D graphite · . empty
 * Lowercase = faded tile.
 */
type Variant = "hero-left" | "hero-right" | "work-left" | "work-right" | "academic-left" | "academic-right";

const MASKS: Record<Variant, string[]> = {
  "hero-left": [
    "....P...",
    "...PRR..",
    ".PRRRP.w",
    "LPRPPW..",
    "LLMPWw..",
    "DMLLw...",
    "MDDLl...",
    ".LMWl.l.",
    "..LWw...",
    "...l....",
    ".....p..",
  ],
  "hero-right": [
    "......P.",
    "........",
    "..pPRR..",
    ".wPRRRP.",
    "..PPRPW.",
    "p.WLLMP.",
    "..LMDML.",
    ".lLDMLW.",
    "..wLMLL.",
    "...LWl..",
    "..l.Ll..",
    "....w...",
  ],
  "work-left": ["..p...", ".WLP..", "LLRl..", "MLl...", ".Lw...", "..l..."],
  "work-right": ["....P.", "..pPR.", ".wPRP.", "..LLM.", ".lLDL.", "..wL..", "...l.."],
  "academic-left": ["..p..", ".LP..", "WLl..", ".l..."],
  "academic-right": ["...P.", "..LL.", ".lMW.", "..w.."],
};

const TONE: Record<string, string> = {
  R: "var(--primary)",
  P: "color-mix(in oklch, var(--primary) 32%, white)",
  W: "oklch(0.985 0.002 106)",
  L: "oklch(0.88 0.003 106)",
  M: "oklch(0.7 0.004 250)",
  D: "color-mix(in oklch, var(--graphite) 80%, oklch(0.5 0.02 250))",
};

const POS: Record<Variant, string> = {
  "hero-left": "left-[-70px] top-6 lg:left-[-50px]",
  "hero-right": "right-[-80px] top-0 lg:right-[-60px]",
  "work-left": "left-[-40px] top-[38%]",
  "work-right": "right-[-50px] top-[55%]",
  "academic-left": "left-[-30px] top-[30%]",
  "academic-right": "right-[-30px] top-[12%]",
};

const S = 26; // cube edge in px
const W = S * 1.732; // iso width
function cubePath(x: number, y: number) {
  const h = S / 2;
  const top = `M${x},${y} L${x + W / 2},${y + h} L${x},${y + S} L${x - W / 2},${y + h} Z`;
  const left = `M${x - W / 2},${y + h} L${x},${y + S} L${x},${y + S * 2} L${x - W / 2},${y + S * 1.5} Z`;
  const right = `M${x + W / 2},${y + h} L${x},${y + S} L${x},${y + S * 2} L${x + W / 2},${y + S * 1.5} Z`;
  return { top, left, right };
}

export function KineticEdge({ variant }: { variant: Variant }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yRaw = useTransform(scrollYProgress, [0, 1], [8, -8]);
  const y = useSpring(yRaw, { stiffness: 60, damping: 20 });

  const mask = MASKS[variant];
  const isLeft = variant.endsWith("left");
  const cols = mask[0]!.length;
  const rows = mask.length;
  const width = cols * W + W;
  const height = rows * S * 0.75 + S * 2.5;

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const d = Math.hypot(dx, dy);
      const k = Math.max(0, 1 - d / 450);
      setOffset({ x: (-dx / (d || 1)) * 4 * k, y: (-dy / (d || 1)) * 4 * k });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduce]);

  const tiles: { key: string; x: number; y: number; tone: string; op: number; depth: number }[] = [];
  mask.forEach((row, r) =>
    [...row].forEach((ch, c) => {
      if (ch === ".") return;
      const up = ch.toUpperCase();
      // fade toward the page centre
      const inward = isLeft ? c / (cols - 1) : 1 - c / (cols - 1);
      let op = 1 - inward * 0.75;
      if (ch !== up) op *= 0.35;
      tiles.push({
        key: `${r}-${c}`,
        x: W / 2 + c * W + (r % 2) * (W / 2),
        y: r * S * 0.75,
        tone: TONE[up] ?? TONE.L!,
        op: Math.max(0.1, op),
        depth: 1 - inward,
      });
    }),
  );

  return (
    <motion.div
      ref={ref}
      aria-hidden
      style={reduce ? undefined : { y }}
      className={`kinetic-edge pointer-events-none absolute z-0 hidden select-none md:block ${POS[variant]} ${isLeft ? "origin-left" : "origin-right"} scale-[0.62] xl:scale-100`}
    >
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ overflow: "visible" }}>
        <defs>
          <filter id={`ke-shadow-${variant}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="black" floodOpacity="0.08" />
          </filter>
        </defs>
        {tiles.map((t) => {
          const p = cubePath(t.x, t.y);
          const mx = offset.x * (0.4 + t.depth);
          const my = offset.y * (0.4 + t.depth);
          return (
            <g
              key={t.key}
              opacity={t.op}
              filter={`url(#ke-shadow-${variant})`}
              style={{ transform: `translate(${mx}px, ${my}px)`, transition: "transform 500ms cubic-bezier(.2,.7,.2,1)" }}
            >
              <path d={p.left} fill={`color-mix(in oklch, ${t.tone} 78%, black)`} />
              <path d={p.right} fill={`color-mix(in oklch, ${t.tone} 90%, black)`} />
              <path d={p.top} fill={`color-mix(in oklch, ${t.tone} 82%, white)`} />
            </g>
          );
        })}
      </svg>
    </motion.div>
  );
}
