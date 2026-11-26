import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AiLabLandscape } from "./AiLabLandscape";

function landscapeFixture({ motion = true } = {}) {
  const media = Object.assign(new EventTarget(), { matches: motion });
  vi.stubGlobal("matchMedia", () => media);
  let report: IntersectionObserverCallback;
  const observer = {
    observe: vi.fn(),
    disconnect: vi.fn(),
  };
  vi.stubGlobal("IntersectionObserver", function (callback: IntersectionObserverCallback) {
    report = callback;
    return observer;
  });
  const { container, unmount } = render(
    <section>
      <AiLabLandscape />
    </section>,
  );
  const section = container.querySelector("section")!;
  const art = section.querySelector(".ai-lab-landscape")!;
  return {
    art,
    section,
    observer,
    unmount,
    reportVisibility: (isIntersecting: boolean) =>
      act(() =>
        report(
          [{ isIntersecting } as IntersectionObserverEntry],
          observer as unknown as IntersectionObserver,
        ),
      ),
    changePreference: (matches: boolean) => {
      media.matches = matches;
      act(() => {
        media.dispatchEvent(new Event("change"));
      });
    },
  };
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("AI Lab foliage", () => {
  it("runs ambient leaves only in a visible section and foreground tab, then restarts", () => {
    const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(false);
    const { art, section, observer, reportVisibility, unmount } = landscapeFixture();

    expect(observer.observe).toHaveBeenCalledWith(section);
    expect(art).not.toHaveAttribute("data-falling");
    reportVisibility(true);
    expect(art).toHaveAttribute("data-falling");
    expect(art.querySelectorAll(".ai-lab-landscape__falling-leaf")).toHaveLength(6);

    hidden.mockReturnValue(true);
    fireEvent(document, new Event("visibilitychange"));
    expect(art).not.toHaveAttribute("data-falling");
    hidden.mockReturnValue(false);
    fireEvent(document, new Event("visibilitychange"));
    expect(art).toHaveAttribute("data-falling");

    reportVisibility(false);
    expect(art).not.toHaveAttribute("data-falling");
    reportVisibility(true);
    expect(art).toHaveAttribute("data-falling");

    unmount();
    expect(observer.disconnect).toHaveBeenCalledOnce();
    expect(art).not.toHaveAttribute("data-falling");
  });

  it("retains static foliage when fine-pointer motion is unavailable or reduced", () => {
    const { art, changePreference, reportVisibility } = landscapeFixture({ motion: false });

    reportVisibility(true);
    expect(art.querySelector("[data-leaf-anchor]")).toBeInTheDocument();
    expect(art).not.toHaveAttribute("data-falling");
    changePreference(true);
    expect(art).toHaveAttribute("data-falling");
    changePreference(false);
    expect(art).not.toHaveAttribute("data-falling");
  });

  it("deflects nearby leaves together per frame, then restores their transforms", () => {
    const { art, section, reportVisibility, unmount } = landscapeFixture();
    const frames = new Map<number, FrameRequestCallback>();
    let nextFrame = 0;
    const requestFrame = vi.fn((callback: FrameRequestCallback) => {
      frames.set(++nextFrame, callback);
      return nextFrame;
    });
    const cancelFrame = vi.fn((frame: number) => frames.delete(frame));
    vi.stubGlobal("requestAnimationFrame", requestFrame);
    vi.stubGlobal("cancelAnimationFrame", cancelFrame);
    vi.stubGlobal(
      "DOMPoint",
      class {
        constructor(
          readonly x: number,
          readonly y: number,
        ) {}
        matrixTransform() {
          return this;
        }
      },
    );
    const matrix = { a: 1, d: 1, inverse: () => matrix };
    for (const svg of art.querySelectorAll("svg")) {
      Object.defineProperty(svg, "getScreenCTM", { value: () => matrix });
    }
    reportVisibility(true);
    const nearby = art.querySelector<SVGGElement>("[data-leaf-anchor='12 28']")!;
    const distant = art.querySelector<SVGGElement>("[data-leaf-anchor='351 62']")!;
    const move = (pointerType: string) => {
      const event = new MouseEvent("pointermove", { clientX: 19, clientY: 29 });
      Object.defineProperty(event, "pointerType", { value: pointerType });
      fireEvent(section, event);
    };
    const step = () => {
      for (const [id, callback] of frames) {
        frames.delete(id);
        callback(16);
      }
    };

    move("mouse");
    expect(requestFrame).toHaveBeenCalledOnce();
    step();
    expect(nearby.style.transform).toMatch(/^translate\(-.+rotate\(-/);
    expect(distant.style.transform).toBe("");

    fireEvent(section, new Event("pointerleave"));
    step();
    expect(nearby.style.transform).toBe("");
    move("touch");
    step();
    expect(nearby.style.transform).toBe("");

    move("mouse");
    unmount();
    expect(cancelFrame).toHaveBeenCalledOnce();
    expect(frames.size).toBe(0);
  });
});
