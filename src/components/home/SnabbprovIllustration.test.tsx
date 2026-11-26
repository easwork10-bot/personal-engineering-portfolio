import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SnabbprovIllustration } from "./SnabbprovIllustration";

class TestPointerEvent extends MouseEvent {
  readonly pointerType: string;

  constructor(type: string, init?: PointerEventInit) {
    super(type, init);
    this.pointerType = init?.pointerType ?? "";
  }
}

beforeEach(() => vi.stubGlobal("PointerEvent", TestPointerEvent));
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const worker = (name: string) => screen.getByRole("button", { name });

function tap(element: HTMLElement) {
  fireEvent.pointerDown(element, { pointerType: "touch" });
  fireEvent.click(element, { detail: 1 });
}

describe("Snabbprov crew dialogue", () => {
  it("gives each worker a unique, complete description for assistive technology", () => {
    render(<SnabbprovIllustration />);

    expect(worker("Tablet worker")).toHaveAccessibleDescription("Checking available times…");
    expect(worker("Slot technician")).toHaveAccessibleDescription("Slot 07 found!");
    expect(worker("Delivery worker")).toHaveAccessibleDescription("Passing the update along!");
    expect(screen.queryByRole("button", { expanded: true })).toBeNull();
  });

  it("closes the hover bubble on pointer leave and starts a fresh bubble on re-entry", () => {
    const { container } = render(<SnabbprovIllustration />);
    const tablet = worker("Tablet worker");

    fireEvent.pointerEnter(tablet, { pointerType: "mouse" });
    const firstBubble = container.querySelector(".snabbprov-speech");
    expect(firstBubble).toHaveTextContent("Checking available times…");
    expect(screen.getByRole("button", { expanded: true })).toBe(tablet);

    fireEvent.pointerLeave(tablet, { pointerType: "mouse" });
    expect(firstBubble).not.toBeInTheDocument();

    fireEvent.pointerEnter(tablet, { pointerType: "mouse" });
    expect(container.querySelector(".snabbprov-speech")).not.toBe(firstBubble);
    expect(screen.getByRole("button", { expanded: true })).toBe(tablet);
  });

  it("shows the focused worker's dialogue and clears it on Escape or blur", () => {
    render(<SnabbprovIllustration />);
    const tablet = worker("Tablet worker");
    const technician = worker("Slot technician");

    act(() => tablet.focus());
    expect(screen.getByRole("button", { expanded: true })).toBe(tablet);
    fireEvent.keyDown(tablet, { key: "Escape" });
    expect(screen.queryByRole("button", { expanded: true })).toBeNull();

    act(() => technician.focus());
    expect(screen.getByRole("button", { expanded: true })).toBe(technician);
    act(() => technician.blur());
    expect(screen.queryByRole("button", { expanded: true })).toBeNull();
  });

  it("keeps only one tapped worker open and dismisses it on a second tap or an outside press", () => {
    render(<SnabbprovIllustration />);
    const slot = worker("Slot technician");
    const delivery = worker("Delivery worker");

    tap(slot);
    expect(screen.getByRole("button", { expanded: true })).toBe(slot);
    tap(delivery);
    expect(screen.getByRole("button", { expanded: true })).toBe(delivery);
    tap(delivery);
    expect(screen.queryByRole("button", { expanded: true })).toBeNull();

    tap(slot);
    fireEvent.pointerDown(document.body, { pointerType: "touch" });
    expect(screen.queryByRole("button", { expanded: true })).toBeNull();
  });

  it("keeps the current bubble when moving between it and its worker", () => {
    const { container } = render(<SnabbprovIllustration />);
    const tablet = worker("Tablet worker");
    fireEvent.pointerOver(tablet, { pointerType: "mouse" });
    const bubble = container.querySelector<HTMLElement>(".snabbprov-speech")!;

    fireEvent.pointerOut(tablet, { pointerType: "mouse", relatedTarget: bubble });
    expect(screen.getByRole("button", { expanded: true })).toBe(tablet);
    expect(bubble).toBeInTheDocument();

    fireEvent.pointerOut(bubble, { pointerType: "mouse", relatedTarget: document.body });
    expect(bubble).not.toBeInTheDocument();
  });

  it("unlocks rare lines after intentional activations without counting pointer passes", () => {
    const { container } = render(<SnabbprovIllustration />);
    const tablet = worker("Tablet worker");
    const activate = () => fireEvent.click(tablet, { detail: 1 });
    vi.spyOn(performance, "now").mockReturnValue(0);

    for (let index = 0; index < 18; index++) {
      fireEvent.pointerEnter(tablet, { pointerType: "mouse" });
      fireEvent.pointerLeave(tablet, { pointerType: "mouse" });
    }

    activate();
    expect(container.querySelector(".snabbprov-crew-hint")).toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent("Checking available times…");
    activate();
    expect(screen.getByRole("status")).toHaveTextContent("Another refresh? Really?");
    for (let index = 2; index < 14; index++) activate();
    expect(screen.getByRole("status")).not.toHaveTextContent("Slot-spotting champion.");

    activate();
    expect(screen.getByRole("status")).toHaveTextContent("Slot-spotting champion.");
    activate();
    expect(screen.getByRole("status")).not.toHaveTextContent("Slot-spotting champion.");
  });

  it("unlocks rare lines after a minute of active engagement and excludes time offscreen", () => {
    let observerCallback: IntersectionObserverCallback;
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback: IntersectionObserverCallback) {
          observerCallback = callback;
        }
        observe() {}
        disconnect() {}
      },
    );
    function showStage(isIntersecting: boolean) {
      act(() => {
        observerCallback(
          [{ isIntersecting } as IntersectionObserverEntry],
          {} as IntersectionObserver,
        );
      });
    }

    let time = 0;
    vi.spyOn(performance, "now").mockImplementation(() => time);
    render(<SnabbprovIllustration />);
    const delivery = worker("Delivery worker");

    fireEvent.pointerEnter(delivery, { pointerType: "mouse" });
    time += 90_000;
    fireEvent.click(delivery, { detail: 1 });
    expect(screen.getByRole("status")).not.toHaveTextContent("Is this production?");
    fireEvent.pointerLeave(delivery, { pointerType: "mouse" });

    showStage(true);
    for (let index = 0; index < 6; index++) {
      fireEvent.pointerEnter(delivery, { pointerType: "mouse" });
      time += 10_000;
      fireEvent.pointerLeave(delivery, { pointerType: "mouse" });
    }

    fireEvent.click(delivery, { detail: 1 });
    expect(screen.getByRole("status")).toHaveTextContent("Is this production?");
  });
});
