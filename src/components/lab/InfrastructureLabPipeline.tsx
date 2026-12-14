import { useCopy } from "@/i18n/use-copy";
import { useId, useState } from "react";
import { INFRA_LAB, type InfrastructureLayer } from "@/content/portfolio";
import "./infrastructure-lab-pipeline.css";

type Service = (typeof INFRA_LAB.layers)[number];

const initialService =
  INFRA_LAB.layers.find((service) => "highlight" in service && service.highlight)?.k ??
  INFRA_LAB.layers[0].k;

const face = "M62 1.5H290Q298 1.5 295 9L246 129Q244 135 237 135H8Q1 135 4 128L53 8Q56 1.5 62 1.5Z";
const base = "M295 8.8L297 15L248 137Q245 143 238 143H8Q2 143 3.5 137L4 128H241Z";

function TerrainMotif() {
  return (
    <>
      <path d="M1 50 20 38l9-2l17-15l11 2L75 8l8 1L95 0l14 5l4 8l11 1" />
      <path d="M13 48l13-8l10-3l13-13l8 2l15-10l4-5l9-1l11-7l10 4l5 8l12 2" />
      <path d="M25 47l11-6l8-2l10-9l7 1l11-6l7-9l10-3l9-7l8 4l6 9l13 2" />
      <path d="M42 45l11-5l8-7l5 1l13-6l7-9l7-1l8-6l5 4l7 8l12 2" />
      <path d="M60 43l10-10l8 1l7-5l6-7l8-1l6-5l9 13l12 2M81 40l10-10l12-3l4-6l9 11l9 1" />
      <path d="M1 50l126-6M50 46l15-4l11 1l8-4l20-3l9-6M17 47l2-4m26-10l6-6m20-7l6-4m17 16l4-3m9 10l6-7m-9-19l4 3" />
    </>
  );
}

function ContourMotif() {
  return (
    <>
      <path d="M6-10c9 8 4 22 22 27s20 0 31 8s16 19 34 20s26-11 34-9" />
      <path d="M12-9c7 8 4 18 20 22s19 0 32 8s14 17 31 18s24-11 31-8" />
      <path d="M18-8c7 8 5 16 17 18s21 1 33 8s15 14 29 13s21-9 33-6" />
      <path d="M24-9c6 8 5 15 15 17s20 1 32 7s16 12 28 10s18-7 28-5" />
      <path d="M30-7c5 6 6 12 13 13s22 1 33 7s16 8 26 6s16-6 24-3" />
      <path d="M37-8c4 7 8 11 13 11s18 1 28 4s16 9 26 7s13-4 23-3" />
      <path d="M49-8c4 11 13 8 22 10s14 5 28 6s20-3 28-1" />
    </>
  );
}

function FingerprintMotif() {
  return (
    <g transform="translate(21 -2)">
      <path d="M7 28C10 14 19 4 33 4c18 0 32 15 32 36c0 9-4 17-9 25" />
      <path d="M11 37c2-15 10-29 24-29c16 0 26 14 26 33c0 10-4 18-10 26" />
      <path d="M14 43c3-17 8-31 21-31c13 0 22 12 22 28c0 12-5 21-11 28" />
      <path d="M18 51c4-9 3-22 8-30c4-6 11-8 17-4c8 5 11 16 10 26c-1 10-6 23-13 26" />
      <path d="M22 57c7-12 4-24 8-32c3-6 8-7 12-3c6 5 8 15 7 23c-1 8-5 18-11 21" />
      <path d="M26 61c6-8 6-22 7-28c1-9 7-10 9-4c7 15-1 30-5 33" />
      <path d="M30 61c4-6 5-14 6-23c0-5 1-8 3-6c4 7 2 19-4 27M65 35l2 6l-1 8M9 33l-2 8l-3 4" />
    </g>
  );
}

function Cube({ x, y }: { x: number; y: number }) {
  return (
    <path
      d="M0 7 14 0 28 7v15l-14 7L0 22ZM0 7l14 7l14-7M14 14v15"
      transform={`translate(${x} ${y})`}
    />
  );
}

function CubesMotif() {
  return (
    <>
      <Cube x={34} y={8} />
      <Cube x={62} y={8} />
      <Cube x={90} y={8} />
      <Cube x={20} y={29} />
      <Cube x={48} y={29} />
    </>
  );
}

