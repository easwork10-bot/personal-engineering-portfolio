import { useCopy } from "@/i18n/use-copy";
import { useId, type ReactNode } from "react";
import { INFRA_LAB, type InfrastructureLayer } from "@/content/portfolio";

const ink = "#232329";
const red = "#ee202a";
const darkRed = "#a71b24";

type CabinetTone = "paper" | "black" | "red" | "edge" | "data";

const cabinetColors: Record<
  CabinetTone,
  { front: string; side: string; top: string; outline: string; litEdge: string }
> = {
  paper: {
    front: "#faf6f2",
    side: "#dbc6bc",
    top: "#f7eee8",
    outline: ink,
    litEdge: "#fffaf6",
  },
  black: {
    front: "#343237",
    side: "#27262b",
    top: "#8d8482",
    outline: ink,
    litEdge: "#d8ceca",
  },
  red: {
    front: "#ed1e29",
    side: "#af161e",
    top: "#ffb4ae",
    outline: "#a81d25",
    litEdge: "#fff1e9",
  },
  edge: {
    front: "#fcf9f6",
    side: "#bf2128",
    top: "#fcf7f2",
    outline: ink,
    litEdge: "#fffdf9",
  },
  data: {
    front: "#fcf9f5",
    side: "#ea1e29",
    top: "#fff7f0",
    outline: ink,
    litEdge: "#fffdf9",
  },
};

const topFace = "M9 23L87-3Q92-5 96-3L122 10Q128 13 122 16L42 44L9 29Q4 27 9 23Z";
const sideFace = "M7 27L42 42V120Q40 123 33 120L10 107Q6 105 6 100V31Q6 28 7 27Z";
const frontFace = "M42 43L121 15Q126 13 126 20V88Q126 94 121 97L51 122Q42 126 42 118Z";

function ServiceCabinet({
  x,
  y,
  size = 1,
  tone,
  mirror = false,
  layer,
  label,
  selected,
  showSelectionDetail,
  onSelect,
  children,
}: {
  x: number;
  y: number;
  size?: number;
  tone: CabinetTone;
  mirror?: boolean;
  layer: InfrastructureLayer;
  label: string;
  selected: boolean;
  showSelectionDetail: boolean;
  onSelect: (layer: InfrastructureLayer) => void;
  children: ReactNode;
}) {
  const t = useCopy();
  const { front, side, top, outline, litEdge } = cabinetColors[tone];

  return (
    <g
      className="infra-illustration__cabinet"
      data-layer={layer}
      data-emphasis={showSelectionDetail && selected ? "selected" : undefined}
      transform={`translate(${x} ${y}) scale(${size})`}
      role="button"
      tabIndex={0}
      aria-label={t(label)}
      aria-pressed={selected}
      onClick={() => onSelect(layer)}
      onKeyDown={(event) => {
        if (event.key === " ") event.preventDefault();
        if (event.key === "Enter" && !event.repeat) onSelect(layer);
      }}
      onKeyUp={(event) => {
        if (event.key === " ") onSelect(layer);
      }}
    >
      <g transform={mirror ? "translate(132 0) scale(-1 1)" : undefined}>
        <path d="M5 103L39 120L124 87L133 98L49 135L5 117Z" fill="#bd9187" opacity=".12" />
        <g
          className="infra-illustration__faces"
          stroke={outline}
          strokeWidth="1.8"
          strokeLinejoin="round"
        >
          <path d={sideFace} fill={side} />
          <path d={topFace} fill={top} />
          <path d={frontFace} fill={front} />
        </g>
        <path d="M43 46L122 18M43 46V118L49 121" fill="none" stroke={litEdge} strokeWidth="1.1" />
        <path d="M8 101L40 119L50 122L121 96" fill="none" stroke={outline} strokeOpacity=".22" />
        {tone === "black" && (
          <path
            d="M12 71L33 80M12 81L33 90M12 91L33 100"
            fill="none"
            stroke="#f5eee9"
            strokeWidth="2.8"
          />
        )}
      </g>
      <g
        transform={mirror ? "matrix(1 .13 0 1 49 71)" : "matrix(1 -.34 0 1 82 67)"}
        fill="none"
        stroke={tone === "black" || tone === "red" ? "#fff8f3" : "#201f23"}
        strokeWidth="2.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {t(children)}
      </g>
    </g>
  );
}

function Globe() {
  return (
    <>
      <circle r="23" />
      <ellipse rx="10" ry="23" />
      <path d="M0-23V23M-23 0H23M-18-14C-9-8 9-8 18-14M-18 14C-9 8 9 8 18 14" />
    </>
  );
}

