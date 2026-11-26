import { useEffect, type RefObject } from "react";
import { useTilePointer } from "@/components/geometry/tile-interaction";

const motionPreference =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export function useAiLabLandscapeMotion(landscape: RefObject<HTMLDivElement | null>) {
  const { ref, x, y } = useTilePointer();

  useEffect(() => {
    const root = landscape.current;
    const canvas = ref.current;
    const section = root?.closest("section");
    if (!root || !canvas || !section) return;

    const preference = matchMedia(motionPreference);
    const foliage = new Map<SVGSVGElement, { leaf: SVGGElement; x: number; y: number }[]>();
    for (const leaf of root.querySelectorAll<SVGGElement>("[data-leaf-anchor]")) {
      const svg = leaf.ownerSVGElement;
      if (!svg) continue;
      const [x = 0, y = 0] = (leaf.getAttribute("data-leaf-anchor") ?? "").split(" ").map(Number);
      const leaves = foliage.get(svg) ?? [];
      leaves.push({ leaf, x, y });
      foliage.set(svg, leaves);
    }

    const moving = new Set<SVGGElement>();
    let frame: number | null = null;
    let visible = false;
    const clearDeflections = () => {
      for (const leaf of moving) leaf.style.removeProperty("transform");
      moving.clear();
    };
    const syncMotion = () => {
      root.toggleAttribute("data-falling", visible && !document.hidden && preference.matches);
      if (!visible || document.hidden || !preference.matches) clearDeflections();
    };

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            visible = entry?.isIntersecting ?? false;
            syncMotion();
          });
    observer?.observe(section);
    preference.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncMotion);

    function paint() {
      frame = null;
      const px = x.get();
      const py = y.get();
      if ((observer && !visible) || !preference.matches || document.hidden || px < 0 || py < 0) {
        clearDeflections();
        return;
      }
      const canvasMatrix = canvas?.getScreenCTM();
      if (!canvasMatrix) {
        clearDeflections();
        return;
      }

      const point = new DOMPoint(px, py).matrixTransform(canvasMatrix);
      const positions = [...foliage].map(([svg, leaves]) => ({
        leaves,
        matrix: svg.getScreenCTM(),
      }));
      for (const { matrix, leaves } of positions) {
        if (!matrix || !matrix.a || !matrix.d) continue;
        const pointer = point.matrixTransform(matrix.inverse());
        for (const { leaf, x, y } of leaves) {
          const dx = (x - pointer.x) * matrix.a;
          const dy = (y - pointer.y) * matrix.d;
          const distance = Math.hypot(dx, dy);
          const weight = Math.max(0, 1 - distance / 64) ** 2;
          if (weight < 0.01) {
            if (moving.delete(leaf)) leaf.style.removeProperty("transform");
            continue;
          }
          const push = weight / Math.max(distance, 1);
          const shiftX = (2.3 * dx * push) / matrix.a;
          const shiftY = (1.8 * dy * push) / matrix.d;
          const rotation = (dx < 0 ? -1 : 1) * 8 * weight;
          leaf.style.transform = `translate(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px) rotate(${rotation.toFixed(2)}deg)`;
          moving.add(leaf);
        }
      }
    }

    const schedule = () => {
      frame ??= requestAnimationFrame(paint);
    };
    const unsubscribeX = x.on("change", schedule);
    const unsubscribeY = y.on("change", schedule);

    return () => {
      unsubscribeX();
      unsubscribeY();
      observer?.disconnect();
      preference.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncMotion);
      if (frame !== null) cancelAnimationFrame(frame);
      clearDeflections();
      root.removeAttribute("data-falling");
    };
  }, [landscape, ref, x, y]);

  return ref;
}
