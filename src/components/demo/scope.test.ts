import { describe, it, expect } from "vitest";
import {
  userScopedAvailability,
  experimentState,
  scopeFor,
  canShareAvailability,
} from "./scopeScenario";
import { initialPlayback, playbackReducer } from "./usePlayback";
describe("user-scoped availability", () => {
  it("replays historical A/B/A results with separate requests and rejects global sharing", () => {
    let s = playbackReducer(initialPlayback, {
      type: "select",
      scenario: "user-scoped-availability",
    });
    expect(experimentState(s.index).results).toEqual([]);
    s = playbackReducer(s, { type: "start" });
    s = playbackReducer(s, { type: "tick", delta: 100000 });
    expect(s.status).toBe("complete");
    expect(experimentState(s.index)).toMatchObject({
      a: 11,
      b: 0,
      again: true,
      rejected: true,
      scoped: true,
      complete: true,
    });
    expect(experimentState(s.index).results).toEqual([
      "A · 11 SLOTS",
      "B · 0 SLOTS",
      "A · 11 SLOTS",
    ]);
    const steps = userScopedAvailability.steps;
    expect(steps.filter((s) => s.event === "PROVIDER_REQUEST_STARTED").map((s) => s.token)).toEqual(
      ["A REQUEST", "B REQUEST", "A REQUEST"],
    );
    expect(steps.findIndex((s) => s.event === "CROSS_USER_REUSE_REJECTED")).toBeLessThan(
      steps.findIndex((s) => s.token === "B REQUEST"),
    );
    expect(steps.filter((s) => s.event === "SCOPED_RESULT_STORED").map((s) => s.node)).toEqual([
      "cacheA",
      "cacheB",
      "cacheA",
    ]);
    s = playbackReducer(s, { type: "reset" });
    expect(experimentState(s.index).a).toBeNull();
  });
  it("permits sharing only within all four dimensions of the safe scope", () => {
    const a = scopeFor("A");
    expect(canShareAvailability(a, scopeFor("A"))).toBe(true);
    expect(canShareAvailability(a, scopeFor("B"))).toBe(false);
    for (const key of ["user", "providerContext", "canonicalQuery", "searchDay"] as const)
      expect(canShareAvailability(a, { ...a, [key]: "different" } as typeof a)).toBe(false);
  });
});
