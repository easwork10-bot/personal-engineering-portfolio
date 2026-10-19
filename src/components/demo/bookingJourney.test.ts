import { describe, it, expect } from "vitest";
import { initialTour, tourReducer, type ProductTourState } from "./productTourState";
const ready: ProductTourState = {
  ...initialTour,
  identityVerified: true,
  stage: "notifications",
  view: "notifications",
  hasWatcher: true,
};
const finish = (s: ProductTourState) => tourReducer(s, { type: "tick", delta: 100000 });
describe("current bookings", () => {
  it("reads only application state on first and repeated navigation", () => {
    let s = ready;
    for (let i = 0; i < 2; i++) {
      s = tourReducer(s, { type: "navigate", view: "bookings" });
      expect(s.operation).toBe("bookings");
      expect(s.steps.map((x) => x.node)).toEqual([
        "react",
        "react",
        "next",
        "express",
        "postgres",
        "express",
        "react",
      ]);
      s = finish(s);
      expect(s.bookingLoaded).toBe(true);
    }
  });
  it("requires loaded bookings and an explicit action for background synchronization", () => {
    expect(tourReducer(ready, { type: "explainBookingSync" })).toEqual(ready);
    let s = finish(tourReducer(ready, { type: "navigate", view: "bookings" }));
    s = tourReducer(s, { type: "explainBookingSync" });
    expect(s.steps.some((x) => x.label === "POST /examinations")).toBe(true);
    expect(s.view).toBe("bookings");
    expect(s.bookingLoaded).toBe(true);
    s = finish(s);
    expect(s.bookingLoaded).toBe(true);
    expect(s.stage).toBe("notifications");
    expect(s.watcher).toEqual(ready.watcher);
    s = tourReducer(s, { type: "replayBookings" });
    expect(s.bookingLoaded).toBe(true);
    expect(tourReducer(s, { type: "toggle" }).status).toBe("paused");
  });
});
