import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AiLabMap } from "./AiLabMap";

describe("LAB.01 system diagram", () => {
  it("selects exactly one of the six panels and keeps it selected after pointer leave", () => {
    render(<AiLabMap variant="feature" />);

    expect(screen.getAllByRole("button")).toHaveLength(6);
    expect(screen.getByRole("button", { pressed: true })).toHaveAccessibleName("OmniRoute");
    for (const name of ["Claude Code", "OpenCode", "MCP", "Ollama", "Cloud LLMs", "OmniRoute"]) {
      const panel = screen.getByRole("button", { name });
      fireEvent.click(panel);
      fireEvent.pointerLeave(panel);
      expect(screen.getAllByRole("button", { pressed: true })).toEqual([panel]);
    }
  });

  it("preserves the static overview on the Lab route", () => {
    render(<AiLabMap />);

    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("OmniRoute").closest(".bg-primary")).toBeInTheDocument();
  });
});
