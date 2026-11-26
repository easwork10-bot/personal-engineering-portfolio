import { describe, expect, it } from "vitest";
import { HOME_SECTIONS, getActiveHomeSection, type HomeSection } from "./home-navigation";

describe("homepage section highlight", () => {
  const positions: readonly [HomeSection, number][] = [
    ["/work", 800],
    ["/academic", 2380],
    ["/lab", 1510],
    ["/lab", 1930],
    ["/about", 4090],
    ["/experience", 3210],
  ];
  const at = (scrollY: number) =>
    getActiveHomeSection(
      positions.map(([path, top]) => ({ path, top: top - scrollY })),
      100,
    );

  it("leaves Hero neutral and keeps the current section until the next reaches the header", () => {
    expect(at(0)).toBeNull();
    expect(at(699)).toBeNull();
    expect(at(700)).toBe("/work");
    expect(at(1409)).toBe("/work");
    expect(at(1410)).toBe("/lab");
  });

  it("uses positions independently of navigation order and works scrolling back up", () => {
    const offsets = [730, 1540, 1940, 2330, 3160, 4020, 3160, 2330, 1940, 1540, 100];
    expect(offsets.map(at)).toEqual([
      "/work",
      "/lab",
      "/lab",
      "/academic",
      "/experience",
      "/about",
      "/experience",
      "/academic",
      "/lab",
      "/lab",
      null,
    ]);
  });

  it("tracks both homepage Lab landmarks", () => {
    const labMarkers = HOME_SECTIONS.filter(([path]) => path === "/lab");
    expect(labMarkers.map(([, selector]) => selector)).toEqual([
      "#lab",
      "section[aria-labelledby='infra-feature-title']",
    ]);
  });
});
