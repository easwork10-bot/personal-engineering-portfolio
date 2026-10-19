import { describe, expect, it } from "vitest";
import { initialTour, tourReducer } from "./productTourState";
import { emailJourney } from "./emailJourney";
describe("verification journey", () => {
  it("verifies only after the response, preserves account, and replays safely", () => {
    let s = tourReducer(initialTour, { type: "run", stage: "account" });
    s = tourReducer(s, { type: "tick", delta: 100000 });
    expect(s.stage).toBe("emailVerification");
    s = tourReducer(s, { type: "run", stage: "emailVerification" });
    expect(s.steps).toHaveLength(emailJourney.length);
    expect(s.verifiedEmail).toBe(false);
    s = tourReducer(s, { type: "toggle" });
    expect(tourReducer(s, { type: "tick", delta: 100000 })).toEqual(s);
    s = tourReducer(s, { type: "speed", value: 1.5 });
    s = tourReducer(s, { type: "toggle" });
    s = tourReducer(s, { type: "tick", delta: 100000 });
    expect(s.verifiedEmail).toBe(true);
    expect(s.stage).toBe("identity");
    expect(s.operation).toBe("emailVerification");
    expect(s.identitySaved).toBe(false);
    expect(JSON.stringify(s)).not.toContain("123456");
    s = tourReducer(s, { type: "replayEmail" });
    expect(s.stage).toBe("identity");
    expect(s.verifiedEmail).toBe(true);
    expect(s.index).toBe(0);
    expect(s.account).toEqual(initialTour.account);
    expect(tourReducer(s, { type: "reset" }).operation).toBe(null);
  });
  it("rejects verification replay from other operations", () => {
    expect(tourReducer(initialTour, { type: "replayEmail" })).toBe(initialTour);
  });
});
