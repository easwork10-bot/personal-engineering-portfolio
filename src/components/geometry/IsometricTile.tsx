import { isometricTileDimensions, type TileData } from "./tile-data";

function getTopStroke(tone: number): string {
  if (tone <= 2) return "rgba(255,255,255,0.30)";
  if (tone <= 4) return "rgba(255,255,255,0.36)";
  if (tone <= 6) return "rgba(142,142,136,0.46)";
  if (tone <= 7) return "rgba(126,126,120,0.42)";
  return "rgba(255,255,255,0.16)";
}

function getSideStroke(tone: number): string {
  if (tone <= 4) return "rgba(34,34,34,0.07)";
  if (tone <= 6) return "rgba(84,84,80,0.26)";
  if (tone <= 7) return "rgba(78,78,74,0.22)";
  return "rgba(22,22,22,0.14)";
}

function getHighlightStroke(tone: number): string {
  if (tone <= 2) return "rgba(255,255,255,0.26)";
  if (tone <= 4) return "rgba(255,255,255,0.32)";
  if (tone <= 6) return "rgba(255,255,255,0.31)";
  if (tone <= 7) return "rgba(255,255,255,0.28)";
  return "rgba(255,255,255,0.13)";
}

export function IsometricTile({
  tile,
  size = 34,
  depth = 0.29,
}: {
  tile: TileData;
  size?: number;
  depth?: number;
}) {
  const {
    width: tileWidth,
    topHeight: tileTopHeight,
    sideHeight: tileDepth,
  } = isometricTileDimensions(size, tile.depth ?? depth);

  const x = tile.x ?? tile.col * (size * 0.91) + (tile.row % 2 ? size * 0.44 : 0) + (tile.dx ?? 0);
  const y = tile.y ?? tile.row * (size * 0.56) + (tile.dy ?? 0);

  const scale = tile.scale ?? 1;
  const shadow = tile.shadow ?? 1;

  const topColor = getTileColor(tile.tone, "top");
  const leftColor = getTileColor(tile.tone, "left");
  const rightColor = getTileColor(tile.tone, "right");

  return (
    <g
      className="kinetic-tile"
      transform={`translate(${x}, ${y}) scale(${scale})`}
      opacity={tile.opacity}
      style={{
        filter: `drop-shadow(0 ${3.4 * shadow}px ${5.8 * shadow}px rgba(17, 17, 17, ${
          0.078 * shadow
        }))`,
      }}
    >
      {/* Top face: clean polished surface */}
      <polygon
        points={`${tileWidth / 2},0 ${tileWidth},${tileTopHeight / 2} ${tileWidth / 2},${tileTopHeight} 0,${tileTopHeight / 2}`}
        fill={topColor}
        stroke={getTopStroke(tile.tone)}
        strokeWidth={tile.tone >= 5 ? 0.86 : 0.58}
        strokeLinejoin="round"
      />

      {/* Left face: deliberately darker for real slab depth */}
      <polygon
        points={`0,${tileTopHeight / 2} ${tileWidth / 2},${tileTopHeight} ${tileWidth / 2},${tileTopHeight + tileDepth} 0,${tileTopHeight / 2 + tileDepth}`}
        fill={leftColor}
        stroke={getSideStroke(tile.tone)}
        strokeWidth={tile.tone >= 5 ? 0.66 : 0.42}
        strokeLinejoin="round"
      />

      {/* Right face: mid-value between top and left */}
      <polygon
        points={`${tileWidth},${tileTopHeight / 2} ${tileWidth / 2},${tileTopHeight} ${tileWidth / 2},${tileTopHeight + tileDepth} ${tileWidth},${tileTopHeight / 2 + tileDepth}`}
        fill={rightColor}
        stroke={getSideStroke(tile.tone)}
        strokeWidth={tile.tone >= 5 ? 0.66 : 0.42}
        strokeLinejoin="round"
      />

      {/* Specular top edge */}
      <polyline
        points={`0,${tileTopHeight / 2} ${tileWidth / 2},0 ${tileWidth},${tileTopHeight / 2}`}
        fill="none"
        stroke={getHighlightStroke(tile.tone)}
        strokeWidth={tile.tone >= 5 ? 0.74 : 0.55}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* soft inner glass ridge */}
      <polyline
        points={`${tileWidth * 0.18},${tileTopHeight * 0.48} ${tileWidth / 2},${tileTopHeight * 0.16} ${tileWidth * 0.82},${tileTopHeight * 0.48}`}
        fill="none"
        stroke={
          tile.tone <= 4
            ? "rgba(255,255,255,0.11)"
            : tile.tone <= 6
              ? "rgba(255,255,255,0.10)"
              : tile.tone <= 7
                ? "rgba(255,255,255,0.09)"
                : "rgba(255,255,255,0.05)"
        }
        strokeWidth="0.36"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Tiny lower edge line so pale tiles do not disappear into the page */}
      <polyline
        points={`0,${tileTopHeight / 2 + tileDepth} ${tileWidth / 2},${tileTopHeight + tileDepth} ${tileWidth},${tileTopHeight / 2 + tileDepth}`}
        fill="none"
        stroke={tile.tone >= 5 ? "rgba(82,82,78,0.24)" : "rgba(25,25,25,0.055)"}
        strokeWidth={tile.tone >= 5 ? 0.62 : 0.34}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function getTileColor(tone: number, face: "top" | "left" | "right"): string {
  const colors: Record<number, { top: string; left: string; right: string }> = {
    0: { top: "#E51D24", left: "#A91118", right: "#C9171E" },
    1: { top: "#F04D54", left: "#BC343A", right: "#D94047" },
    2: { top: "#F47B80", left: "#C85B61", right: "#E16A70" },
    3: { top: "#F7A8AB", left: "#D18185", right: "#E9989C" },
    4: { top: "#F7D0D2", left: "#D8B0B3", right: "#ECC0C3" },
    5: { top: "#ECECE7", left: "#C9C9C1", right: "#DBDBD4" },
    6: { top: "#DEDED8", left: "#B6B6AF", right: "#CBCBC4" },
    7: { top: "#C7C7C1", left: "#9B9B95", right: "#B1B1AB" },
    8: { top: "#B0B0AA", left: "#878782", right: "#9B9B96" },
    9: { top: "#71716D", left: "#4F4F4C", right: "#5F5F5B" },
    10: { top: "#454542", left: "#2B2B2A", right: "#363634" },
  };

  return colors[tone]?.[face] || colors[6]?.[face] || "#ECECE8";
}
