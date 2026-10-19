import { describe, it, expect } from "vitest";
import {
  initialTour,
  tourReducer,
  firstProviderSlots,
  matchingSlots,
  watcherFixture,
} from "./productTourState";
describe("first monitoring journey", () => {
  it("requires watcher and commits filtered state without notification", () => {
    expect(
      tourReducer({ ...initialTour, stage: "monitoring" }, { type: "run", stage: "monitoring" }),
    ).toEqual({ ...initialTour, stage: "monitoring" });
    const s = {
      ...initialTour,
      hasWatcher: true,
      stage: "monitoring" as const,
      view: "watchers" as const,
    };
    let result = tourReducer(s, { type: "run", stage: "monitoring" });
    expect(result.steps[0]?.node).toBe("postgres");
    result = tourReducer(result, { type: "tick", delta: 100000 });
    expect(result.slots).toHaveLength(3);
    expect(result.polls).toBe(1);
    expect(result.notification).toBe(false);
    expect(result.added).toEqual([]);
    expect(result.view).toBe("watchers");
    result = tourReducer(result, { type: "replayMonitoring" });
    expect(result.slots).toHaveLength(3);
    expect(result.hasWatcher).toBe(true);
    expect(result.polls).toBe(1);
  });
  it("filters actual fixture rows against changed preferences", () => {
    expect(matchingSlots(firstProviderSlots, { ...watcherFixture, timeTo: "10:00" })).toHaveLength(
      1,
    );
    expect(
      matchingSlots(firstProviderSlots, { ...watcherFixture, excluded: "2026-11-16" }),
    ).toHaveLength(0);
    expect(matchingSlots(firstProviderSlots, { ...watcherFixture, timeTo: "20:00" })).toHaveLength(
      4,
    );
  });
});
