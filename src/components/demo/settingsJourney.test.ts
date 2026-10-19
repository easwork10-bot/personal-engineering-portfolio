import { describe, it, expect } from "vitest";
import { initialTour, tourReducer, type ProductTourState } from "./productTourState";
const ready: ProductTourState = {
  ...initialTour,
  stage: "notifications",
  view: "settings",
  identityVerified: true,
  providerConnected: true,
  verifiedEmail: true,
  hasWatcher: true,
  polls: 2,
  deliveryResolved: true,
  bookingLoaded: true,
  notification: true,
};
const finish = (s: ProductTourState) => tourReducer(s, { type: "tick", delta: 100000 });
describe("Settings and completion", () => {
  it("commits names only after playback and leaves identity intact", () => {
    let s = tourReducer(ready, {
      type: "settingsAction",
      action: "profile",
      draft: { firstName: "Example", lastName: "Visitor" },
    });
    expect(s.account.firstName).toBe("Demo");
    s = finish(s);
    expect(s.account.firstName).toBe("Example");
    expect(s.identityVerified).toBe(true);
  });
  it("stores watcher preferences independently from past delivery and rejects invalid quiet hours", () => {
    let s = tourReducer(ready, {
      type: "settingsAction",
      action: "notifications",
      draft: { email: false, inApp: true, quietHours: { start: "22:00", end: "07:00" } },
    });
    expect(s.watcher.email).toBe(true);
    s = finish(s);
    expect(s.watcher.email).toBe(false);
    expect(s.notification).toBe(true);
    expect(s.quietHours?.start).toBe("22:00");
    expect(
      tourReducer(s, {
        type: "settingsAction",
        action: "notifications",
        draft: { quietHours: { start: "22:00", end: "22:00" } },
      }).error,
    ).toBeTruthy();
  });
  it("refresh and password change preserve provider and identity state", () => {
    for (const action of ["refresh", "password", "reconnect"] as const) {
      const s = finish(tourReducer(ready, { type: "settingsAction", action }));
      expect(s.providerConnected).toBe(true);
      expect(s.identityVerified).toBe(true);
      expect(s.signedOut).toBe(false);
      expect(s.passwordChanges).toBe(action === "password" ? 1 : 0);
    }
  });
  it("sign out hides authenticated state until explicit demo restoration", () => {
    const s = finish(tourReducer(ready, { type: "settingsAction", action: "logout" }));
    expect(s.signedOut).toBe(true);
    expect(s.providerConnected).toBe(true);
    expect(tourReducer(s, { type: "navigate", view: "bookings" })).toEqual(s);
    expect(tourReducer(s, { type: "restoreDemo" }).signedOut).toBe(false);
  });
  it("completion requires preceding milestones and Settings; reset clears changes", () => {
    expect(tourReducer(ready, { type: "run", stage: "complete" })).toEqual(ready);
    let s = finish(tourReducer(ready, { type: "navigate", view: "settings" }));
    expect(s.settingsVisited).toBe(true);
    s = finish(tourReducer(s, { type: "run", stage: "complete" }));
    expect(s.complete).toBe(true);
    expect(tourReducer(s, { type: "reset" }).quietHours).toBeNull();
  });
});