function Containers() {
  return (
    <g fill="#fff8f3" stroke="none">
      <path d="M-24 3H9Q16 3 17-4L19-9Q24-5 24-1L31-2Q29 6 20 7Q17 19 8 22Q-2 28-14 22Q-24 17-24 3Z" />
      <path d="M-20-3H-14V2H-20ZM-13-3H-7V2H-13ZM-6-3H0V2H-6ZM1-3H7V2H1ZM8-3H14V2H8ZM-13-9H-7V-4H-13ZM-6-9H0V-4H-6ZM1-9H7V-4H1ZM1-15H7V-10H1Z" />
    </g>
  );
}

function AuthShield() {
  return (
    <>
      <path d="M0-24Q7-17 20-17V0Q20 14 0 25Q-20 14-20 0V-17Q-7-17 0-24Z" />
      <rect x="-7" y="-4" width="14" height="15" rx="2.5" />
      <path d="M-4-4V-8A4 4 0 0 1 4-8V-4M0 2V6" />
    </>
  );
}

function Applications() {
  return (
    <>
      <rect x="-19" y="-20" width="16" height="16" rx="2.5" />
      <rect x="4" y="-20" width="16" height="16" rx="2.5" />
      <rect x="-19" y="4" width="16" height="16" rx="2.5" />
      <rect x="4" y="4" width="16" height="16" rx="2.5" />
    </>
  );
}

function Database() {
  return (
    <>
      <ellipse cy="-17" rx="21" ry="8" />
      <path d="M-21-17V17C-21 27 21 27 21 17V-17M-21-6C-21 4 21 4 21-6M-21 5C-21 15 21 15 21 5" />
    </>
  );
}

function ArchitecturePlanes({ fill }: { fill: string }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M151 130L299 66V472L151 443Z" fill={fill} opacity=".37" />
      <path
        d="M151 130L299 66M159 144L301 86M151 130V380M151 443L291 478"
        fill="none"
        stroke="#d77c7d"
        strokeWidth=".8"
        strokeOpacity=".52"
        strokeDasharray="2.1 3.6"
      />
      <path d="M299 79L464 174V424L299 479Z" fill={fill} stroke="#383239" strokeWidth="1.25" />
      <path d="M340 224L410 249V407L340 445Z" fill="#fffaf3" fillOpacity=".19" />
      <path
        d="M340 224L410 249V407L340 445ZM340 397L410 365M353 423L403 401M353 416L403 396M353 409L403 390M354 401L403 382M353 393L403 373"
        fill="none"
        stroke="#954348"
        strokeOpacity=".48"
        strokeWidth=".72"
      />
      <path
        d="M440 165Q492 119 545 101V512L507 491L440 514Z"
        fill={fill}
        stroke="#29282d"
        strokeOpacity=".78"
        strokeWidth="1.25"
      />
      <path d="M440 165V514L636 425V135" fill={fill} stroke="#2b282e" strokeWidth="1.38" />
      <path
        d="M508 491V247L635 186"
        fill="none"
        stroke="#945455"
        strokeWidth=".7"
        strokeOpacity=".55"
      />
      <path d="M721 89L793 61V423L721 450Z" fill={fill} opacity=".55" />
      <path
        d="M721 89L793 61V423M721 89V422L687 434"
        fill="none"
        stroke="#9e605e"
        strokeWidth=".9"
        strokeOpacity=".75"
      />
      <path d="M721 213L903 131V344L721 398Z" fill={fill} stroke="#352e33" strokeWidth="1.27" />
      <path
        d="M793 417V319L1037 210V334Z"
        fill={fill}
        stroke="#52464a"
        strokeWidth=".85"
        strokeOpacity=".64"
      />
      <path
        d="M151 130L299 66M299 479L464 424L635 425M508 491L508 450M686 435L721 422M793 417L1037 334M1037 210V334"
        fill="none"
        stroke="#ce7372"
        strokeWidth=".76"
        strokeOpacity=".82"
        strokeDasharray="1 4"
      />
      <path d="M221 169V145L242 136M768 69L793 60V88" fill="none" stroke={red} strokeWidth="4.7" />
    </g>
  );
}

const mainFlow =
  "M-28 485C55 491 79 399 207 385C276 377 274 369 314 319S390 281 436 321S504 400 551 387C613 371 617 304 672 289C741 270 764 326 817 340S880 365 930 324";

const outgoingFlow =
  "M592 231C636 214 654 192 710 178S785 187 828 200C881 219 910 202 944 168C983 128 1022 120 1082 128";

