const STEP = "M145 9H518l26 20h573l33 27h411";

/** The light face overlays the empty bottom of the dark exhibit at the seam. */
export function InfrastructureHandoff() {
  return (
    <div className="infra-handoff" aria-hidden="true">
      <svg viewBox="0 0 1672 64" preserveAspectRatio="none" focusable="false">
        <path d="M0 11H518l26 20h573l33 27h522v8H0Z" fill="var(--infra-paper)" />
        <path
          d="M0 11H518l26 20h573l33 27h522v6h-525l-34-26H540l-26-20H0Z"
          fill="#e8ddda"
          opacity=".62"
        />
        <path className="infra-handoff__edge" d={STEP} vectorEffect="non-scaling-stroke" />
        <path className="infra-handoff__inset" d={STEP} vectorEffect="non-scaling-stroke" />
        <path d="m548 27 14-14" fill="none" stroke="#fff6ef" strokeWidth="4" />
        <rect x="556" y="1" width="18" height="18" rx="1" fill="var(--infra-signal)" />
        <rect
          x="1555"
          y="48"
          width="17"
          height="16"
          fill="var(--infra-paper)"
          stroke="var(--infra-signal)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