function DatabaseMotif() {
  return (
    <g transform="translate(27 7)">
      <ellipse cx="20" cy="7" rx="18" ry="6" />
      <path d="M2 7v36c0 8 36 8 36 0V7M2 18c0 8 36 8 36 0M2 29c0 8 36 8 36 0M2 40c0 8 36 8 36 0" />
      <ellipse cx="61" cy="7" rx="18" ry="6" />
      <path d="M43 7v36c0 8 36 8 36 0V7M43 18c0 8 36 8 36 0M43 29c0 8 36 8 36 0M43 40c0 8 36 8 36 0" />
      <path d="M9 21v3m4-2v3m-4 8v3m4-2v3m37-15v3m4-2v3m-4 8v3m4-2v3" opacity=".66" />
    </g>
  );
}

const motifs = {
  Edge: TerrainMotif,
  Proxy: ContourMotif,
  Auth: FingerprintMotif,
  Apps: CubesMotif,
  Data: DatabaseMotif,
} satisfies Record<InfrastructureLayer, () => React.JSX.Element>;

function SlabArt({ service }: { service: InfrastructureLayer }) {
  const id = useId();
  const Motif = motifs[service];

  return (
    <svg
      className="infra-lab-pipeline__art"
      viewBox="0 0 300 146"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={`${id}-face`}>
          <path d={face} />
        </clipPath>
        <pattern id={`${id}-hatch`} width="3.4" height="3.4" patternUnits="userSpaceOnUse">
          <path d="M-1 1 1-1m-1 4.4L3.4 0m-1 4.4 2.4-2.4" stroke="#eaded2" strokeWidth=".72" />
        </pattern>
        <linearGradient id={`${id}-finish`} x2=".75" y2="1">
          <stop stopColor="#fff9f1" stopOpacity=".28" />
          <stop offset="1" stopColor="#e7b9a8" stopOpacity=".12" />
        </linearGradient>
      </defs>
      <path className="infra-lab-pipeline__base" d={base} />
      <path d={base} fill={`url(#${id}-hatch)`} />
      <path className="infra-lab-pipeline__face" d={face} />
      <path className="infra-lab-pipeline__finish" d={face} fill={`url(#${id}-finish)`} />
      <g clipPath={`url(#${id}-face)`}>
        <g className="infra-lab-pipeline__motif" transform="translate(168 0)">
          <Motif />
        </g>
        <path className="infra-lab-pipeline__focus" d={face} />
      </g>
    </svg>
  );
}

function PipelineStep({
  service,
  index,
  selected,
  connected,
  select,
}: {
  service: Service;
  index: number;
  selected: boolean;
  connected: boolean;
  select: (key: InfrastructureLayer) => void;
}) {
  const t = useCopy();
  const details = useId();

  return (
    <li className="infra-lab-pipeline__item" data-connected={connected || undefined}>
      <button
        type="button"
        className="infra-lab-pipeline__step"
        data-service={service.k}
        aria-label={t(service.k)}
        aria-describedby={details}
        aria-pressed={selected}
        onClick={() => select(service.k)}
      >
        <SlabArt service={service.k} />
        <span className="infra-lab-pipeline__text">
          <span className="infra-lab-pipeline__number" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="infra-lab-pipeline__name">{t(service.k)}</span>
          <span className="infra-lab-pipeline__details" id={details}>
            {t(service.v)}
          </span>
        </span>
      </button>
      {index < INFRA_LAB.layers.length - 1 && (
        <span className="infra-lab-pipeline__connector" aria-hidden="true" />
      )}
    </li>
  );
}

export function InfrastructureLabPipeline() {
  const t = useCopy();
  const [selected, select] = useState<InfrastructureLayer>(initialService);

  return (
    <ol
      className="infra-lab-pipeline"
      aria-label={t("Personal infrastructure service path")}
      role="list"
    >
      {INFRA_LAB.layers.map((service, index) => (
        <PipelineStep
          key={service.k}
          service={service}
          index={index}
          selected={service.k === selected}
          connected={service.k === selected || INFRA_LAB.layers[index + 1]?.k === selected}
          select={select}
        />
      ))}
    </ol>
  );
}
