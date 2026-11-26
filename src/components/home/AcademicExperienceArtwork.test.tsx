import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AcademicExperiencePlates } from "./AcademicExperienceArtwork";

function renderSlabs() {
  return render(
    <svg>
      <AcademicExperiencePlates />
    </svg>,
  );
}

function faces(slab: HTMLElement) {
  return Array.from(slab.querySelectorAll("polygon[fill]:not([fill=none])"), (face) =>
    face.getAttribute("fill"),
  );
}

describe("transition slab materials", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("changes just the clicked slab and retains independently shaded colors after pointer leave", () => {
    renderSlabs();
    const slabs = screen.getAllByRole("button");
    expect(slabs.map((slab) => slab.getAttribute("aria-label"))).toEqual([
      "Upper ivory slab",
      "Large rose slab",
      "Left ivory slab",
      "Small ivory slab",
      "Small rose slab",
      "Foreground red slab",
    ]);

    for (const [index, slab] of slabs.entries()) {
      const before = slabs.map(faces);
      fireEvent.click(slab);
      expect(faces(slab)).not.toEqual(before[index]);
      expect(new Set(faces(slab)).size).toBe(3);
      const after = slabs.map(faces);
      expect(after.filter((_, i) => i !== index)).toEqual(before.filter((_, i) => i !== index));
      fireEvent.pointerLeave(slab, { pointerType: "mouse" });
      fireEvent.blur(slab);
      fireEvent.pointerDown(document.body, { pointerType: "touch" });
      expect(slabs.map(faces)).toEqual(after);
    }

    const redSlab = screen.getByRole("button", { name: "Foreground red slab" });
    expect(redSlab).toHaveAccessibleDescription(/Activate to cycle its color/);
    let previous = faces(redSlab);
    for (const key of ["Enter", " "]) {
      fireEvent.keyDown(redSlab, { key });
      expect(faces(redSlab)).not.toEqual(previous);
      previous = faces(redSlab);
    }
    fireEvent.pointerDown(redSlab, { pointerType: "touch" });
    fireEvent.click(redSlab);
    expect(faces(redSlab)).not.toEqual(previous);
  });

  it("restores each exact material at 30 seconds and restarts only the timer for a new click", () => {
    renderSlabs();
    const left = screen.getByRole("button", { name: "Left ivory slab" });
    const red = screen.getByRole("button", { name: "Foreground red slab" });
    const originalLeft = faces(left);
    const originalRed = faces(red);

    fireEvent.click(left);
    act(() => vi.advanceTimersByTime(10_000));
    fireEvent.click(red);
    const firstRed = faces(red);
    act(() => vi.advanceTimersByTime(10_000));
    fireEvent.click(red);
    const laterRed = faces(red);
    expect(laterRed).not.toEqual(firstRed);

    act(() => vi.advanceTimersByTime(9_999));
    expect(faces(left)).not.toEqual(originalLeft);
    act(() => vi.advanceTimersByTime(1));
    expect(faces(left)).toEqual(originalLeft);
    act(() => vi.advanceTimersByTime(19_999));
    expect(faces(red)).toEqual(laterRed);
    act(() => vi.advanceTimersByTime(1));
    expect(faces(red)).toEqual(originalRed);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("resets only after full exit and clears pending timers on exit and unmount", () => {
    let notify: IntersectionObserverCallback | undefined;
    const observer = { observe: vi.fn(), disconnect: vi.fn() };
    vi.stubGlobal("IntersectionObserver", function (callback: IntersectionObserverCallback) {
      notify = callback;
      return observer;
    });
    const { unmount } = renderSlabs();
    const slabs = screen.getAllByRole("button");
    const originals = slabs.map(faces);
    const setIntersection = (isIntersecting: boolean, intersectionRatio: number) =>
      act(() =>
        notify?.(
          [{ isIntersecting, intersectionRatio } as IntersectionObserverEntry],
          observer as unknown as IntersectionObserver,
        ),
      );

    expect(observer.observe).toHaveBeenCalledTimes(1);
    setIntersection(true, 1);
    slabs.forEach((slab) => fireEvent.click(slab));
    const changed = slabs.map(faces);
    setIntersection(true, 0.005);
    expect(slabs.map(faces)).toEqual(changed);
    setIntersection(false, 0);
    expect(slabs.map(faces)).toEqual(originals);
    expect(vi.getTimerCount()).toBe(0);
    setIntersection(true, 1);
    expect(slabs.map(faces)).toEqual(originals);
    fireEvent.click(screen.getByRole("button", { name: "Upper ivory slab" }));
    expect(vi.getTimerCount()).toBe(1);
    unmount();
    expect(observer.disconnect).toHaveBeenCalledOnce();
    expect(vi.getTimerCount()).toBe(0);
  });
});
