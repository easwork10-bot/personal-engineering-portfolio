import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Experience } from "./Experience";

describe("Learnist topic list", () => {
  it("starts neutral, changes a single selection, and keeps it after blur and mouse leave", () => {
    render(<Experience />);
    const list = within(screen.getByRole("list", { name: "Learnist topics" }));
    expect(list.getAllByRole("button")).toHaveLength(5);
    expect(list.queryAllByRole("button", { pressed: true })).toHaveLength(0);
    const minecraft = list.getByRole("button", { name: "Minecraft Education Edition" });
    const lessons = list.getByRole("button", { name: "Structured lesson plans" });
    fireEvent.click(minecraft);
    fireEvent.mouseLeave(minecraft);
    fireEvent.blur(minecraft);
    expect(list.getAllByRole("button", { pressed: true })).toEqual([minecraft]);
    fireEvent.click(lessons);
    expect(list.getAllByRole("button", { pressed: true })).toEqual([lessons]);
  });
});
