import { describe, expect, it } from "vitest";
import {
  EXPERIENCE,
  THESIS,
  SECTIONS,
  SNABBPROV,
  FLYTTRADAR,
  FLYTTRADAR_MURAL,
  AI_LAB,
  INFRA_LAB,
  ACADEMIC_ARCHIVE,
} from "@/content/portfolio";

describe("Verified portfolio facts", () => {
  it("keeps both Work chapters complete with the verified FlyttRadar stack", () => {
    expect([SNABBPROV.itemId, FLYTTRADAR.itemId]).toEqual(["WORK.01", "WORK.02"]);
    expect(SNABBPROV.areas).toHaveLength(8);
    expect(FLYTTRADAR.areas).toHaveLength(8);
    expect(FLYTTRADAR.pipeline).toEqual([
      "Sources",
      "Adapters",
      "Raw observations",
      "Normalized listings",
      "Lifecycle / revisions",
      "Events",
      "Signals",
      "FlyttScore",
    ]);
    expect(FLYTTRADAR.stack).toEqual([
      "Python",
      "React",
      "TypeScript",
      "REST / OpenAPI",
      "Alembic",
      "MapLibre",
      "Docker",
    ]);
    expect(FLYTTRADAR_MURAL.lifecycle).toEqual([
      "ingest",
      "normalize",
      "deduplicate",
      "enrich",
      "score",
      "cluster",
      "publish",
    ]);
  });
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
  it("groups the documented academic projects in archive order", () => {
    expect(
      ACADEMIC_ARCHIVE.map(({ category, projects }) => [
        category,
        projects.map(({ itemId, name }) => [itemId, name]),
      ]),
    ).toEqual([
      [
        "software",
        [
          ["ACADEMIC.02", "Shortest Path Finder"],
          ["ACADEMIC.03", "LinguaLink"],
          ["ACADEMIC.04", "Fitness Tracking Application"],
        ],
      ],
      [
        "geospatial",
        [
          ["ACADEMIC.05", "Wind Power Site Selection"],
          ["ACADEMIC.06", "Wind Turbines & Bird Observations"],
          ["ACADEMIC.07", "Leaderleder"],
        ],
      ],
      [
        "data",
        [
          ["ACADEMIC.08", "Agricultural Site Selection"],
          ["ACADEMIC.09", "Wildfire Restoration Assessment"],
        ],
      ],
    ]);
  });
});

describe("Portfolio identifiers", () => {
  it("keeps the approved section mapping", () => {
    expect(Object.values(SECTIONS).map(({ sectionId, label }) => [sectionId, label])).toEqual([
      ["00", "Portfolio / Home"],
      ["01", "Work"],
      ["02", "Academic"],
      ["03", "Lab"],
      ["04", "Experience"],
      ["05", "About"],
    ]);
  });
  it("uses unique namespaced IDs with the correct parent section", () => {
    const items = [
      SNABBPROV,
      FLYTTRADAR,
      THESIS,
      AI_LAB,
      INFRA_LAB,
      ...EXPERIENCE,
      ...ACADEMIC_ARCHIVE.flatMap(({ projects }) => projects),
    ];
    const parents = { WORK: "01", ACADEMIC: "02", LAB: "03", EXP: "04" };
    expect(new Set(items.map((item) => item.itemId)).size).toBe(items.length);
    for (const item of items) {
      expect(item.itemId).toMatch(/^(WORK|ACADEMIC|LAB|EXP)\.\d{2}$/);
      const namespace = item.itemId.split(".")[0] as keyof typeof parents;
      expect(item.sectionId).toBe(parents[namespace]);
    }
    expect([
      SNABBPROV.itemId,
      THESIS.itemId,
      AI_LAB.itemId,
      INFRA_LAB.itemId,
      EXPERIENCE[0]?.itemId,
    ]).toEqual(["WORK.01", "ACADEMIC.01", "LAB.01", "LAB.02", "EXP.01"]);
  });
});
