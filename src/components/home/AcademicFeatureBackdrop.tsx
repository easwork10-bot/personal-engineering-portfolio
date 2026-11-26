import { useEffect, useId, useRef, type Ref } from "react";
import {
  buildCluster,
  type VoxelCube,
  type VoxelMaterial,
} from "@/components/geometry/hero-voxels";
import { createProximityField } from "@/components/geometry/proximity-field";
import { useTilePointer } from "@/components/geometry/tile-interaction";
import { academicEdgeUnits, edgeVolumeId, type AcademicEdgeVolume } from "./academic-edge-field";

// Academic's slate blue replaces the hero's middle-gray material in this scene.
const materials: Record<VoxelMaterial, readonly [string, string, string]> = {
  red: ["#f82426", "#e11622", "#b81120"],
  crimson: ["#e71923", "#bd121b", "#9e1220"],
  dark: ["#7e7979", "#635f62", "#4b494d"],
  gray: ["#46617e", "#375575", "#2e496a"],
  lgray: ["#f4ede7", "#cabcaf", "#e0d5cc"],
  pink: ["#fce8e4", "#ecc5be", "#f4d3c9"],
  smoke: ["#c4b7ae", "#a89a90", "#b7a99d"],
  rose: ["#ff9a93", "#e86b6b", "#f5827d"],
};

const faces = [0, 1, 2] as const;
const translucentMaterials = ["dark", "gray", "lgray", "pink", "smoke", "rose"] as const;
type OpacityRamp = readonly [start: number, end: number];

// The exposed top retains its color. The side faces fade separately towards
// the floor, so overlapping volumes keep their own projection and read as glass.
const facetOpacity: Record<
  (typeof translucentMaterials)[number],
  readonly [OpacityRamp, OpacityRamp, OpacityRamp]
> = {
  dark: [
    [0.85, 0.69],
    [0.83, 0.42],
    [0.72, 0.29],
  ],
  gray: [
    [0.99, 0.87],
    [0.94, 0.45],
    [0.99, 0.29],
  ],
  lgray: [
    [0.92, 0.64],
    [0.81, 0.39],
    [0.69, 0.2],
  ],
  pink: [
    [0.75, 0.48],
    [0.82, 0.28],
    [0.65, 0.17],
  ],
  smoke: [
    [0.91, 0.7],
    [0.87, 0.56],
    [0.75, 0.32],
  ],
  rose: [
    [0.92, 0.65],
    [0.87, 0.35],
    [0.75, 0.24],
  ],
};

function FacetDefinitions({ id }: { id: string }) {
  return (
    <defs>
      {translucentMaterials.flatMap((material) =>
        faces.map((face) => {
          const color = materials[material][face];
          const [start, end] = facetOpacity[material][face];

          return (
            <linearGradient
              key={`${material}-${face}`}
              id={`${id}-${material}-${face}`}
              x1={face === 2 ? "18%" : "0"}
              x2={face === 1 ? "18%" : "0"}
              y1="0"
              y2="100%"
            >
              <stop stopColor={color} stopOpacity={start} />
              <stop offset="1" stopColor={color} stopOpacity={end} />
            </linearGradient>
          );
        }),
      )}
    </defs>
  );
}

const leftScaffold = buildCluster(-3, 247, 40, [
  [
    -1,
    0,
    [
      ["smoke", 1, 0.36],
      ["lgray", 1, 0.56],
    ],
  ],
  [0, 0, [["lgray", 2, 0.42]]],
  [
    0,
    -1,
    [
      ["lgray", 1, 0.48],
      ["pink", 1, 0.54],
    ],
  ],
  [1, 0, [["lgray", 1, 0.42]]],
  [0, -2, [["lgray", 1, 0.24]]],
]);

const rightScaffold = buildCluster(160, 255, 34, [
  [-2, 0, [["lgray", 1, 0.38]]],
  [
    -1,
    0,
    [
      ["lgray", 1, 0.45],
      ["lgray", 1, 0.36],
    ],
  ],
  [
    0,
    0,
    [
      ["lgray", 1, 0.28],
      ["pink", 2, 0.32],
    ],
  ],
  [0, 1, [["lgray", 1, 0.38]]],
  [1, 0, [["pink", 2, 0.38]]],
]);

