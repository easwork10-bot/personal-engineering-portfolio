export type PlanePoint = readonly [u: number, v: number];
export type ScreenPoint = readonly [x: number, y: number];

const origin = [89, 276] as const;
const uAxis = [303, -165] as const;
const vAxis = [274, 103] as const;

export const diagramWidth = 780;
export const diagramHeight = 708;
export const viewLevel = 0;
export const symbolicLevel = 102;

export function project([u, v]: PlanePoint, level: number, height = 0): ScreenPoint {
  return [
    origin[0] + u * uAxis[0] + v * vAxis[0],
    origin[1] + u * uAxis[1] + v * vAxis[1] + level - height,
  ];
}

export function screenPath(points: readonly ScreenPoint[]) {
  return points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
}

// Keep computed SVG attributes identical across the server and browser JS engines.
export const svgNumber = (value: number) => value.toFixed(4);

export function atLevel(points: readonly PlanePoint[], level: number) {
  return screenPath(points.map((point) => project(point, level)));
}

export function arrowTip(
  [x, y]: ScreenPoint,
  [endX, endY]: ScreenPoint,
  length: number,
  halfWidth: number,
) {
  const distance = Math.hypot(endX - x, endY - y);
  const directionX = (endX - x) / distance;
  const directionY = (endY - y) / distance;
  const backX = endX - length * directionX;
  const backY = endY - length * directionY;

  return screenPath([
    [backX - halfWidth * directionY, backY + halfWidth * directionX],
    [endX, endY],
    [backX + halfWidth * directionY, backY - halfWidth * directionX],
  ]);
}
