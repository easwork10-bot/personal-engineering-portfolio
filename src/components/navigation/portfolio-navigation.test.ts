import { describe, expect, it } from "vitest";
import { getCurrentPortfolioLink, NAV } from "./portfolio-navigation";

describe("shared portfolio navigation", () => {
  it("uses exact leaf routes even when the homepage observer has a section", () => {
    for (const { to } of NAV) {
      expect(getCurrentPortfolioLink(to, "/work")).toEqual({ to, current: "page" });
    }
    expect(getCurrentPortfolioLink("/academic/", null)).toEqual({
      to: "/academic",
      current: "page",
    });
  });

  it("keeps the homepage Hero neutral and uses location for visible sections", () => {
    expect(getCurrentPortfolioLink("/", null)).toBeNull();
    expect(getCurrentPortfolioLink("/", "/lab")).toEqual({ to: "/lab", current: "location" });
  });

  it("marks known demos as locations under Work and leaves unmatched paths neutral", () => {
    for (const path of [
      "/work/snabbprov/demo",
      "/work/snabbprov/demo/qr",
      "/work/flyttradar/demo",
    ]) {
      expect(getCurrentPortfolioLink(path, "/about")).toEqual({ to: "/work", current: "location" });
    }
    expect(getCurrentPortfolioLink("/work/unknown", "/work")).toBeNull();
  });
});
