import { IsometricTile } from "@/components/geometry/IsometricTile";

type Block = readonly [
  x: number,
  y: number,
  width: number,
  tone: number,
  opacity: number,
  depth: number,
];

const left: readonly Block[] = [
  [-34, 163, 133, 5, 0.58, 0.48],
  [11, 183, 111, 4, 0.44, 0.38],
  [-54, 37, 96, 2, 0.45, 0.43],
  [-13, 17, 94, 3, 0.8, 0.43],
  [-97, 98, 196, 7, 0.96, 0.36],
];

const right: readonly Block[] = [
  [91, 100, 141, 4, 0.43, 0.48],
  [134, 91, 150, 2, 0.55, 0.54],
  [137, 70, 141, 0, 0.89, 0.62],
  [137, 27, 141, 0, 1, 0.55],
  [60, 127, 70, 8, 0.92, 0.52],
];

function Blocks({ blocks }: { blocks: readonly Block[] }) {
  return blocks.map(([x, y, width, tone, opacity, depth]) => (
    <IsometricTile
      key={`${x}:${y}`}
      tile={{ x, y, col: 0, row: 0, tone, opacity, shadow: 0.32 }}
      size={width}
      depth={depth}
    />
  ));
}

export function FooterEdgeGeometry() {
  return (
    <div className="portfolio-footer__geometry" aria-hidden="true">
      <div className="portfolio-footer__edge portfolio-footer__edge-left">
        <svg viewBox="0 0 206 243" focusable="false">
          <path
            className="portfolio-footer__wire"
            d="M58 106l45-26 41 23v64l-42 24-44-25v-60l44 25 42-28M102 131v60m-17-51 19 10 62-36 24 14"
          />
          <Blocks blocks={left} />
          <path className="portfolio-footer__cross" d="M186 110h11m-5.5-5.5v11" />
        </svg>
      </div>
      <div className="portfolio-footer__edge portfolio-footer__edge-right">
        <svg viewBox="0 0 229 237" focusable="false">
          <path
            className="portfolio-footer__wire"
            d="M99 81l63-37 65 38v91l-65 37-63-36V81l63 37 65-36M162 118v92m-4-93-93 54-27-16-34 20v30m0-30 34 20 28-16"
          />
          <path d="m162 44 65 38v91l-65 37V44Z" fill="#f4a2a5" fillOpacity=".22" />
          <Blocks blocks={right} />
          <path className="portfolio-footer__cross" d="M180 25h14m-7-7v14" />
        </svg>
      </div>
    </div>
  );
}
