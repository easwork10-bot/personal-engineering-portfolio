import { useEffect, useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { TileData } from "./tile-data";

const REST = -10000;
const spring = { stiffness: 170, damping: 22, mass: 0.65 };

/** Observe the section without intercepting links or making decorative SVG focusable. */
export function useTilePointer() {
  const ref = useRef<SVGSVGElement>(null);
  const x = useMotionValue(REST);
  const y = useMotionValue(REST);
  useEffect(() => {
    const svg = ref.current;
    const section = svg?.closest("section");
    if (!svg || !section) return;
    const preference = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const reset = () => {
      x.set(REST);
      y.set(REST);
    };
    const move = (event: PointerEvent) => {
      if (!preference.matches || event.pointerType !== "mouse") {
        reset();
        return;
      }
      const matrix = svg.getScreenCTM();
      if (!matrix) return;
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
      x.set(point.x);
      y.set(point.y);
    };
    section.addEventListener("pointermove", move, { passive: true });
    section.addEventListener("pointerleave", reset);
    section.addEventListener("pointercancel", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", reset, { passive: true, capture: true });
    preference.addEventListener("change", reset);
    return () => {
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", reset);
      section.removeEventListener("pointercancel", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", reset, true);
      preference.removeEventListener("change", reset);
    };
  }, [x, y]);
  return { ref, x, y };
}

export function InteractiveTile({
  tile,
  pointer,
  children,
}: {
  tile: TileData;
  pointer: ReturnType<typeof useTilePointer>;
  children: ReactNode;
}) {
  const cx = (tile.x ?? 0) + 23 * (tile.scale ?? 1);
  const cy = (tile.y ?? 0) + 12 * (tile.scale ?? 1);
  return (
    <InteractiveSvgGroup centerX={cx} centerY={cy} pointer={pointer}>
      {children}
    </InteractiveSvgGroup>
  );
}

export function InteractiveSvgGroup({
  centerX,
  centerY,
  pointer,
  children,
}: {
  centerX: number;
  centerY: number;
  pointer: ReturnType<typeof useTilePointer>;
  children: ReactNode;
}) {
  const weight = useTransform(() => {
    const distance = Math.hypot(centerX - pointer.x.get(), centerY - pointer.y.get());
    return Math.max(0, 1 - distance / 125) ** 2;
  });
  const targetX = useTransform(
    () =>
      ((centerX - pointer.x.get()) /
        Math.max(1, Math.hypot(centerX - pointer.x.get(), centerY - pointer.y.get()))) *
      6 *
      weight.get(),
  );
  const targetY = useTransform(
    () =>
      (((centerY - pointer.y.get()) /
        Math.max(1, Math.hypot(centerX - pointer.x.get(), centerY - pointer.y.get()))) *
        3 -
        5) *
      weight.get(),
  );
  const x = useSpring(targetX, spring);
  const y = useSpring(targetY, spring);
  return <motion.g style={{ x, y }}>{children}</motion.g>;
}