function RequestFlow({
  core,
  reflection,
  horizon,
}: {
  core: string;
  reflection: string;
  horizon: string;
}) {
  return (
    <g fill="none" strokeLinecap="round">
      <path
        d="M274 331C300 201 345 94 443 59C514 28 552 29 591 49C658 82 714 92 770 151C706 122 660 114 591 103C473 80 359 184 313 325Z"
        fill={horizon}
        stroke="none"
      />
      <path
        d="M299 256C331 110 438 39 542 40C635 41 696 88 756 163"
        stroke={core}
        strokeWidth="4.3"
      />
      <path
        d="M526 45C652-18 783 62 799 158M58 456C60 391 112 310 206 277M814 246C892 253 964 271 1034 309"
        stroke="#42353b"
        strokeWidth="1.25"
        strokeDasharray="2 6"
        opacity=".73"
      />
      <path
        d="M51 457C87 450 95 380 123 354C157 322 194 363 221 371C243 377 262 367 274 358"
        stroke="#635a59"
        strokeWidth="12"
        strokeOpacity=".72"
      />
      <path
        d="M50 456C81 441 97 380 124 355C158 330 189 362 215 369C237 376 254 370 271 360"
        stroke="#c6b5ad"
        strokeWidth="2"
      />
      <path
        d="M43 458C80 432 96 385 123 351C155 325 187 352 203 366L226 373"
        stroke="#3d3536"
        strokeWidth="1.2"
      />
      <path d={mainFlow} stroke={core} strokeWidth="17" />
      <path d={mainFlow} stroke={reflection} strokeWidth="4.9" />
      <path d={mainFlow} stroke="#fff2ef" strokeWidth="1.15" strokeOpacity=".72" />
      <path
        d="M-19 493C63 484 104 423 187 405C269 388 285 374 325 332C373 280 425 334 447 352C503 399 527 423 578 386S614 300 685 265C730 243 795 315 831 335S884 344 913 322"
        stroke={core}
        strokeWidth="2.85"
      />
      <path
        d="M-20 504C71 484 112 423 180 415C286 399 298 349 341 332C410 297 469 399 532 410C619 421 615 319 675 306C730 288 758 331 814 349S867 371 923 341"
        stroke={core}
        strokeWidth="1.1"
        strokeOpacity=".37"
      />
      <path d={outgoingFlow} stroke={core} strokeWidth="10.7" />
      <path d={outgoingFlow} stroke="#ff7e79" strokeWidth="4.2" strokeOpacity=".73" />
      <path d={outgoingFlow} stroke="#fff3ed" strokeWidth="1" strokeOpacity=".8" />
      <path
        d="M703 165C767 126 809 207 874 206C932 205 950 81 1075 80M710 166C777 144 824 209 868 196C931 180 965 93 1062 85M702 171C764 154 822 215 878 209C932 203 971 105 1075 96M717 173C778 155 829 201 876 195C945 185 970 120 1080 111"
        stroke="#ec6665"
        strokeWidth=".9"
        strokeOpacity=".47"
      />
    </g>
  );
}

function Junction({
  x,
  y,
  size = 16,
  angled = false,
}: {
  x: number;
  y: number;
  size?: number;
  angled?: boolean;
}) {
  return (
    <rect
      x={-size / 2}
      y={-size / 2}
      width={size}
      height={size}
      rx="1.4"
      transform={`translate(${x} ${y})${angled ? " skewY(-23)" : ""}`}
      fill="#fff8f2"
      stroke={red}
      strokeWidth="3.8"
    />
  );
}

function SignalDots({ x, y, columns }: { x: number; y: number; columns: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill={red}>
      {Array.from({ length: columns }, (_, column) =>
        [0, 1, 2].map((row) => (
          <circle
            key={`${column}:${row}`}
            cx={column * 12}
            cy={row * 8}
            r="1.3"
            opacity={1 - (column / columns) * 0.7}
          />
        )),
      )}
    </g>
  );
}

function PlaneConnections() {
  return (
    <>
      <g fill="none" strokeLinecap="round">
        <path
          d="M227 389V483M585 193V362M687 433Q630 471 558 473L508 491M345 261L372 270M793 278L898 231M885 310L918 324"
          stroke="#bd4c50"
          strokeOpacity=".68"
          strokeWidth=".92"
          strokeDasharray="2 3.5"
        />
        <path
          d="M207 257L234 248M477 245Q519 212 547 204L609 188"
          stroke={ink}
          strokeWidth="1.38"
        />
        <path d="M519 110L544 100L545 107" stroke={ink} strokeWidth="4.1" />
        <path d="M467 340L514 367L545 373L584 385" stroke="#5a3b41" strokeWidth=".94" />
        <path d="M508 447V491" stroke="#ad5154" strokeOpacity=".51" strokeWidth=".86" />
      </g>
      <Junction x={227} y={389} size={19} />
      <Junction x={545} y={207} size={12} angled />
      <Junction x={684} y={431} size={12} angled />
      <Junction x={948} y={170} size={19} />
      <g fill={darkRed}>
        <circle cx="364" cy="275" r="2.9" />
        <circle cx="508" cy="447" r="3.3" />
        <circle cx="545" cy="356" r="3.05" />
        <circle cx="585" cy="362" r="2.3" />
        <circle cx="659" cy="121" r="2.05" />
        <circle cx="721" cy="422" r="1.75" />
        <circle cx="879" cy="262" r="1.65" />
      </g>
      <g fill={ink}>
        <circle cx="207" cy="257" r="2.1" />
        <circle cx="227" cy="483" r="1.9" />
        <circle cx="477" cy="245" r="2.55" />
        <circle cx="609" cy="188" r="3.0" />
        <circle cx="793" cy="417" r="1.85" />
        <circle cx="1037" cy="210" r="1.6" />
      </g>
      <SignalDots x={177} y={452} columns={4} />
      <SignalDots x={741} y={452} columns={4} />
      <SignalDots x={960} y={48} columns={6} />
    </>
  );
}

