import { describe, expect, it } from "vitest";
import { EXPERIENCE, THESIS } from "@/content/portfolio";

describe("Verified portfolio facts", () => {
  it("only includes the verified Learnist teaching role", () => {
    expect(EXPERIENCE.map(({ org, role, when }) => ({ org, role, when }))).toEqual([
      { org: "Learnist", role: "Coding Teacher · Part-time", when: "Sep 2022 — Mar 2024" },
    ]);
  });
  it("records exactly three thesis prototypes", () => {
    expect(THESIS.meta.find(([key]) => key === "Prototypes")?.[1]).toBe("3");
  });
  it("records exactly seven research participants", () => {
    expect(THESIS.meta.find(([key]) => key === "Participants")?.[1]).toBe("7");
  });
});
