import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { HeroArchitecture, HERO_SIDES } from "./HeroArchitecture";
import { createProximityField } from "./proximity-field";

describe("hero pointer coverage", () => {
  it.each(["left", "right"] as const)("gives every exposed %s volume one target", (side) => {
    const { cluster, glass, units, wires, loose, pinned } = HERO_SIDES[side];
    const exposed = [...cluster, ...glass].filter((c) => c.exposed).length;
    const targets = units
      .filter((u) => u.fid.startsWith("main:") || u.fid.startsWith("glass:"))
      .reduce((n, u) => n + u.pts.length, 0);

    expect(exposed).toBeGreaterThan(0);
    expect(targets).toBe(exposed);
    expect(units.filter((u) => u.fid.startsWith("wire:"))).toHaveLength(wires.length);
    expect(units.filter((u) => u.fid.startsWith("loose:"))).toHaveLength(pinned.size);
    expect(loose.length).toBeGreaterThan(pinned.size);
  });

  it("keeps fully occluded voxels out of the target set", () => {
    const hidden = [...HERO_SIDES.left.cluster, ...HERO_SIDES.right.cluster].filter(
      (c) => !c.exposed,
    );
    expect(hidden.length).toBeGreaterThan(0);
  });

  it("leaves the rest state untouched and returns to it after the pointer leaves", () => {
    document.body.innerHTML = renderToStaticMarkup(
      createElement(HeroArchitecture, { side: "right" }),
    );
    const svg = document.querySelector("svg") as unknown as SVGSVGElement;
    const unit = HERO_SIDES.right.units.find((u) => u.fid.startsWith("main:") && u.pts.length)!;
    const [x, y] = unit.pts[0]!;
    const island = svg.querySelector<SVGElement>('[data-island="main"]')!;
    const lit = svg.querySelector<SVGElement>(`[data-fid="${unit.fid}"]`)!;
    expect(lit.getAttribute("style") ?? "").not.toContain("--hl");

    const frames: FrameRequestCallback[] = [];
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => frames.push(cb));
    vi.stubGlobal("cancelAnimationFrame", () => {});
    const field = createProximityField(svg, HERO_SIDES.right.units);
    const run = (n: number) => {
      for (let i = 0; i < n; i++) frames.splice(0).forEach((cb) => cb((i + 1) * 40));
    };
    field.update(x, y);
    run(40);
    expect(Number(lit.style.getPropertyValue("--hl"))).toBeGreaterThan(0.9);
    expect(island.style.transform).toContain("translate");

    field.update(-10000, -10000);
    run(60);
    expect(lit.style.getPropertyValue("--hl")).toBe("");
    expect(island.style.transform).toBe("");
    expect(frames).toHaveLength(0);
    field.dispose();
    vi.unstubAllGlobals();
  });
});

describe("hero architecture layers", () => {
  it.each(["left", "right"] as const)("draws the %s voxel cluster behind loose cubes", (side) => {
    const markup = renderToStaticMarkup(createElement(HeroArchitecture, { side }));
    const cluster = markup.indexOf('data-layer="voxel-cluster"');
    const loose = markup.indexOf('data-layer="loose-cubes"');

    expect(cluster).toBeGreaterThan(-1);
    expect(loose).toBeGreaterThan(cluster);
  });
});
