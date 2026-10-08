import { IsometricTile } from "./IsometricTile";
import { aboutLeftTiles, aboutRightTiles } from "./about-tiles";
import { InteractiveTile, useTilePointer } from "./tile-interaction";

export function AboutCluster({ side }: { side: "left" | "right" }) {
  const pointer = useTilePointer();
  const tiles = [...(side === "left" ? aboutLeftTiles : aboutRightTiles)].sort(
    (a, b) => (a.y ?? 0) - (b.y ?? 0) || (a.x ?? 0) - (b.x ?? 0),
  );
  return (
    <svg
      ref={pointer.ref}
      viewBox="0 0 210 350"
      width="210"
      height="350"
      className="overflow-visible"
      aria-hidden="true"
    >
      {tiles.map((tile, i) => (
        <InteractiveTile key={i} tile={tile} pointer={pointer}>
          <IsometricTile tile={tile} size={46} depth={0.24} />
        </InteractiveTile>
      ))}
    </svg>
  );
}
