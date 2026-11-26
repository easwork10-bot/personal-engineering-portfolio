import { describe, expect, it } from "vitest";
import { academicEdgeUnits, edgeVolumeId, type AcademicEdgeVolume } from "./academic-edge-field";

describe("Academic edge cube coverage", () => {
  it("samples exposed faces and wire volumes within the clipped edge", () => {
    const wire: AcademicEdgeVolume = { cx: 5, cy: 20, size: 20, opacity: 0.4, material: "wire" };
    const rose: AcademicEdgeVolume = { cx: 6, cy: 22, size: 13, opacity: 0.48, material: "rose" };
    const red: AcademicEdgeVolume = {
      cx: 8,
      cy: 55,
      size: 14,
      opacity: 0.99,
      material: "red",
      loose: true,
    };
    const crop: AcademicEdgeVolume = { ...rose, cx: 90 };

    const units = academicEdgeUnits([wire, rose, red, crop], [10, 60]);

    expect(units.map(({ fid, kind }) => [fid, kind])).toEqual([
      [edgeVolumeId(wire), "wire"],
      [edgeVolumeId(rose), "glass"],
      [edgeVolumeId(red), "solid"],
    ]);
    expect(units.flatMap(({ pts }) => pts).every(([x]) => x >= 10 && x <= 60)).toBe(true);
    expect(units[0]?.pts.some(([, y]) => y < wire.cy)).toBe(true);
    expect(units[0]?.pts.some(([, y]) => y > wire.cy)).toBe(true);
    expect(units[1]?.island).toBeUndefined();
    expect(units[2]?.island).toBe(edgeVolumeId(red));
  });

  it("omits fully occluded volumes and keeps partially visible faces in painter order", () => {
    const red: AcademicEdgeVolume = { cx: 22, cy: 30, size: 15, opacity: 0.99, material: "red" };
    const glass: AcademicEdgeVolume = { ...red, material: "pink", opacity: 0.55 };
    const hidden: AcademicEdgeVolume = { ...glass, cx: 45, exposed: false };
    const sliver: AcademicEdgeVolume = { ...glass, cx: 30 };

    const units = academicEdgeUnits([hidden, glass, sliver, red], [0, 60]);

    expect(units.map(({ fid }) => fid)).toEqual([edgeVolumeId(sliver), edgeVolumeId(red)]);
    expect(
      units[0]?.pts.every(
        ([x, y]) => x > red.cx + Math.min(red.size, 2 * (red.size - Math.abs(y - red.cy))) * 0.866,
      ),
    ).toBe(true);
  });
});
