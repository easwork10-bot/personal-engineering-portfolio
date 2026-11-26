import type { PlanePoint } from "./academic-visualization-geometry";

export type Observation = {
  id: string;
  originalXY: PlanePoint;
  transformedXY: PlanePoint;
  zDeviation: number;
};

export type SymbolicSample = Observation & { referencePosition: number };

// Reference positions are fractions along the drawn baseline, independent of normalized XY.
export const symbolicObservations: readonly SymbolicSample[] = [
  {
    id: "A",
    originalXY: [0.15, 0.27],
    transformedXY: [0.23, 0.3],
    zDeviation: 1,
    referencePosition: 0.23,
  },
  {
    id: "B",
    originalXY: [0.31, 0.67],
    transformedXY: [0.42, 0.66],
    zDeviation: -0.75,
    referencePosition: 0.63,
  },
  {
    id: "C",
    originalXY: [0.53, 0.3],
    transformedXY: [0.62, 0.34],
    zDeviation: 0,
    referencePosition: 0.47,
  },
  {
    id: "D",
    originalXY: [0.7, 0.67],
    transformedXY: [0.81, 0.71],
    zDeviation: -0.45,
    referencePosition: 0.86,
  },
];

type FieldSample = readonly [id: string, x: number, y: number, dx: number, dy: number, z: number];

const additionalObservations: readonly FieldSample[] = [
  ["E", 0.12, 0.12, 0.045, 0.045, -0.3],
  ["F", 0.36, 0.12, -0.062, 0.025, 0.5],
  ["G", 0.54, 0.13, 0.065, 0.018, 0.4],
  ["H", 0.74, 0.11, -0.065, -0.018, 0.7],
  ["I", 0.88, 0.14, 0.033, 0.058, -0.35],
  ["J", 0.31, 0.33, -0.018, -0.076, -0.2],
  ["K", 0.67, 0.29, -0.037, 0.12, 0.32],
  ["L", 0.84, 0.33, 0.033, -0.083, -0.38],
  ["M", 0.15, 0.5, -0.037, 0.11, 0.6],
  ["N", 0.32, 0.48, 0.067, 0.037, -0.3],
  ["O", 0.5, 0.51, -0.072, -0.017, 0.25],
  ["P", 0.68, 0.5, 0.041, 0.04, 0.6],
  ["Q", 0.85, 0.53, -0.055, 0.094, -0.1],
  ["R", 0.13, 0.73, 0.068, -0.012, -0.5],
  ["S", 0.51, 0.68, -0.047, 0.115, -0.42],
  ["T", 0.89, 0.7, -0.03, 0.103, 0.67],
  ["U", 0.14, 0.88, -0.063, -0.016, 0.4],
  ["V", 0.34, 0.9, 0.06, 0.018, -0.7],
  ["W", 0.54, 0.9, -0.07, 0.03, 0.15],
  ["X", 0.72, 0.88, 0.056, -0.023, 0.3],
  ["Y", 0.88, 0.87, -0.065, -0.01, 0.1],
];

export const observations: readonly Observation[] = [
  ...symbolicObservations,
  ...additionalObservations.map(([id, x, y, dx, dy, zDeviation]): Observation => ({
    id,
    originalXY: [x, y],
    transformedXY: [x + dx, y + dy],
    zDeviation,
  })),
];
