import { expect, it } from "vitest";
import { initialTour, tourReducer, type TourStage } from "./productTourState";

it("resets running and completed journeys to one deterministic initial state", () => {
  let state = initialTour;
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
    "complete",
  ] as TourStage[]) {
    const running = tourReducer(state, { type: "run", stage });
    for (const candidate of [running, tourReducer(running, { type: "tick", delta: 100000 })]) {
      expect(tourReducer(candidate, { type: "reset" })).toEqual({
        ...initialTour,
        run: candidate.run + 1,
      });
    }
    state = tourReducer(running, { type: "tick", delta: 100000 });
  }
  for (const action of ["profile", "password", "reconnect", "logout"] as const) {
    const settings = tourReducer(state, { type: "settingsAction", action });
    expect(tourReducer(settings, { type: "reset" })).toEqual({
      ...initialTour,
      run: settings.run + 1,
    });
  }
});
