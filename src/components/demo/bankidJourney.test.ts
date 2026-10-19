import { describe, it, expect } from "vitest";
import { initialTour, tourReducer } from "./productTourState";
import { bankidJourney } from "./bankidJourney";
describe("BankID journey", () => {
  it("connects and verifies automatically but stops before dashboard", () => {
    let s = initialTour;
    for (const stage of ["account", "emailVerification", "identity"] as const) {
      s = tourReducer(s, { type: "run", stage });
      s = tourReducer(s, { type: "tick", delta: 100000 });
    }
    s = tourReducer(s, { type: "run", stage: "providerConnection" });
    expect(s.steps.map((x) => x.token)).toEqual(bankidJourney.map((x) => x.kind));
    expect(s.identityVerified).toBe(false);
    s = tourReducer(s, { type: "tick", delta: 100000 });
    expect(s.providerConnected).toBe(true);
    expect(s.identityVerified).toBe(true);
    expect(s.view).toBe("providerIdentity");
    expect(s.hasWatcher).toBe(false);
    s = tourReducer(s, { type: "replayBankid" });
    expect(s.identityVerified).toBe(true);
    expect(s.identitySaved).toBe(true);
    expect(s.index).toBe(0);
  });
});
