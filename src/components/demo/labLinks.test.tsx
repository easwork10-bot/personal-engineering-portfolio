import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ProductPrototype } from "./ProductPrototype";
import { ActionRequestJourney } from "./ActionRequestJourney";
import { initialTour, tourReducer, type TourStage } from "./productTourState";

afterEach(cleanup);

it("keeps later actions inspectable in the journey without changing product data", () => {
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
  ] as TourStage[]) {
    state = tourReducer(tourReducer(state, { type: "run", stage }), {
      type: "tick",
      delta: 100000,
    });
  }
  const onPause = vi.fn();
  const onReplay = vi.fn();
  render(<ActionRequestJourney state={state} onPause={onPause} onReplay={onReplay} />);
  expect(screen.getByRole("list", { name: "Request journey stations" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
    "Replace successful snapshot",
  );
  fireEvent.click(screen.getByRole("button", { name: "← Previous detail" }));
  expect(onPause).toHaveBeenCalledOnce();
  expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
    "Compare old and current matching slots",
  );
  fireEvent.click(screen.getByRole("button", { name: "Replay journey" }));
  expect(onReplay).toHaveBeenCalledOnce();
  expect(state.polls).toBe(2);
});

it("replays snapshot comparison in the same tour without changing product state", () => {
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
  ] as TourStage[]) {
    state = tourReducer(tourReducer(state, { type: "run", stage }), {
      type: "tick",
      delta: 100000,
    });
  }
  const dispatch = vi.fn();
  render(<ProductPrototype state={{ ...state, view: "notifications" }} dispatch={dispatch} />);
  fireEvent.click(screen.getByRole("button", { name: "Explore snapshot diff →" }));
  expect(dispatch).toHaveBeenCalledWith({ type: "inspectSnapshot" });
  const replay = tourReducer({ ...state, view: "notifications" }, { type: "inspectSnapshot" });
  expect(replay.operation).toBe("availability");
  expect(replay.replayOnly).toBe(true);
  const complete = tourReducer(replay, { type: "tick", delta: 100000 });
  expect(complete.slots).toEqual(state.slots);
  expect(complete.polls).toBe(state.polls);
  expect(complete.view).toBe("notifications");
  expect(screen.queryByText("Explore Engineering Labs")).not.toBeInTheDocument();
});

it("keeps the completed provider journey when continuing to dashboard", () => {
  let state = initialTour;
  for (const stage of [
    "account",
    "emailVerification",
    "identity",
    "providerConnection",
  ] as TourStage[]) {
    state = tourReducer(tourReducer(state, { type: "run", stage }), {
      type: "tick",
      delta: 100000,
    });
  }
  const dashboard = tourReducer(state, { type: "navigate", view: "overview" });
  expect(dashboard.view).toBe("overview");
  expect(dashboard.operation).toBe(state.operation);
  expect(dashboard.steps).toEqual(state.steps);
  expect(dashboard.status).toBe("complete");
});
