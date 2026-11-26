import { useEffect, type RefObject } from "react";
import type { useTilePointer } from "./tile-interaction";

/** [x, y, radius] of one exposed face region, in SVG user units. */
export type FieldPoint = readonly [number, number, number];

export interface FieldUnit {
  /** Matches the data-fid attribute of every element that belongs to this rigid volume. */
  fid: string;
  /** Matches a data-island group; its units share one small rigid translation. */
  island?: string;
  kind: "solid" | "glass" | "wire";
  /** Exposed regions only. A unit without any is fully occluded and stays inert. */
  pts: readonly FieldPoint[];
}

const REACH = 56;
const REST_LIMIT = -1000;
const MAX_SHIFT_X = 3;
const MAX_SHIFT_Y = 1.5;
const MAX_LIFT = 2;
const SETTLE = 0.004;

const proximity = (units: readonly FieldUnit[], px: number, py: number) =>
  units.map(({ pts }) => {
    let best = 0;
    for (const [x, y, r] of pts) {
      const falloff = Math.max(0, 1 - Math.max(0, Math.hypot(x - px, y - py) - r) / REACH);
      if (falloff > best) best = falloff;
    }
    return best * best;
  });

/**
 * Drives geometry-safe pointer feedback for connected volumes. Every unit is lit as one rigid
 * piece, and each island translates as one body, so faces never separate.
 * All writes are imperative and rAF-batched; React never re-renders on pointer movement.
 */
export function createProximityField(root: SVGSVGElement, units: readonly FieldUnit[]) {
  const elements = units.map(({ fid }) => [
    ...root.querySelectorAll<SVGElement>(`[data-fid="${fid}"]`),
  ]);
  const base = elements.map((group) => group.map((el) => Number(el.getAttribute("opacity") ?? 1)));
  const islandNames = [...new Set(units.flatMap((u) => (u.island ? [u.island] : [])))];
  const islandEls = new Map(
    islandNames.map((name) => [name, root.querySelector<SVGElement>(`[data-island="${name}"]`)]),
  );
  const centres = units.map(({ pts }) => {
    const n = Math.max(1, pts.length);
    return [pts.reduce((s, p) => s + p[0], 0) / n, pts.reduce((s, p) => s + p[1], 0) / n] as const;
  });
  const level = units.map(() => 0);
  const shift = new Map(islandNames.map((name) => [name, [0, 0] as [number, number]]));
  let target = units.map(() => 0);
  let islandTarget = new Map(islandNames.map((name) => [name, [0, 0] as [number, number]]));
  let frame = 0;
  let last = 0;

  const paint = (i: number) => {
    const unit = units[i]!;
    const hl = level[i]!;
    elements[i]!.forEach((el, k) => {
      if (hl < SETTLE) {
        el.style.removeProperty("--hl");
        el.style.removeProperty("opacity");
        el.style.removeProperty("filter");
        return;
      }
      const opacity = base[i]![k]!;
      el.style.setProperty("--hl", hl.toFixed(3));
      if (unit.kind === "solid") {
        el.style.filter = `brightness(${(1 + 0.18 * hl).toFixed(3)})`;
        if (opacity < 1) el.style.opacity = String(Math.min(1, opacity + 0.2 * hl));
      } else {
        el.style.opacity = String(Math.min(1, opacity + (unit.kind === "glass" ? 0.22 : 0.4) * hl));
      }
    });
  };

  const retarget = (px: number, py: number) => {
    target = proximity(units, px, py);
    islandTarget = new Map(
      islandNames.map((name) => {
        let peak = 0;
        let dx = 0;
        let dy = 0;
        let sum = 0;
        units.forEach((unit, i) => {
          if (unit.island !== name || !target[i]) return;
          const w = target[i]!;
          peak = Math.max(peak, w);
          dx += (centres[i]![0] - px) * w;
          dy += (centres[i]![1] - py) * w;
          sum += w;
        });
        const length = Math.hypot(dx, dy);
        if (!sum || !length) return [name, [0, 0] as [number, number]];
        return [
          name,
          [
            (dx / length) * MAX_SHIFT_X * peak,
            (dy / length) * MAX_SHIFT_Y * peak - MAX_LIFT * peak,
          ],
        ];
      }),
    );
  };

  const tick = (now: number) => {
    const elapsed = (now - last) / 1000;
    const dt = elapsed > 0 ? Math.min(0.05, elapsed) : 0.016;
    last = now;
    const ease = 1 - Math.exp(-dt * 11);
    let moving = false;
    units.forEach((_, i) => {
      const next = level[i]! + (target[i]! - level[i]!) * ease;
      const settled = Math.abs(target[i]! - next) < SETTLE;
      const value = settled ? target[i]! : next;
      if (value !== level[i]) {
        level[i] = value;
        paint(i);
      }
      if (!settled) moving = true;
    });
    islandNames.forEach((name) => {
      const el = islandEls.get(name);
      const [cx, cy] = shift.get(name)!;
      const [tx, ty] = islandTarget.get(name)!;
      const nx = cx + (tx - cx) * ease;
      const ny = cy + (ty - cy) * ease;
      const settled = Math.hypot(tx - nx, ty - ny) < 0.01;
      const out: [number, number] = settled ? [tx, ty] : [nx, ny];
      shift.set(name, out);
      if (el) {
        if (out[0] === 0 && out[1] === 0) el.style.removeProperty("transform");
        else el.style.transform = `translate(${out[0].toFixed(3)}px, ${out[1].toFixed(3)}px)`;
      }
      if (!settled) moving = true;
    });
    frame = moving ? requestAnimationFrame(tick) : 0;
  };

  return {
    update(px: number, py: number) {
      retarget(px < REST_LIMIT ? Infinity : px, py < REST_LIMIT ? Infinity : py);
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    },
    dispose() {
      cancelAnimationFrame(frame);
      frame = 0;
      level.fill(0);
      units.forEach((_, index) => paint(index));
      islandEls.forEach((element) => element?.style.removeProperty("transform"));
    },
  };
}

/** Subscribes the field to the pointer MotionValues already maintained by useTilePointer. */
export function useProximityField(
  pointer: ReturnType<typeof useTilePointer>,
  svg: RefObject<SVGSVGElement | null>,
  units: readonly FieldUnit[],
) {
  useEffect(() => {
    const root = svg.current;
    if (!root) return;
    const field = createProximityField(root, units);
    const sync = () => field.update(pointer.x.get(), pointer.y.get());
    const stops = [pointer.x.on("change", sync), pointer.y.on("change", sync)];
    return () => {
      stops.forEach((stop) => stop());
      field.dispose();
    };
  }, [pointer, svg, units]);
}
