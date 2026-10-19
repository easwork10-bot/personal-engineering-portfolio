import { describe, expect, it } from "vitest";
import { initialTour, tourReducer } from "./productTourState";
describe("identity journey", () => {
  it("saves without verifying or starting BankID; replays without clearing identity", () => {
    let s = initialTour;
    for (const stage of ["account", "emailVerification", "identity"] as const) {
      s = tourReducer(s, { type: "run", stage });
      s = tourReducer(s, { type: "tick", delta: 100000 });
    }
    expect(s.identitySaved).toBe(true);
    expect(s.identityVerified).toBe(false);
    expect(s.providerConnected).toBe(false);
    expect(s.operation).toBe("identity");
    expect(s.stage).toBe("providerConnection");
    expect(JSON.stringify(s)).not.toContain("000001010000");
    s = tourReducer(s, { type: "replayIdentity" });
    expect(s.identitySaved).toBe(true);
    expect(s.stage).toBe("providerConnection");
    expect(s.verifiedEmail).toBe(true);
    s = tourReducer(s, { type: "toggle" });
    expect(tourReducer(s, { type: "tick", delta: 100000 })).toEqual(s);
    expect(tourReducer(s, { type: "reset" }).stage).toBe("account");
  });
});
