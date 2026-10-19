import { describe, it, expect } from "vitest";
import {
  initialTour,
  tourReducer,
  tourEvents,
  watcherFixture,
  matchingSlots,
  tourSlots,
  addedSlot,
  type ProductTourState,
  type TourStage,
} from "./productTourState";
const run = (s: ProductTourState, stage: TourStage) =>
  tourReducer(tourReducer(s, { type: "run", stage }), { type: "tick", delta: 100000 });
function onboard() {
  let s = initialTour;
  for (const stage of [
    "account",
    "emailVerification",
    "identity",
    "providerConnection",
    "providerIdentity",
    "dashboard",
    "watcherCreation",
  ] as const)
    s = run(s, stage);
  return s;
}
describe("product tour", () => {
  it("requires user actions and commits onboarding only after the technical sequence", () => {
    expect(tourReducer(initialTour, { type: "run", stage: "monitoring" })).toEqual(initialTour);
    let s = tourReducer(initialTour, { type: "run", stage: "account" });
    expect(s.stage).toBe("account");
    expect(s.status).toBe("running");
    s = tourReducer(s, { type: "tick", delta: 100000 });
    expect(s.stage).toBe("emailVerification");
    expect(s.verifiedEmail).toBe(false);
    expect(tourReducer(s, { type: "tick", delta: 100000 })).toEqual(s);
    s = onboard();
    expect(s).toMatchObject({
      hasWatcher: true,
      identitySaved: true,
      identityVerified: true,
      providerConnected: true,
      verifiedEmail: true,
      stage: "monitoring",
    });
    expect(JSON.stringify(s)).not.toContain("00000000-0000");
    expect(JSON.stringify(s)).not.toContain("Demo-only-123!");
  });
  it("keeps snapshot and added-only delivery separate through the complete journey", () => {
    let s = run(onboard(), "monitoring");
    expect(s.slots).toHaveLength(3);
    expect(s.notification).toBe(false);
    s = run(s, "availability");
    expect(s.slots).toHaveLength(4);
    expect(s.added).toEqual([addedSlot]);
    expect(s.notification).toBe(false);
    s = run(s, "newTime");
    expect(s.notification).toBe(true);
    const events = tourEvents(s).filter((e) =>
      ["NEW_TIME_FOUND", "EMAIL_DELIVERY_QUEUED"].includes(e.step.event),
    );
    expect(events.every((e) => e.step.token === "13:30")).toBe(true);
    s = tourReducer(s, { type: "navigate", view: "bookings" });
    s = tourReducer(s, { type: "tick", delta: 100000 });
    expect(s.bookingLoaded).toBe(true);
    s = tourReducer(s, { type: "navigate", view: "bookings" });
    expect(s.steps.some((e) => e.node === "provider")).toBe(false);
    s = tourReducer(s, { type: "tick", delta: 100000 });
    s = tourReducer(s, { type: "navigate", view: "settings" });
    s = tourReducer(s, { type: "tick", delta: 100000 });
    s = run(s, "complete");
    expect(s.complete).toBe(true);
    expect(s.hasWatcher).toBe(true);
  });
  it("filters the actual watcher configuration and never notifies for a zero-addition search", () => {
    expect(matchingSlots(tourSlots, { ...watcherFixture, licence: "BE" })).toEqual([]);
    expect(matchingSlots(tourSlots, { ...watcherFixture, weekdays: ["Tue"] })).toEqual([]);
    expect(matchingSlots(tourSlots, { ...watcherFixture, excluded: "2026-11-16" })).toEqual([]);
    let s = onboard();
    s = { ...s, watcher: { ...watcherFixture, timeTo: "12:00" } };
    s = run(s, "monitoring");
    expect(s.slots.map((x) => x.time)).toEqual(["09:00", "11:00"]);
    s = run(s, "availability");
    expect(s.added).toEqual([]);
    s = run(s, "newTime");
    expect(s.notification).toBe(false);
    expect(tourEvents(s).some((e) => e.step.event === "EMAIL_DELIVERY_QUEUED")).toBe(false);
  });
  it("supports pause, speed, reset and rejects navigation during a pending transaction", () => {
    let s = tourReducer(initialTour, { type: "run", stage: "account" });
    expect(tourReducer(s, { type: "navigate", view: "bookings" })).toEqual(s);
    s = tourReducer(s, { type: "toggle" });
    expect(tourReducer(s, { type: "tick", delta: 100000 })).toEqual(s);
    s = tourReducer(s, { type: "speed", value: 1.5 });
    expect(s.speed).toBe(1.5);
    s = tourReducer(s, { type: "reset" });
    expect(s.stage).toBe("account");
    expect(tourEvents(s)).toEqual([]);
  });
  it("cannot complete before delivery is resolved, and retains the previous trace on the no-addition branch", () => {
    let s = onboard();
    s = { ...s, watcher: { ...watcherFixture, timeTo: "12:00" } };
    s = run(s, "monitoring");
    s = run(s, "availability");
    s = { ...s, bookingLoaded: true, settingsVisited: true };
    expect(tourReducer(s, { type: "run", stage: "complete" })).toEqual(s);
    const before = tourEvents(s).map((e) => e.step.id);
    s = run(s, "newTime");
    expect(
      tourEvents(s)
        .map((e) => e.step.id)
        .slice(0, before.length),
    ).toEqual(before);
    expect(s.deliveryResolved).toBe(true);
    expect(run(s, "complete").complete).toBe(true);
  });
});
