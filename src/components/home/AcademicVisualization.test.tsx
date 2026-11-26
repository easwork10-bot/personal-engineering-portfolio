import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AcademicVisualization } from "./AcademicVisualization";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("AcademicVisualization", () => {
  it("keeps one selected scientific layer and returns to the overview on a second activation", () => {
    const { container } = render(<AcademicVisualization />);
    const view = screen.getByRole("button", { name: "2D VIEW" });
    const symbolic = screen.getByRole("button", { name: "2D SYMBOLIC" });
    const vector = screen.getByRole("button", { name: "3D VECTOR" });

    expect(screen.getByRole("img")).toHaveAccessibleName(/coordinate uncertainty/);
    expect(screen.queryByRole("button", { pressed: true })).not.toBeInTheDocument();
    fireEvent.click(view);
    expect(view).toHaveAttribute("aria-pressed", "true");
    expect(
      container.querySelectorAll('[data-academic-layer][data-visibility="context"]'),
    ).toHaveLength(2);

    fireEvent.click(vector);
    expect(screen.getAllByRole("button", { pressed: true })).toEqual([vector]);
    expect(symbolic).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(vector);
    expect(screen.queryByRole("button", { pressed: true })).not.toBeInTheDocument();
    expect(container.querySelectorAll("[data-visibility]")).toHaveLength(0);
  });

  it("uses increasing transparency only for planes in front of the selection", () => {
    const { container } = render(<AcademicVisualization />);
    const plane = (layer: string) => container.querySelector(`[data-academic-layer="${layer}"]`);

    fireEvent.click(screen.getByRole("button", { name: "2D SYMBOLIC" }));
    expect(plane("symbolic")).not.toHaveAttribute("data-visibility");
    expect(plane("view")).toHaveAttribute("data-visibility", "through");
    expect(plane("vector")).toHaveAttribute("data-visibility", "context");

    fireEvent.click(screen.getByRole("button", { name: "3D VECTOR" }));
    expect(plane("vector")).not.toHaveAttribute("data-visibility");
    expect(plane("view")).toHaveAttribute("data-visibility", "far");
    expect(plane("symbolic")).toHaveAttribute("data-visibility", "through");
    expect(container.querySelectorAll("[data-academic-surface]")).toHaveLength(3);
  });

  it("keeps projected surface selection and its callout in sync after the pointer leaves", () => {
    const { container } = render(<AcademicVisualization />);
    const surface = container.querySelector('[data-academic-surface="symbolic"]')!;
    const plane = container.querySelector('[data-academic-layer="symbolic"]')!;
    const symbolic = screen.getByRole("button", { name: "2D SYMBOLIC" });

    fireEvent.click(surface);
    fireEvent.pointerLeave(surface);

    expect(symbolic).toHaveAttribute("aria-pressed", "true");
    expect(plane).toHaveAttribute("data-emphasis", "selected");
    expect(
      container.querySelector(".academic-visualization__callout[data-emphasis=selected]"),
    ).toHaveTextContent("2D SYMBOLIC");
    fireEvent.click(symbolic);
    expect(plane).not.toHaveAttribute("data-emphasis");
  });

  it("uses a subset of the 2D field for symbolic observations and anchors an unlabeled reference at the plane origin", () => {
    const { container } = render(<AcademicVisualization />);
    const ids = (attribute: string) =>
      Array.from(container.querySelectorAll(`[${attribute}]`), (group) =>
        group.getAttribute(attribute),
      );

    const field = ids("data-academic-view-observation");
    const symbolic = ids("data-academic-observation");
    expect(symbolic).toEqual(["A", "B", "C", "D"]);
    expect(field).toEqual(expect.arrayContaining(symbolic));
    expect(field.length).toBeGreaterThan(symbolic.length);
    expect(new Set(field).size).toBe(field.length);

    const surface = container.querySelector('[data-academic-surface="symbolic"]');
    const origin = surface?.getAttribute("points")?.split(" ")[0];
    const baseline = container.querySelector(".academic-visualization__zero-reference");
    expect(origin).toBeTruthy();
    expect(baseline?.getAttribute("d")?.split(" ")[0]).toBe(`M${origin}`);

    const signs = Array.from(container.querySelectorAll("[data-academic-observation]"), (group) => {
      const guide = group.querySelector(".academic-visualization__observation-guide");
      expect(guide).toHaveAttribute("stroke-dasharray");
      const original = group.querySelector(".academic-visualization__observation-xy > circle");
      const x = Number(original?.getAttribute("cx")).toFixed(2);
      const y = Number(original?.getAttribute("cy")).toFixed(2);
      expect(guide?.getAttribute("d")?.split(" ")[0]).toBe(`M${x},${y}`);
      return group.querySelector("[data-z-sign]")?.getAttribute("data-z-sign");
    });
    expect(signs).toEqual(["positive", "negative", "zero", "negative"]);
  });

  it("marks each 2D arrow origin and omits the explanatory SVG labels", () => {
    const { container } = render(<AcademicVisualization />);

    const field = container.querySelectorAll("[data-academic-view-observation]");
    expect(field.length).toBeGreaterThan(0);
    for (const arrow of field) {
      expect(
        arrow.querySelector("circle.academic-visualization__arrow-origin"),
      ).toBeInTheDocument();
    }

    const labels = Array.from(container.querySelectorAll("svg text"), (text) =>
      text.textContent?.trim(),
    );
    expect(labels).toEqual(expect.arrayContaining(["2D VIEW", "2D SYMBOLIC", "3D VECTOR"]));
    for (const explanation of ["Original XY", "Transformed XY", "ΔZ = 0", "ΔX > 0", "ΔX < 0"]) {
      expect(labels).not.toContain(explanation);
    }
  });

  it("previews the linked symbolic marks on hover or focus and keeps a deliberate pin", () => {
    vi.stubGlobal(
      "PointerEvent",
      class extends MouseEvent {
        readonly pointerType: string;

        constructor(type: string, options?: PointerEventInit) {
          super(type, options);
          this.pointerType = options?.pointerType ?? "";
        }
      },
    );

    const { container } = render(<AcademicVisualization />);
    const symbolic = screen.getByRole("button", { name: "2D SYMBOLIC" });
    const control = (id: string) =>
      container.querySelector<HTMLButtonElement>(`[data-academic-observation-control="${id}"]`)!;
    const group = (id: string) => container.querySelector(`[data-academic-observation="${id}"]`);
    const activeGroups = () =>
      Array.from(
        container.querySelectorAll('[data-academic-observation][data-emphasis="active"]'),
        (element) => element.getAttribute("data-academic-observation"),
      );

    expect(control("A")).not.toBeInTheDocument();
    fireEvent.click(symbolic);

    fireEvent.pointerEnter(control("A"), { pointerType: "mouse" });
    expect(activeGroups()).toEqual(["A"]);
    expect(group("B")).toHaveAttribute("data-emphasis", "subdued");
    expect(control("A")).toHaveAttribute("aria-pressed", "false");
    fireEvent.pointerLeave(control("A"), { pointerType: "mouse" });
    expect(activeGroups()).toEqual([]);

    fireEvent.pointerEnter(control("A"), { pointerType: "mouse" });
    act(() => control("B").focus());
    expect(activeGroups()).toEqual(["B"]);
    act(() => control("B").blur());
    expect(activeGroups()).toEqual([]);

    fireEvent.click(control("C"));
    expect(control("C")).toHaveAttribute("aria-pressed", "true");
    fireEvent.pointerEnter(control("D"), { pointerType: "mouse" });
    expect(activeGroups()).toEqual(["D"]);
    fireEvent.pointerLeave(control("D"), { pointerType: "mouse" });
    expect(activeGroups()).toEqual(["C"]);

    fireEvent.click(symbolic);
    expect(activeGroups()).toEqual([]);
    expect(control("C")).not.toBeInTheDocument();
  });
});
