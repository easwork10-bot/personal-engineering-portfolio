import { describe, expect, it } from "vitest";
import {
  infrastructureTileId,
  infrastructureTileUnits,
  type TilePlacement,
} from "./infrastructure-edge-field";

describe("infrastructure edge exposure", () => {
  it("keeps narrow clipped faces and omits entirely clipped tiles", () => {
    const sliver: TilePlacement = [-29, 1, 30, 5, 0.8, 0.25];
    const clippedX: TilePlacement = [-31, 32, 30, 2, 1, 0.25];
    const clippedY: TilePlacement = [0, 55, 30, 2, 1, 0.25];
    const units = infrastructureTileUnits([sliver, clippedX, clippedY], [0, 40], [0, 50]);

    expect(units.map(({ fid }) => fid)).toEqual([infrastructureTileId(sliver)]);
    expect(units[0]?.pts.every(([x, , radius]) => x - radius >= 0 && x + radius <= 1)).toBe(true);
  });

  it("does not react through opaque foreground slabs", () => {
    const behind: TilePlacement = [12, 13, 16, 6, 0.6, 0.2];
    const opaque: TilePlacement = [2, 7, 36, 2, 1, 0.3];
    const transparent: TilePlacement = [2, 7, 36, 2, 0.6, 0.3];

    expect(infrastructureTileUnits([behind, opaque], [0, 40], [0, 50])).toHaveLength(1);
    expect(infrastructureTileUnits([behind, transparent], [0, 40], [0, 50])).toHaveLength(2);
  });
});