const leftVolumes: readonly AcademicEdgeVolume[] = [
  { cx: 64, cy: 174, size: 44, material: "wire", opacity: 0.56, color: "#424047" },
  { cx: 18, cy: 282, size: 53, material: "wire", opacity: 0.15 },
  { cx: 0, cy: 146, size: 48, material: "crimson", opacity: 0.97, loose: true },
  ...leftScaffold,
  { cx: 25, cy: 164, size: 35, material: "rose", opacity: 0.49 },
  { cx: 29, cy: 246, size: 37, material: "dark", opacity: 0.34 },
  { cx: 64, cy: 248, size: 40, material: "gray", opacity: 0.96, loose: true },
  { cx: 32, cy: 266, size: 38, material: "lgray", opacity: 0.45 },
  { cx: -4, cy: 323, size: 46, material: "red", opacity: 0.71, loose: true },
  { cx: 19, cy: 304, size: 23, material: "rose", opacity: 0.38 },
];

const rightVolumes: readonly AcademicEdgeVolume[] = [
  { cx: 164, cy: 177, size: 52, material: "wire", opacity: 0.37 },
  { cx: 94, cy: 182, size: 54, material: "smoke", opacity: 0.52 },
  { cx: 179, cy: 151, size: 48, material: "red", opacity: 0.94, loose: true },
  ...rightScaffold,
  { cx: 124, cy: 206, size: 24, material: "gray", opacity: 0.93, loose: true },
  { cx: 159, cy: 170, size: 35, material: "rose", opacity: 0.44 },
  { cx: 105, cy: 272, size: 43, material: "wire", opacity: 0.25 },
  { cx: 152, cy: 294, size: 29, material: "pink", opacity: 0.48 },
  { cx: 179, cy: 318, size: 46, material: "crimson", opacity: 0.87, loose: true },
];

const leftWidth = 182;
const rightWidth = 180;

function SolidVoxel({
  cx,
  cy,
  size,
  material,
  opacity,
  fid,
  paint,
}: VoxelCube & { fid: string; paint: string }) {
  const w = size * 0.866;
  const h = size / 2;
  const translucent = material !== "red" && material !== "crimson";
  const [top, left, right] = faces.map((face) =>
    translucent ? `url(#${paint}-${material}-${face})` : materials[material][face],
  );

  return (
    <g
      transform={`translate(${cx} ${cy})`}
      data-fid={fid}
      opacity={opacity}
      strokeLinejoin="round"
      strokeWidth=".55"
    >
      <path d={`M0 ${-size}L${w} ${-h}L0 0L${-w} ${-h}Z`} fill={top} stroke={top} />
      <path d={`M${-w} ${-h}L0 0V${size}L${-w} ${h}Z`} fill={left} stroke={left} />
      <path d={`M0 0L${w} ${-h}V${h}L0 ${size}Z`} fill={right} stroke={right} />
      {translucent && (
        <path
          d={`M${-w} ${-h}L0 ${-size}L${w} ${-h}V${h}M${-w} ${-h}L0 0L${w} ${-h}`}
          fill="none"
          stroke={materials[material][1]}
          strokeOpacity=".31"
        />
      )}
    </g>
  );
}

function WireVoxel({
  cx,
  cy,
  size,
  opacity,
  color = "#645a5b",
  fid,
}: Extract<AcademicEdgeVolume, { material: "wire" }> & { fid: string }) {
  const w = size * 0.866;
  const h = size / 2;

  return (
    <g
      data-fid={fid}
      transform={`translate(${cx} ${cy})`}
      fill="none"
      stroke={color}
      opacity={opacity}
    >
      <path
        d={`M0 ${-size}L${w} ${-h}V${h}L0 ${size}L${-w} ${h}V${-h}Z`}
        fill="#fff8f2"
        fillOpacity=".12"
        strokeWidth="1.08"
      />
      <path d={`M${-w} ${-h}L0 0L${w} ${-h}M0 0V${size}`} opacity=".46" strokeWidth=".75" />
    </g>
  );
}

