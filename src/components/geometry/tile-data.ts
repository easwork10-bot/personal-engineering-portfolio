export type TileData = {
  col: number;
  row: number;
  tone: number;
  opacity: number;
  scale?: number;
  dx?: number;
  dy?: number;
  x?: number;
  y?: number;
  depth?: number;
  shadow?: number;
};

export function isometricTileDimensions(size: number, depth: number) {
  return { width: size, topHeight: size * 0.53, sideHeight: size * depth };
}