const cabinets = {
  Edge: { x: 200, y: 190, tone: "edge", Icon: Globe },
  Proxy: { x: 369, y: 224, size: 1.22, tone: "black", Icon: Containers },
  Auth: { x: 584, y: 101, size: 1.16, tone: "red", Icon: AuthShield },
  Apps: { x: 744, y: 223, size: 0.92, tone: "paper", Icon: Applications },
  Data: { x: 881, y: 294, size: 0.89, tone: "data", mirror: true, Icon: Database },
} as const satisfies Record<
  InfrastructureLayer,
  {
    x: number;
    y: number;
    size?: number;
    tone: CabinetTone;
    mirror?: boolean;
    Icon: () => ReactNode;
  }
>;

export function InfrastructureIllustration({
  selectedLayer,
  showSelectionDetail,
  onSelect,
}: {
  selectedLayer: InfrastructureLayer;
  showSelectionDetail: boolean;
  onSelect: (layer: InfrastructureLayer) => void;
}) {
  const t = useCopy();
  const id = useId();
  const panel = `${id}-infra-plane`;
  const flow = `${id}-infra-flow`;
  const reflection = `${id}-infra-reflection`;
  const atmosphere = `${id}-infra-arc`;

  return (
    <svg
      className="infra-illustration"
      viewBox="0 0 1060 535"
      role="group"
      aria-label={t("Infrastructure diagram")}
      focusable="false"
    >
      <defs>
        <linearGradient id={panel} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#fffaf6" stopOpacity=".33" />
          <stop offset=".58" stopColor="#fff9f3" stopOpacity=".24" />
          <stop offset="1" stopColor="#c58e7d" stopOpacity=".2" />
        </linearGradient>
        <linearGradient id={flow} x1="1" x2="1060" gradientUnits="userSpaceOnUse">
          <stop stopColor={red} stopOpacity="0" />
          <stop offset=".18" stopColor="#f0373a" stopOpacity=".9" />
          <stop offset=".34" stopColor="#f0202c" />
          <stop offset=".52" stopColor="#d00e21" />
          <stop offset=".67" stopColor="#f11a27" />
          <stop offset=".79" stopColor="#e42c34" stopOpacity=".69" />
          <stop offset=".93" stopColor="#f41425" />
          <stop offset="1" stopColor="#ed3741" stopOpacity=".72" />
        </linearGradient>
        <linearGradient id={reflection} x1="1" x2="1060" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ff7775" stopOpacity="0" />
          <stop offset=".13" stopColor="#ff7775" stopOpacity=".64" />
          <stop offset=".45" stopColor="#ff7775" stopOpacity=".83" />
          <stop offset="1" stopColor="#ff7775" stopOpacity=".68" />
        </linearGradient>
        <linearGradient id={atmosphere} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#f05c53" stopOpacity=".16" />
          <stop offset=".76" stopColor="#e88b81" stopOpacity=".05" />
          <stop offset="1" stopColor="#e56b66" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ArchitecturePlanes fill={`url(#${panel})`} />
      <RequestFlow
        core={`url(#${flow})`}
        reflection={`url(#${reflection})`}
        horizon={`url(#${atmosphere})`}
      />
      {INFRA_LAB.layers.map(({ k, v }, index) => {
        const { Icon, ...placement } = cabinets[k];

        return (
          <ServiceCabinet
            key={k}
            {...placement}
            layer={k}
            label={t(`${String(index + 1).padStart(2, "0")} / ${t(k)} — ${t(v)}`)}
            selected={selectedLayer === k}
            showSelectionDetail={showSelectionDetail}
            onSelect={onSelect}
          >
            <Icon />
          </ServiceCabinet>
        );
      })}
      <PlaneConnections />
    </svg>
  );
}
