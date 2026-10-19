import { describe, it, expect } from "vitest";
import {
  initialTour,
  tourReducer,
  type ProductTourState,
  type TourStage,
} from "./productTourState";
const finish = (s: ProductTourState) => tourReducer(s, { type: "tick", delta: 100000 });
const product = (s: ProductTourState) => ({
  account: s.account,
  stage: s.stage,
  view: s.view,
  verifiedEmail: s.verifiedEmail,
  identitySaved: s.identitySaved,
  identityVerified: s.identityVerified,
  providerConnected: s.providerConnected,
  hasWatcher: s.hasWatcher,
  watcher: s.watcher,
  slots: s.slots,
  polls: s.polls,
  added: s.added,
  notification: s.notification,
  deliveryChannels: s.deliveryChannels,
  bookingLoaded: s.bookingLoaded,
  settingsVisited: s.settingsVisited,
  passwordChanges: s.passwordChanges,
  quietHours: s.quietHours,
  complete: s.complete,
});
describe("integrated tour continuity", () => {
  it("replays every committed technical journey without rolling back or duplicating product state", () => {
    let s = initialTour;
    for (const stage of [
      "account",
      "emailVerification",
      "identity",
      "providerConnection",
      "dashboard",
      "watcherCreation",
      "monitoring",
      "availability",
      "newTime",
    ] as TourStage[]) {
      s = finish(tourReducer(s, { type: "run", stage }));
      const before = product(s);
      s = tourReducer(s, { type: "replay" });
      expect(product(s)).toEqual(before);
      s = finish(s);
      expect(product(s)).toEqual(before);
    }
    for (const view of ["bookings", "settings"] as const) {
      s = finish(tourReducer(s, { type: "navigate", view }));
      const before = product(s);
      s = finish(tourReducer(s, { type: "replay" }));
      expect(product(s)).toEqual(before);
    }
    s = finish(tourReducer(s, { type: "settingsAction", action: "password" }));
    const before = product(s);
    s = finish(tourReducer(s, { type: "replay" }));
    expect(product(s)).toEqual(before);
    expect(s.passwordChanges).toBe(1);
    s = finish(tourReducer(s, { type: "run", stage: "complete" }));
    expect(s.complete).toBe(true);
  });
  it("retains delivery-time channels after preferences change and resets all fixture state", () => {
    let s = initialTour;
    for (const stage of [
      "account",
      "emailVerification",
      "identity",
      "providerConnection",
      "dashboard",
      "watcherCreation",
      "monitoring",
      "availability",
      "newTime",
    ] as TourStage[])
      s = finish(tourReducer(s, { type: "run", stage }));
    expect(s.deliveryChannels).toEqual({ email: true, inApp: true });
    s = finish(tourReducer(s, { type: "navigate", view: "settings" }));
    s = finish(
      tourReducer(s, {
        type: "settingsAction",
        action: "notifications",
        draft: { email: false, inApp: false, quietHours: null },
      }),
    );
    expect(s.watcher.email).toBe(false);
    expect(s.deliveryChannels).toEqual({ email: true, inApp: true });
    expect(s.notification).toBe(true);
    const reset = tourReducer(s, { type: "reset" });
    expect(reset.deliveryChannels).toBeNull();
    expect(reset.slots).toEqual([]);
    expect(reset.hasWatcher).toBe(false);
  });
});
