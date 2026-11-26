import { useId } from "react";

const panelOutline =
  "M6 73C2 73 1 71 4 67L50 8Q55 2 63 2H1732Q1739 2 1735 10L1702 66Q1698 73 1689 73Z";

/** Presentational panel skin. Interactive content is laid out independently above it. */
export function HeaderPanelGeometry() {
  const id = useId();
  const face = `${id}-face`;
  const module = `${id}-module`;
  const clipping = `${id}-clip`;

  return (
    <div className="site-header-geometry" aria-hidden="true">
      <svg
        className="site-header-geometry__desktop"
        viewBox="0 0 1740 76"
        preserveAspectRatio="none"
        focusable="false"
      >
        <defs>
          <linearGradient id={face} x2="0" y2="1">
            <stop stopColor="#fffaf5" />
            <stop offset="1" stopColor="#faf3ef" />
          </linearGradient>
          <linearGradient id={module} x1=".05" y1="1" x2=".74" y2="0">
            <stop stopColor="#b01721" />
            <stop offset=".52" stopColor="#c71e29" />
            <stop offset="1" stopColor="#d91c29" />
          </linearGradient>
          <clipPath id={clipping}>
            <path d={panelOutline} />
          </clipPath>
        </defs>

        <path d={panelOutline} fill="#e71829" transform="translate(1 2.5)" />
        <path d={panelOutline} fill={`url(#${face})`} />
        <g clipPath={`url(#${clipping})`}>
          <path d="M-8-2H169L126 77H-8Z" fill={`url(#${module})`} />
          <path d="M169-2 126 77" stroke="#473136" vectorEffect="non-scaling-stroke" />
          <path
            d="M1685 25h53l-6 8h-53zM1676 37h55l-5 6h-55zM1667 48h57l-6 6h-57z"
            fill="#ee7279"
            opacity=".44"
          />
          <path d="M1721 15h15l-11 20h-15zm-12 22h15l-4 7h-15z" fill="#df1d2b" />
          <path d="M1704 45h15l-6 10h-15z" fill="#d01525" />
        </g>
        <path
          d={panelOutline}
          fill="none"
          stroke="#332c2c"
          strokeWidth="1.12"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="site-header-geometry__compact" />
    </div>
  );
}
