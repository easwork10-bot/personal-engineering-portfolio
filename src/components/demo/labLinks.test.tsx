import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ProductPrototype } from "./ProductPrototype";
import { initialTour, tourReducer, type TourStage } from "./productTourState";

afterEach(cleanup);

it("opens the matching Lab from each product context without mutating the Tour", () => {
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
  const dispatch = vi.fn(),
    onLab = vi.fn();
  const before = structuredClone(state);
  for (const [view, label, id] of [
    ["watchers", "Explore provider 429 →", "429-protection"],
    ["watchers", "Explore edit race condition →", "edit-during-poll"],
    ["times", "Explore user-scoped availability →", "user-scoped-availability"],
    ["notifications", "Explore snapshot diff →", "new-slot-found"],
    ["settings", "Explore session expiry →", "session-expired"],
  ] as const) {
    render(
      <ProductPrototype
        state={{ ...state, view }}
        dispatch={dispatch}
        onLab={onLab}
        onExplore={vi.fn()}
      />,
    );
    if (view === "settings") fireEvent.click(screen.getByRole("button", { name: "Trafikverket" }));
    fireEvent.click(screen.getByRole("button", { name: label }));
    expect(onLab).toHaveBeenLastCalledWith(id);
    cleanup();
  }
  expect(dispatch).not.toHaveBeenCalled();
  expect(state).toEqual(before);
});
