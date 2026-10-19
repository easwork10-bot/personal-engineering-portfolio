export function RequestToken({
  x,
  y,
  label,
  status,
  description,
  rejected,
}: {
  x: number;
  y: number;
  label: string;
  status: string;
  description: string;
  rejected: boolean;
}) {
  return (
    <g transform={`translate(${x},${y})`} className={`sd-token ${rejected ? "is-rejected" : ""}`}>
      <title>
        {label} · {status} · {description}
      </title>
      <circle r="6" />
      <rect x="-57" y="-42" width="114" height="24" rx="3" />
      <text textAnchor="middle" y="-26">
        {label}
      </text>
      {rejected && <path d="M-4 -4 L4 4 M4 -4 L-4 4" stroke="white" />}
    </g>
  );
}
