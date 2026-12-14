import { fireEvent, render, screen, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { InfrastructureFeature } from "./InfrastructureFeature";

vi.mock("@/i18n/LocalizedLink", () => ({
  LocalizedLink: ({ to, children }: { to: string; children: ReactNode }) => (
    <a href={to}>{children}</a>
  ),
}));

describe("homepage service map", () => {
  it("starts at Auth and shares one persistent selection between the cabinets and cards", () => {
    const { container } = render(<InfrastructureFeature />);
    const diagram = within(screen.getByRole("group", { name: "Infrastructure diagram" }));
    const map = within(screen.getByRole("region", { name: /service map/i }));
    const cards = map.getAllByRole("button");
    const cabinets = diagram.getAllByRole("button");
    const stages = ["Edge", "Proxy", "Auth", "Apps", "Data"] as const;
    const pressed = (buttons: HTMLElement[]) =>
      buttons.filter((button) => button.getAttribute("aria-pressed") === "true");
    const expectSelection = (name: (typeof stages)[number]) => {
      const index = stages.indexOf(name);
      expect(pressed(cards)).toEqual([cards[index]]);
      expect(pressed(cabinets)).toEqual([cabinets[index]]);
      expect(
        cabinets.filter((cabinet) => cabinet.getAttribute("data-emphasis") === "selected"),
      ).toEqual(name === "Auth" ? [] : [cabinets[index]]);
    };

    expect(cards).toHaveLength(stages.length);
    expect(cabinets).toHaveLength(stages.length);
    expectSelection("Auth");
    expect(container.querySelector("[data-emphasis]")).toBeNull();

    stages.forEach((name, i) => {
      const card = cards[i]!;
      const cabinet = cabinets[i]!;
      expect(card).toHaveAccessibleName(new RegExp(` / ${name}`, "i"));
      expect(cabinet).toHaveAccessibleName(new RegExp(` / ${name}`, "i"));
      fireEvent.click(card);
      expectSelection(name);
      fireEvent.click(cards[name === "Auth" ? 0 : 2]!);
      fireEvent.click(cabinet.querySelector(".infra-illustration__faces > path")!);
      fireEvent.pointerLeave(cabinet);
      expectSelection(name);
    });

    const auth = cabinets[2]!;
    fireEvent.keyDown(auth, { key: "Enter" });
    expectSelection("Auth");

    const edge = cabinets[0]!;
    fireEvent.keyDown(edge, { key: " " });
    expectSelection("Auth");
    fireEvent.keyUp(edge, { key: " " });
    expectSelection("Edge");
    expect(screen.getByRole("link", { name: /see the service map/i })).toHaveAttribute(
      "href",
      "/lab",
    );
  });
});
