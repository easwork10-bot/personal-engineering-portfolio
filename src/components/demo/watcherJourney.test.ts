import { describe, it, expect } from "vitest";
import { initialTour, tourReducer, watcherFixture } from "./productTourState";
describe("watcher creation journey", () => {
  it("persists the submitted configuration without polling", () => {
    let s = initialTour;
    for (const stage of [
      "account",
      "emailVerification",
      "identity",
      "providerConnection",
      "dashboard",
    ] as const) {
      s = tourReducer(s, { type: "run", stage });
      s = tourReducer(s, { type: "tick", delta: 100000 });
    }
    const watcher = { ...watcherFixture, timeTo: "16:00", email: false };
    s = tourReducer(s, { type: "run", stage: "watcherCreation", watcher });
    expect(s.steps.some((x) => x.node === "scheduler")).toBe(false);
    s = tourReducer(s, { type: "tick", delta: 100000 });
    expect(s.hasWatcher).toBe(true);
    expect(s.watcher).toEqual(watcher);
    expect(s.polls).toBe(0);
    expect(s.slots).toEqual([]);
    expect(s.view).toBe("watchers");
    s = tourReducer(s, { type: "replayWatcher" });
    expect(s.hasWatcher).toBe(true);
    expect(s.identityVerified).toBe(true);
    expect(s.watcher).toEqual(watcher);
  });
});
