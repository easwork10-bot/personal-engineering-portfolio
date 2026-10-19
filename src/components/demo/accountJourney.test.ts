import { describe, expect, it } from "vitest";
import { initialTour, tourReducer } from "./productTourState";
import { accountJourney } from "./accountJourney";
describe("account request journey", () => {
  it("keeps safe form values through pause, completion and replay", () => {
    let state = tourReducer(initialTour, {
      type: "run",
      stage: "account",
      account: { firstName: "Test", lastName: "Visitor", email: "demo@snabbprov.example" },
    });
    expect(state.steps).toHaveLength(accountJourney.length);
    state = tourReducer(state, { type: "toggle" });
    expect(tourReducer(state, { type: "tick", delta: 100000 })).toEqual(state);
    state = tourReducer(state, { type: "toggle" });
    state = tourReducer(state, { type: "tick", delta: 100000 });
    expect(state.view).toBe("emailVerification");
    expect(state.account.firstName).toBe("Test");
    expect(JSON.stringify(state.account)).not.toContain("password");
    state = tourReducer(state, { type: "replayAccount" });
    expect(state.view).toBe("emailVerification");
    expect(state.index).toBe(0);
    expect(state.status).toBe("running");
  });
  it("does not replay account during a later operation", () => {
    const state = { ...initialTour, operation: "identity" as const };
    expect(tourReducer(state, { type: "replayAccount" })).toBe(state);
  });
});
