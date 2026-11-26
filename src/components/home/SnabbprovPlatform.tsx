type DeckPoint = readonly [along: number, across: number];

const ink = "#44393d";
const rail = "#382e33";
const line = "#b8a7a9";
const red = "#ed202d";
const yellow = "#eeb64d";
const deckThickness = 34;

// The whole deck, including markings, shares these two projected axes.
function project([along, across]: DeckPoint, rise = 0) {
  const x = 50 + along * 507 + across * 285;
  const y = 298 - along * 264 + across * 165 - rise;

  return `${x.toFixed(2)},${y.toFixed(2)}`;
}

function projectedLine(points: readonly DeckPoint[], rise = 0) {
  return points.map((point) => project(point, rise)).join(" ");
}

function deckRect(along: number, across: number, width: number, depth: number) {
  return projectedLine([
    [along, across],
    [along + width, across],
    [along + width, across + depth],
    [along, across + depth],
  ]);
}

function fascia(start: DeckPoint, end: DeckPoint, top: number, bottom: number) {
  return [
    project(start, top),
    project(end, top),
    project(end, bottom),
    project(start, bottom),
  ].join(" ");
}

const leftCorner: DeckPoint = [0, 0];
const nearCorner: DeckPoint = [0, 1];
const rightCorner: DeckPoint = [1, 1];
const leftRail: readonly DeckPoint[] = [
  [0.047, 0.025],
  [0.18, 0.025],
  [0.32, 0.025],
  [0.46, 0.025],
  [0.6, 0.025],
  [0.74, 0.025],
  [0.86, 0.025],
  [0.982, 0.025],
];
const rightRail: readonly DeckPoint[] = [
  [0.982, 0.025],
  [0.982, 0.208],
  [0.982, 0.398],
  [0.982, 0.588],
  [0.982, 0.778],
  [0.982, 0.964],
];
const alongSlotCenters = [0.125, 0.291, 0.457, 0.628, 0.794, 0.921];
const acrossSlotCenters = [0.158, 0.325, 0.49, 0.658, 0.825];

function BookingSlots() {
  return (
    <g>
      {alongSlotCenters.map((along, column) =>
        acrossSlotCenters.map((across, row) => {
          if ((column === 5 && row === 0) || (column === 0 && row === 4)) return null;

          const found = column === 3 && row === 2;

          return (
            <polygon
              key={`${along}-${across}`}
              points={deckRect(along - 0.06, across - 0.07, 0.12, 0.14)}
              fill={found ? red : (column + row) % 3 === 0 ? "#f1ebea" : "#fbf7f5"}
              stroke={found ? "#d31e29" : line}
              strokeWidth={found ? 1.35 : 1.05}
            />
          );
        }),
      )}
      <path
        d="m499 212 8 7 14-16"
        fill="none"
        stroke="#fffaf6"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function Guardrail({ posts }: { posts: readonly DeckPoint[] }) {
  return (
    <g fill="none" stroke={rail} strokeLinecap="round">
      <polyline points={projectedLine(posts, 35)} strokeWidth="1.8" />
      <polyline points={projectedLine(posts, 18)} strokeWidth="1.35" />
      {posts.map((post) => (
        <path key={project(post)} d={`M${project(post)}L${project(post, 35)}`} strokeWidth="1.35" />
      ))}
    </g>
  );
}

function HazardStripe({ edge, start }: { edge: "left" | "near"; start: number }) {
  const stripeWidth = edge === "left" ? 0.022 : 0.014;
  const position = (offset: number): DeckPoint => (edge === "left" ? [0, offset] : [offset, 1]);

  return (
    <g>
      {Array.from({ length: 5 }, (_, index) => {
        const leading = start + index * stripeWidth;
        const trailing = leading + stripeWidth;
        const slant = (edge === "left" ? -1 : 1) * stripeWidth * 0.38;

        return (
          <polygon
            key={index}
            points={[
              project(position(leading), 0.7),
              project(position(trailing), 0.7),
              project(position(trailing + slant), -11),
              project(position(leading + slant), -11),
            ].join(" ")}
            fill={index % 2 === 0 ? yellow : "#65545a"}
          />
        );
      })}
    </g>
  );
}

function SafetyCone({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={ink} strokeWidth="1.15">
      <path d="m-10 0 11-5 13 6-12 6z" fill="#74646a" opacity=".16" stroke="none" />
      <path d="m-14-1 12-6 14 7-12 6z" fill="#ee303c" />
      <path d="m-7-2 4-23q0-3 3-3t3 3l5 23q-8 6-15 0z" fill="#eb333c" />
      <path
        d="m-4.1-18-1.1 6q5 2.8 10.5.3l-1.2-5.7q-3.6 1.5-8.2-.6z"
        fill="#fffcf9"
        stroke="none"
      />
      <path d="m-5.8-8-1 5.7q7 4 14.6.4L6.6-8q-6 2.7-12.4 0z" fill="#fffcf9" stroke="none" />
      <path d="m1-24 5 21" fill="none" stroke="#ff7d80" strokeWidth=".8" />
    </g>
  );
}

export function SnabbprovPlatform() {
  return (
    <g strokeLinejoin="round">
      <g>
        <path d="M3 412 539 148l289 163-521 228z" fill="#d7c4c4" opacity=".13" />
        <path d="m48 390 258 150 507-214-32-6-474 204z" fill="#cbb6b8" opacity=".16" />
        <polygon
          points={fascia([0.026, 0.072], [0.026, 0.975], -24, -72)}
          fill="#c9aeb3"
          stroke="#a48b90"
          strokeWidth="1.1"
        />
        <polygon
          points={fascia([0.026, 0.975], [0.952, 0.975], -24, -72)}
          fill="#b99ba2"
          stroke="#a48b90"
          strokeWidth="1.1"
        />
        <polyline
          points={projectedLine(
            [
              [0.026, 0.072],
              [0.026, 0.975],
              [0.952, 0.975],
            ],
            -64,
          )}
          fill="none"
          stroke="#d5bbc0"
          strokeWidth="1"
        />
      </g>

      <g stroke={ink} strokeWidth="1.65">
        <polygon points={fascia(leftCorner, nearCorner, 0, -deckThickness)} fill="#e8dbdc" />
        <polygon points={fascia(nearCorner, rightCorner, 0, -deckThickness)} fill="#e3d2d5" />
        <polygon points={deckRect(0, 0, 1, 1)} fill="#f8f3f0" />
      </g>
      <polyline
        points={projectedLine([leftCorner, nearCorner, rightCorner], -5)}
        fill="none"
        stroke="#fff9f4"
        strokeWidth="1"
      />

      <BookingSlots />
      <polyline
        points={projectedLine([
          [0.069, 0.823],
          [0.069, 0.949],
          [0.861, 0.949],
        ])}
        fill="none"
        stroke="#dbcdcc"
        strokeWidth="1"
      />
      <g fill={yellow}>
        <polygon points={deckRect(0.047, 0.112, 0.008, 0.152)} />
        <polygon points={deckRect(0.366, 0.176, 0.007, 0.147)} />
        <polygon points={deckRect(0.384, 0.176, 0.005, 0.123)} />
      </g>
      <HazardStripe edge="left" start={0.017} />
      <HazardStripe edge="near" start={0.018} />
      <HazardStripe edge="near" start={0.89} />

      <Guardrail posts={leftRail} />
      <Guardrail posts={rightRail} />
      <SafetyCone x={550} y={65} scale={1.12} />
      <SafetyCone x={320} y={430} scale={1.14} />
    </g>
  );
}