function EdgeVolumes({
  volumes,
  paint,
}: {
  volumes: readonly AcademicEdgeVolume[];
  paint: string;
}) {
  return volumes.map((volume) => {
    const fid = edgeVolumeId(volume);
    if (volume.material === "wire") return <WireVoxel key={fid} {...volume} fid={fid} />;
    return volume.loose ? (
      <g key={fid} data-island={fid}>
        <SolidVoxel {...volume} fid={fid} paint={paint} />
      </g>
    ) : (
      <SolidVoxel key={fid} {...volume} fid={fid} paint={paint} />
    );
  });
}

function LeftStructure({ svgRef }: { svgRef: Ref<SVGSVGElement> }) {
  const paint = useId();

  return (
    <svg
      ref={svgRef}
      className="academic-feature-backdrop__left"
      viewBox={`0 0 ${leftWidth} 520`}
      preserveAspectRatio="xMinYMin meet"
      focusable="false"
    >
      <FacetDefinitions id={paint} />
      <g fill="none" strokeWidth=".9">
        <path d="M72 105V62L185 0" stroke="#ed423f" opacity=".56" />
        <path d="M101 76V68L153 40V47" stroke="#bb9291" opacity=".36" />
        <path d="M-22 386L114 457V508M-15 409L91 467V520" stroke="#f04b4b" opacity=".4" />
        <path d="M37 387L75 365V329L66 324V274" stroke="#a6a1a0" opacity=".58" />
        <path d="M-12 206L103 154V190L63 214" stroke="#4d4c52" opacity=".7" />
        <path d="M72 62L128 31" stroke="#f83031" opacity=".37" />
        <path d="M61 374L74 367M82 340V352M78 348H86" stroke="#ed3a3e" opacity=".84" />
      </g>
      <g fill="#f23037">
        <circle cx="72" cy="62" r="1.6" />
        <circle cx="129" cy="31" r="1.9" />
        <circle cx="130" cy="53" r="1.4" opacity=".8" />
      </g>
      <EdgeVolumes volumes={leftVolumes} paint={paint} />
      <path d="M-8 97L42 124L101 155V190" fill="none" stroke="#3d363d" strokeWidth="1.12" />
    </svg>
  );
}

function RightStructure({ svgRef }: { svgRef: Ref<SVGSVGElement> }) {
  const paint = useId();

  return (
    <svg
      ref={svgRef}
      className="academic-feature-backdrop__right"
      viewBox={`0 0 ${rightWidth} 500`}
      preserveAspectRatio="xMaxYMin meet"
      focusable="false"
    >
      <FacetDefinitions id={paint} />
      <g fill="none" strokeWidth=".9">
        <path d="M103 155V83L185 39M74 475L94 462L187 404" stroke="#706b6e" opacity=".64" />
        <path d="M92 463L184 414M1 499L184 440" stroke="#ed3e45" opacity=".64" />
        <path d="M138 286L181 262M78 281V304L141 339" stroke="#9c9290" opacity=".42" />
        <path d="M137 104L182 79M146 187L182 169" stroke="#f28883" opacity=".27" />
      </g>
      <path d="M50 155L102 126L150 154L97 184Z" fill="#cfbdb2" opacity=".38" />
      <EdgeVolumes volumes={rightVolumes} paint={paint} />
      <circle cx="94" cy="462" r="1.8" fill="#ef3a40" />
    </svg>
  );
}

const leftWave =
  "M-20 54C137 111 211 159 321 196C407 226 456 135 554 139C648 141 688 195 815 206C868 212 902 211 961 224";
const secondaryWave =
  "M-13 223C42 209 80 179 149 182C202 184 258 218 317 214C438 208 480 137 586 157C672 173 706 211 900 230";
const rightWave = "M1012 233C1112 217 1232 194 1336 167C1458 117 1550 32 1691-4";
const grayWave =
  "M-20 38C118 10 103 113 205 143C284 166 319 182 393 152C489 109 537 126 629 163C648 172 724 198 797 201";

