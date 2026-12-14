import { useCopy } from "@/i18n/use-copy";
import { useId } from "react";
import "./work-ending-transition.css";

const boundary = "M0 4H229L268 30H432L469 53H1223L1258 30H1390L1428 4H1672";

type Material = {
  top: string;
  left: string;
  right: string;
  edge: string;
  opacity?: number;
};

const paper = { top: "#fffaf5", left: "#efe5df", right: "#c9bdbc", edge: "#a99c99" };
const pale = { top: "#f9f2ee", left: "#dfd3d1", right: "#b9adad", edge: "#b3a4a3" };
const rose = { top: "#ffe4e3", left: "#f6c0c3", right: "#d8878d", edge: "#dc9a9f", opacity: 0.78 };
const red = { top: "#f92a3a", left: "#d71728", right: "#9c101d", edge: "#ce1526" };
const glass = { top: "#fbaab0", left: "#ffb9ba", right: "#f6747e", edge: "#eb5d68", opacity: 0.16 };

function Voxel({
  x,
  y,
  halfWidth,
  depth,
  material,
}: {
  x: number;
  y: number;
  halfWidth: number;
  depth: number;
  material: Material;
}) {
  const rise = halfWidth * 0.57;
  return (
    <g
      transform={`translate(${x} ${y})`}
      stroke={material.edge}
      strokeWidth=".72"
      strokeLinejoin="round"
      fillOpacity={material.opacity}
    >
      <polygon
        fill={material.left}
        points={`${-halfWidth},0 0,${rise} 0,${rise + depth} ${-halfWidth},${depth}`}
      />
      <polygon
        fill={material.right}
        points={`${halfWidth},0 0,${rise} 0,${rise + depth} ${halfWidth},${depth}`}
      />
      <polygon fill={material.top} points={`0,${-rise} ${halfWidth},0 0,${rise} ${-halfWidth},0`} />
    </g>
  );
}

function VoxelSculpture() {
  const glow = `${useId()}-rose-glow`;
  return (
    <svg className="work-ending__voxel" viewBox="0 0 172 132" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={glow}>
          <stop stopColor="#bc2635" stopOpacity=".23" />
          <stop offset=".54" stopColor="#e17177" stopOpacity=".14" />
          <stop offset="1" stopColor="#f59898" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="85" cy="100" rx="85" ry="28" fill={`url(#${glow})`} />
      <Voxel x={82} y={44} halfWidth={43} depth={52} material={glass} />
      <Voxel x={77} y={45} halfWidth={16} depth={12} material={paper} />
      <Voxel x={115} y={58} halfWidth={25} depth={11} material={rose} />
      <Voxel x={53} y={69} halfWidth={29} depth={12} material={paper} />
      <Voxel x={37} y={93} halfWidth={15} depth={5} material={pale} />
      <Voxel x={91} y={86} halfWidth={25} depth={14} material={red} />
      <Voxel
        x={135}
        y={92}
        halfWidth={20}
        depth={24}
        material={{ ...paper, edge: "#c3afae", opacity: 0.65 }}
      />
    </svg>
  );
}

function WorkBoundary() {
  const stroke = `${useId()}-boundary`;
  const shadow = `${useId()}-boundary-shadow`;
  return (
    <svg
      className="work-ending__boundary"
      viewBox="0 0 1672 67"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={stroke}>
          <stop stopColor="#f2212c" />
          <stop offset=".26" stopColor="#f2212c" />
          <stop offset=".45" stopColor="#ed626a" stopOpacity=".16" />
          <stop offset=".64" stopColor="#ed626a" stopOpacity=".16" />
          <stop offset=".83" stopColor="#f2212c" />
          <stop offset="1" stopColor="#f2212c" />
        </linearGradient>
        <linearGradient id={shadow}>
          <stop stopColor="#8e3d42" stopOpacity=".3" />
          <stop offset=".25" stopColor="#8e3d42" stopOpacity=".24" />
          <stop offset=".47" stopColor="#c36f72" stopOpacity=".05" />
          <stop offset=".64" stopColor="#c36f72" stopOpacity=".05" />
          <stop offset=".81" stopColor="#8e3d42" stopOpacity=".24" />
          <stop offset="1" stopColor="#8e3d42" stopOpacity=".3" />
        </linearGradient>
      </defs>
      <g fill="none" strokeLinejoin="round">
        <path
          className="work-ending__boundary-shadow"
          d={boundary}
          stroke={`url(#${shadow})`}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={boundary}
          stroke={`url(#${shadow})`}
          strokeWidth="1"
          transform="translate(0 -2.5)"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={boundary}
          stroke={`url(#${stroke})`}
          strokeWidth="1.45"
          vectorEffect="non-scaling-stroke"
        />
      </g>
    </svg>
  );
}

function SignalTrace() {
  return (
    <svg
      className="work-ending__trace"
      viewBox="0 0 700 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M6 22H211q11 0 21 6l43 23q8 4 18 4H400"
        fill="none"
        stroke="#6f7475"
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M400 55H700"
        fill="none"
        stroke="#a39c9b"
        strokeDasharray="4 3"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      <ellipse cx="6" cy="22" rx="4.2" ry="4.2" fill="#fff7f3" stroke="#e81522" strokeWidth="1.4" />
      <rect x="395.5" y="50.5" width="9" height="9" fill="#e81522" />
    </svg>
  );
}

export function WorkEndingTransition() {
  const t = useCopy();
  return (
    <div className="work-ending">
      <WorkBoundary />
      <div className="work-ending__draft" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="work-ending__inner">
        <div className="work-ending__annotation">
          <p className="work-ending__title">
            {t(t("Project trace") + " ")}
            <span aria-hidden="true">/</span> <strong>{t("End")}</strong>
          </p>
          <p className="work-ending__summary">{t("End of Work showcase")}</p>
        </div>
        <SignalTrace />
        <p className="work-ending__status" aria-hidden="true">
          {t(t("Signal resolved") + " ")}
          <span>[ ✓ ]</span>
        </p>
      </div>
      <VoxelSculpture />
    </div>
  );
}
