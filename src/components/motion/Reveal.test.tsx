import { cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Reveal } from "./Reveal";

const { useReducedMotionMock } = vi.hoisted(() => ({
  useReducedMotionMock: vi.fn(),
}));

vi.mock("framer-motion", () => ({
  useReducedMotion: useReducedMotionMock,
  motion: {
    div: ({
      children,
      className,
      initial,
    }: {
      children: React.ReactNode;
      className?: string;
      initial?: unknown;
    }) => (
      <div
        className={className}
        data-testid="reveal"
        data-initial={initial === false ? "visible" : "hidden"}
      >
        {children}
      </div>
    ),
  },
}));

afterEach(cleanup);

describe("Reveal", () => {
  beforeEach(() => {
    useReducedMotionMock.mockReset();
  });

  it("renders the same server markup regardless of motion preference", () => {
    useReducedMotionMock.mockReturnValue(true);
    const reducedMarkup = renderToString(<Reveal>Content</Reveal>);

    useReducedMotionMock.mockReturnValue(false);
    const normalMarkup = renderToString(<Reveal>Content</Reveal>);

    expect(reducedMarkup).toBe(normalMarkup);
  });

  it("keeps content visible for reduced-motion users after hydration", () => {
    useReducedMotionMock.mockReturnValue(true);

    render(<Reveal>Content</Reveal>);

    expect(screen.getByText("Content")).toBeVisible();
    expect(screen.getByTestId("reveal")).toHaveAttribute("data-initial", "visible");
  });

  it("retains the reveal state for normal-motion users after hydration", () => {
    useReducedMotionMock.mockReturnValue(false);

    render(<Reveal>Content</Reveal>);

    expect(screen.getByText("Content")).toBeVisible();
    expect(screen.getByTestId("reveal")).toHaveAttribute("data-initial", "hidden");
  });
});