function BottomContours() {
  const id = useId();
  const left = `${id}-academic-wave-left`;
  const right = `${id}-academic-wave-right`;
  const leftStroke = `url(#${left})`;
  const rightStroke = `url(#${right})`;

  return (
    <svg
      className="academic-feature-backdrop__waves"
      viewBox="0 0 1672 225"
      preserveAspectRatio="none"
      focusable="false"
    >
      <defs>
        <linearGradient id={left} x1="0" y1="0" x2="920" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f5484f" stopOpacity=".65" />
          <stop offset=".24" stopColor="#f47174" stopOpacity=".43" />
          <stop offset=".56" stopColor="#f36e73" stopOpacity=".51" />
          <stop offset=".86" stopColor="#f7a4a2" stopOpacity=".16" />
          <stop offset="1" stopColor="#f7a4a2" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={right} x1="1040" y1="0" x2="1672" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ef8a8a" stopOpacity="0" />
          <stop offset=".58" stopColor="#f18486" stopOpacity=".38" />
          <stop offset="1" stopColor="#f4484c" stopOpacity=".68" />
        </linearGradient>
      </defs>
      <g fill="none" strokeWidth=".7">
        {Array.from({ length: 20 }, (_, index) => (
          <path
            key={index}
            d={grayWave}
            transform={`translate(0 ${index * 3.65})`}
            stroke={index % 5 === 0 ? "#ef9c9d" : "#b9a7a7"}
            opacity={0.15 - index * 0.006}
          />
        ))}
        {Array.from({ length: 9 }, (_, index) => (
          <path
            key={index}
            d={rightWave}
            transform={`translate(0 ${index * 6.3 + 26})`}
            opacity={0.24 - index * 0.02}
            stroke={rightStroke}
          />
        ))}
        <path d={leftWave} stroke={leftStroke} strokeWidth="1.02" />
        <path d={secondaryWave} stroke={leftStroke} strokeWidth=".86" />
        <path d={secondaryWave} transform="translate(0 15)" stroke={leftStroke} opacity=".42" />
        <path d={rightWave} stroke={rightStroke} strokeWidth="1.06" />
        <path d={rightWave} transform="translate(0 27)" stroke={rightStroke} strokeWidth=".82" />
        <path d="M1063 75L1334 181L1679-6" stroke={rightStroke} opacity=".52" />
      </g>
    </svg>
  );
}

function setupEdgeField(svg: SVGSVGElement, width: number, volumes: readonly AcademicEdgeVolume[]) {
  const matrix = svg.getScreenCTM();
  if (!matrix) return null;
  const inverse = matrix.inverse();
  const left = Math.max(0, new DOMPoint(0, 0).matrixTransform(inverse).x);
  const right = Math.min(
    width,
    new DOMPoint(document.documentElement.clientWidth, 0).matrixTransform(inverse).x,
  );
  return createProximityField(svg, academicEdgeUnits(volumes, [left, right]));
}

export function AcademicFeatureBackdrop() {
  const { ref: leftRef, x, y } = useTilePointer();
  const rightRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const left = leftRef.current;
    const right = rightRef.current;
    if (!left || !right) return;

    let leftField = setupEdgeField(left, leftWidth, leftVolumes);
    let rightField = setupEdgeField(right, rightWidth, rightVolumes);
    let pending: number | null = null;
    const sync = () => {
      if (pending !== null) return;
      pending = requestAnimationFrame(() => {
        pending = null;
        const leftX = x.get();
        const leftY = y.get();
        leftField?.update(leftX, leftY);
        const leftMatrix = left.getScreenCTM();
        const rightMatrix = right.getScreenCTM();
        if (!leftMatrix || !rightMatrix) {
          rightField?.update(Infinity, Infinity);
          return;
        }
        // Convert the same section pointer into the second SVG's responsive coordinates.
        const point = new DOMPoint(leftX, leftY)
          .matrixTransform(leftMatrix)
          .matrixTransform(rightMatrix.inverse());
        rightField?.update(point.x, point.y);
      });
    };
    const resize = () => {
      if (pending !== null) {
        cancelAnimationFrame(pending);
        pending = null;
      }
      leftField?.dispose();
      rightField?.dispose();
      leftField = setupEdgeField(left, leftWidth, leftVolumes);
      rightField = setupEdgeField(right, rightWidth, rightVolumes);
    };
    const stopX = x.on("change", sync);
    const stopY = y.on("change", sync);
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      stopX();
      stopY();
      if (pending !== null) cancelAnimationFrame(pending);
      leftField?.dispose();
      rightField?.dispose();
    };
  }, [leftRef, x, y]);

  return (
    <div className="academic-feature-backdrop" aria-hidden="true">
      <LeftStructure svgRef={leftRef} />
      <RightStructure svgRef={rightRef} />
      <BottomContours />
    </div>
  );
}
