import { useRef, type CSSProperties } from "react";
import { useAiLabLandscapeMotion } from "./useAiLabLandscapeMotion";

const bark = "#34303a";
const barkShade = "#24232b";
const barkFacet = "#504552";
const rim = "#ff3644";
const ground = "#40323d";

type LeafSpec = readonly [x: number, y: number, angle: number, size: number, shaded?: boolean];

function Leaf({
  spec: [x, y, angle, size, shaded = false],
  reactive = false,
}: {
  spec: LeafSpec;
  reactive?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-leaf-anchor={reactive ? `${x} ${y}` : undefined}>
        <g transform={`rotate(${angle}) scale(${size})`}>
          <path
            d="M2 0C7-5 10-13 21-13C27-13 32-10 37-11C34-8 32-3 29 1C23 10 12 8 2 0Z"
            fill={shaded ? "#bd2535" : "#f93340"}
          />
          <path
            d="M2 0C12 5 22 1 32-7C29 2 23 8 17 8C10 8 6 5 2 0Z"
            fill={shaded ? "#8f2737" : "#d52436"}
          />
          <path
            d="M-3 1C7 0 16-1 30-8"
            fill="none"
            stroke={shaded ? "#a93040" : "#b92331"}
            strokeWidth=".85"
            strokeLinecap="round"
          />
        </g>
      </g>
    </g>
  );
}

function Foliage({ leaves }: { leaves: readonly LeafSpec[] }) {
  return leaves.map((spec) => (
    <Leaf key={`${spec[0]}:${spec[1]}:${spec[2]}`} spec={spec} reactive />
  ));
}

const leftCanopy = [
  [12, 28, -64, 0.59],
  [26, 30, 12, 0.65, true],
  [35, 21, -54, 0.64],
  [45, 19, -88, 0.7],
  [62, 11, -20, 0.55, true],
  [77, 3, -28, 0.72],
  [60, 44, -35, 0.68],
  [76, 36, -82, 0.63],
  [82, 33, -33, 0.8],
  [87, 33, 23, 0.74],
  [109, 29, -10, 0.58],
  [116, 32, 50, 0.74, true],
  [20, 92, 162, 0.66],
  [33, 91, 125, 0.77],
  [36, 90, -71, 0.69],
  [38, 94, 161, 0.72],
  [38, 94, 18, 0.67],
  [45, 98, -34, 0.73],
  [47, 100, 60, 0.55, true],
  [141, 126, -25, 0.63],
  [142, 128, 45, 0.53, true],
  [153, 130, 12, 0.77],
  [146, 65, -153, 0.61],
  [151, 66, 165, 0.66, true],
  [156, 63, -83, 0.78],
  [163, 65, 38, 0.56],
  [168, 68, 77, 0.61, true],
  [173, 61, -67, 0.71],
  [176, 56, -134, 0.56, true],
  [178, 58, -4, 0.63],
  [192, 51, -21, 0.71],
  [196, 48, -93, 0.62],
  [207, 45, -56, 0.81],
  [225, 37, -14, 0.76],
  [232, 34, -72, 0.69],
  [237, 40, 34, 0.73],
  [249, 28, -32, 0.7, true],
  [254, 27, -83, 0.72],
  [268, 24, -100, 0.84],
  [272, 28, -45, 0.66],
  [293, 29, -41, 0.78],
  [293, 35, 21, 0.68, true],
  [308, 42, -21, 0.6],
  [231, 80, -8, 0.72, true],
  [242, 82, 34, 0.63],
  [252, 84, 63, 0.65, true],
  [262, 86, -27, 0.78],
  [273, 89, 33, 0.98],
  [332, 56, -16, 0.69],
  [343, 58, 55, 0.63, true],
  [351, 62, 28, 0.9],
] as const satisfies readonly LeafSpec[];

function LeftTree() {
  return (
    <svg
      className="ai-lab-landscape__left"
      viewBox="0 0 390 752"
      preserveAspectRatio="none"
      focusable="false"
    >
      <path
        fill={barkShade}
        d="M105 751C70 732 54 695 42 657L18 589C13 565 12 536 7 516L4 459L-8 422L4 369L-8 344L-2 291L-6 264L5 229L11 215L-3 202L-12 174L-6 159L-14 122L-5 145L7 165L12 191L22 197L35 176L45 154L47 139L38 115L35 95L23 72L4 61L-9 49L2 47L16 57L27 65L19 43L15 26L3 10L16 18L26 38L35 57L39 82L48 101L51 122L59 132L83 112L106 104L126 84L140 60L162 51L182 38L170 54L149 66L139 90L118 117L96 133L76 163L65 191L47 223L36 247L29 278L36 311L37 337L29 378L33 416L26 454L25 490L32 518L30 556L44 603L56 641L72 686L91 721L124 745Z"
      />
      <path
        fill={bark}
        d="M107 749L84 729L66 706L48 671L33 634L26 591L16 563L11 514L12 477L7 446L12 412L11 367L6 339L12 309L10 281L19 250L34 223L43 193L65 155L89 134L105 107L131 89L143 69L166 54L183 41L166 63L150 75L140 96L115 123L91 141L70 174L59 207L42 239L26 275L25 297L29 329L22 372L25 415L20 448L21 489L29 528L26 550L35 585L43 605L50 642L63 671L76 704L94 729L117 742Z"
      />
      <path
        fill={barkFacet}
        d="M110 747L91 735L73 708L59 681L50 657L41 622L38 594L23 553L20 526L22 510L28 543L38 564L53 610L61 645L76 678L87 713L102 733L117 743ZM15 493L12 443L16 406L15 370L10 346L16 330L21 347L18 391L21 419L17 449ZM14 280L20 253L34 231L45 196L64 163L91 141L82 158L59 189L54 211L36 243L26 272L22 308L20 292ZM47 149L50 131L44 113L38 103L37 84L41 99L52 116L55 139ZM95 123L108 111L130 87L142 70L154 62L147 76L135 97L121 107Z"
      />
      <path
        fill={rim}
        d="M121 746L100 733L86 711L74 685L63 662L58 643L48 615L41 596L32 565L27 547L24 521L28 489L25 455L32 420L28 384L36 343L34 318L28 282L35 253L48 226L58 203L70 175L83 151L101 135L125 118L145 94L154 75L167 65L182 51L161 73L148 98L129 124L107 139L91 155L77 176L65 207L53 239L44 258L31 288L37 316L40 342L32 384L36 399L40 420L30 458L32 493L28 521L33 549L46 590L55 610L66 639L77 664L92 704L107 728L129 741Z"
      />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M8 372Q-1 396 1 441M17 572L19 604L31 643M26 621L33 655L52 699M56 702L62 728L83 747M36 267L46 247M73 168L87 148"
          stroke="#191820"
          strokeWidth="3"
        />
        <path
          d="M6 67Q29 35 52 30L85 28Q105 27 119 17M-7 23Q11 9 28 10L57 5M46 127L43 100L32 83L21 75M42 102Q48 93 61 89M100 136Q129 123 146 129L166 130M112 116Q126 104 142 102"
          stroke="#742b39"
          strokeWidth="2.2"
        />
        <path
          d="M91 139Q118 122 143 93L162 68L198 52L230 35L266 25L287 26M148 75Q170 63 195 70L232 79L266 84L296 95M207 47L233 50L261 41L287 39L311 42L336 55L371 63M267 25L275 12L295 4M157 66L151 55L150 43M178 64L190 54L208 51"
          stroke="#a03440"
          strokeWidth="2.3"
        />
        <path
          d="M1 73Q21 40 43 34M43 86L48 104M92 136L115 117L141 91M166 68L191 56M236 36L260 29"
          stroke="#e63a47"
          strokeWidth="1.15"
        />
      </g>
      <Foliage leaves={leftCanopy} />
    </svg>
  );
}

const rightCanopy = [
  [34, 48, -171, 0.85],
  [41, 47, -126, 0.56, true],
  [47, 50, 50, 0.55],
  [62, 58, 181, 0.65],
  [71, 61, -107, 0.47],
  [78, 62, 20, 0.6],
  [88, 68, -78, 0.49],
  [92, 72, 121, 0.72, true],
  [107, 77, -101, 0.51],
  [110, 80, 168, 0.67],
  [127, 90, -91, 0.67],
  [130, 91, -21, 0.74],
  [133, 96, 65, 0.56],
  [122, 94, 141, 0.59, true],
  [91, 113, -160, 0.77],
  [92, 114, 143, 0.74],
  [100, 116, -97, 0.56],
  [98, 116, -39, 0.51],
  [106, 120, 58, 0.45, true],
  [140, 32, -158, 0.72],
  [141, 34, 174, 0.59, true],
  [147, 38, -101, 0.62],
  [168, 48, 183, 0.44],
  [174, 49, -129, 0.53],
  [179, 52, -83, 0.6],
  [184, 58, -29, 0.59],
  [183, 56, 148, 0.6, true],
  [199, 71, -57, 0.72],
  [205, 75, 7, 0.69],
  [197, 75, 151, 0.62],
  [208, 76, 64, 0.56, true],
  [181, 118, -145, 0.59],
  [186, 118, -77, 0.62],
  [190, 121, -14, 0.58],
  [185, 122, 92, 0.65, true],
  [170, 152, -168, 0.56],
  [175, 153, 158, 0.47, true],
  [220, 201, 151, 0.93],
  [221, 204, 117, 0.69, true],
  [251, 130, -111, 0.52, true],
] as const satisfies readonly LeafSpec[];

function RightTree() {
  return (
    <svg
      className="ai-lab-landscape__right"
      viewBox="0 0 273 256"
      preserveAspectRatio="xMaxYMin meet"
      focusable="false"
    >
      <path
        fill={bark}
        d="M274 210L260 184L247 167L241 153L233 139L220 128L197 119L179 113L168 111L157 102L150 95L135 88L150 91L172 107L196 114L220 123L234 133L244 150L254 165L267 174L276 187ZM261 169L256 144L247 119L242 104L231 89L219 78L211 76L219 75L233 85L245 104L252 124L264 146L272 168Z"
      />
      <path
        d="M273 209Q259 182 249 174L231 164L210 150L189 148L174 152M249 173L233 144Q215 119 185 118L164 114L143 116L122 113L105 115L84 114M187 118L169 108L147 91L122 86L101 76L73 63L54 51L30 46M258 146Q246 134 243 117L234 98L219 81L202 74L185 53L159 43L140 32M256 182L240 191L217 204L203 208M144 92L134 79L127 71M172 146L160 137L156 124M219 81L213 62L202 53"
        fill="none"
        stroke="#ac3442"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M272 205L258 183L244 174L220 160M244 158L233 136L211 124M255 154L245 129L243 114"
        fill="none"
        stroke="#de3747"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <Foliage leaves={rightCanopy} />
    </svg>
  );
}

function Reeds({
  x,
  y,
  size = 1,
  flip = false,
}: {
  x: number;
  y: number;
  size?: number;
  flip?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -size : size} ${size})`}>
      <path
        d="M-3 0Q-3-35-29-53Q-10-44 1-14Q-1-51 13-77Q6-58 6-16Q16-44 32-56Q16-36 11-10Q21-26 46-35Q24-17 17 0Z"
        fill="#d72a3d"
      />
      <path
        d="M-2 0Q-14-23-39-29Q-17-17-8 0ZM9 0Q-2-33 1-55Q5-29 15 0ZM19 0Q31-15 51-17Q34-11 29 0Z"
        fill="#72303e"
      />
      <path d="M10 0Q16-32 32-56Q14-39 8-12ZM-3 0Q-5-27-21-43Q-9-24 0 0Z" fill={rim} />
    </g>
  );
}

function LeftStones() {
  return (
    <svg
      className="ai-lab-landscape__rocks-left"
      viewBox="0 0 450 128"
      preserveAspectRatio="xMinYMax meet"
      focusable="false"
    >
      <path
        d="M7 111L54 103L122 106L194 108L236 105L300 107L426 113L378 117L253 115L167 123L104 119L24 118Z"
        fill={ground}
        opacity=".75"
      />
      <Reeds x={104} y={72} size={1.03} />
      <Reeds x={324} y={110} size={0.88} />
      <Reeds x={33} y={113} size={0.37} flip />
      <path
        d="M36 110L60 73L106 51L156 20L247 45L306 100L319 110L273 117L174 114L122 121L54 117Z"
        fill="#25252e"
      />
      <path d="M60 73L156 20L226 52L181 57L123 51L86 70L36 110Z" fill="#39313b" />
      <path d="M156 20L247 45L306 100L263 84L227 57L205 58L182 44Z" fill="#69505c" />
      <path d="M156 20L247 45L273 70L237 58L215 50L192 50Z" fill="#e54353" />
      <path d="M156 20L247 45L257 55L227 51L202 48L175 34Z" fill="#fa5863" />
      <path d="M128 40L156 20L172 35L205 50L226 52L183 57L157 52L141 51Z" fill="#584551" />
      <path
        d="M86 70L124 51L139 70L197 88L218 109L170 114L130 105L109 85L80 83L36 110Z"
        fill="#302d35"
      />
      <path d="M226 52L263 84L306 100L289 113L262 111L248 92L238 71Z" fill="#423743" />
      <path
        d="M37 109L60 73L106 51L156 20L247 45L306 100"
        fill="none"
        stroke={rim}
        strokeWidth="1.65"
      />
      <path d="M90 102L119 90L151 105L157 116L90 118L68 113Z" fill="#17171f" />
      <path d="M68 113L90 102L119 90L126 103L151 105L127 116Z" fill="#4a3a45" />
      <path d="M270 112L299 102L326 106L347 114L333 119L278 120Z" fill="#25232b" />
      <path d="M271 112L299 102L325 106L336 112L307 109L290 117Z" fill="#513845" />
      <path
        d="M12 116L59 115M152 120L225 118M333 115L437 114"
        fill="none"
        stroke="#74313f"
        strokeWidth="1.25"
        opacity=".65"
      />
      <Foliage
        leaves={[
          [104, 119, -8, 1.42],
          [393, 115, 6, 1.08],
        ]}
      />
    </svg>
  );
}

const lowerBranchLeaves = [
  [500, 60, -52, 1.55],
  [501, 75, -96, 0.74, true],
  [512, 84, -32, 1.03],
  [511, 93, -47, 0.63, true],
  [479, 106, -120, 1.08],
  [470, 118, -150, 0.76, true],
  [466, 121, -158, 1.45],
  [472, 121, 159, 0.78],
  [478, 121, -69, 0.72, true],
  [526, 134, -26, 1.17],
  [525, 141, -65, 0.54, true],
  [534, 136, 13, 0.53, true],
  [451, 153, 170, 0.79],
  [461, 152, 140, 0.54, true],
] as const satisfies readonly LeafSpec[];

function RightStones() {
  return (
    <svg
      className="ai-lab-landscape__rocks-right"
      viewBox="0 0 585 330"
      preserveAspectRatio="xMaxYMax meet"
      focusable="false"
    >
      <path
        d="M3 314L105 310L163 304L219 311L318 297L445 297L528 285L585 301V309L463 314L368 317L313 325L219 324L113 319L46 319Z"
        fill={ground}
        opacity=".75"
      />
      <Reeds x={106} y={313} size={0.75} flip />
      <Reeds x={217} y={285} size={1.07} />
      <Reeds x={485} y={253} size={0.65} flip />
      <Reeds x={519} y={246} size={0.82} />
      <g fill="none" strokeLinecap="round">
        <path
          d="M507 231Q492 192 492 158L487 131Q486 106 500 61M497 186L509 153L530 136M491 156L480 137L467 121M488 138L482 110M489 167L471 155L452 153M490 124Q500 104 519 88"
          stroke="#a1404e"
          strokeWidth="2.25"
        />
        <path
          d="M508 233Q496 191 496 174L492 151L490 137M494 112L502 78"
          stroke="#e03647"
          strokeWidth="1.15"
        />
      </g>
      <Foliage leaves={lowerBranchLeaves} />
      <path
        d="M208 303L229 264L262 244L295 207L385 173L431 187L467 232L452 278L392 304L314 315L232 315Z"
        fill="#282631"
      />
      <path
        d="M229 264L262 244L295 207L385 173L399 188L342 211L312 221L275 260L255 273L208 303Z"
        fill="#6c5160"
      />
      <path d="M262 244L295 207L385 173L359 196L334 202L310 217L291 236Z" fill="#df4356" />
      <path d="M295 207L385 173L363 191L323 199L302 215L290 224Z" fill="#f25364" />
      <path d="M385 173L431 187L467 232L448 250L424 238L413 220L399 189Z" fill="#36303b" />
      <path d="M228 299L275 260L312 221L343 213L327 236L308 256L298 278L261 302Z" fill="#483d49" />
      <path
        d="M261 302L299 279L312 257L329 241L354 235L380 217L410 204L418 228L446 254L420 283L385 302L317 314Z"
        fill="#24232c"
      />
      <path
        d="M217 292L260 244L296 207L385 173L431 187"
        fill="none"
        stroke={rim}
        strokeWidth="1.7"
      />
      <path
        d="M263 247L303 231L319 218L347 222M347 284L377 272L398 260"
        fill="none"
        stroke="#815260"
        strokeWidth="1.15"
      />
      <path
        d="M361 311L403 277L459 250L529 225L565 222L585 233L555 248L530 258L492 292L451 307L388 314Z"
        fill="#282732"
      />
      <path
        d="M361 311L403 277L459 250L529 225L565 222L552 233L511 247L471 253L432 276L416 289L387 303Z"
        fill="#604451"
      />
      <path
        d="M403 277L459 250L529 225L565 222L552 232L527 234L492 242L472 251L447 258Z"
        fill="#d83e4f"
      />
      <path
        d="M403 277L459 250L529 225L565 222L585 233"
        fill="none"
        stroke={rim}
        strokeWidth="1.55"
      />
      <path d="M403 307L423 286L451 278L469 268L510 268L526 258L493 289L458 306Z" fill="#24232a" />
      <path
        d="M121 313L159 284L188 274L259 274L310 292L337 313L309 321L223 322L188 318Z"
        fill="#26242d"
      />
      <path d="M121 313L159 284L188 274L246 274L218 288L178 297L156 302Z" fill="#624553" />
      <path d="M159 284L188 274L246 274L221 280L182 291L154 297L121 313Z" fill="#e34053" />
      <path
        d="M121 313L159 284L188 274L252 273L309 292"
        fill="none"
        stroke={rim}
        strokeWidth="1.3"
      />
      <path
        d="M186 308L225 298L268 298L294 309L271 315L220 317ZM290 313L310 307L327 306L355 313L337 319Z"
        fill="#1c1b24"
      />
      <path d="M191 307L223 301L252 300L239 307L209 312Z" fill="#554450" />
      <Reeds x={347} y={307} size={0.33} />
      <path
        d="M9 313L116 312M137 319L194 319M304 317L365 315"
        fill="none"
        stroke="#7e3847"
        strokeWidth="1.2"
        opacity=".8"
      />
      <Foliage
        leaves={[
          [31, 310, 13, 0.81],
          [234, 325, 3, 1.16],
        ]}
      />
    </svg>
  );
}

const looseLeaves = [
  [409, 43, -16, 0.78],
  [480, 122, -20, 1.03],
  [109, 247, -138, 0.86],
  [103, 396, -141, 0.75],
  [1374, 180, -34, 0.89],
  [740, 604, -25, 1.07],
  [511, 733, 7, 0.98],
  [573, 741, 8, 0.72],
  [982, 740, -9, 0.95],
] as const satisfies readonly LeafSpec[];

const fallingLeaves = [
  { left: "12%", drift: "3.8rem", turn: "30deg", delay: "-2s", duration: "16s", width: "1.3rem" },
  { left: "20%", drift: "-2.8rem", turn: "-35deg", delay: "-7s", duration: "21s", width: ".9rem" },
  { left: "33%", drift: "2.5rem", turn: "25deg", delay: "-11s", duration: "18s", width: "1.15rem" },
  {
    left: "67%",
    drift: "-3.2rem",
    turn: "-24deg",
    delay: "-16s",
    duration: "23s",
    width: "1.1rem",
  },
  { left: "81%", drift: "4rem", turn: "38deg", delay: "-5s", duration: "17s", width: "1.4rem" },
  { left: "91%", drift: "-3.5rem", turn: "-32deg", delay: "-13s", duration: "20s", width: "1rem" },
];

export function AiLabLandscape() {
  const landscape = useRef<HTMLDivElement>(null);
  const canvas = useAiLabLandscapeMotion(landscape);

  return (
    <div ref={landscape} className="ai-lab-landscape" aria-hidden="true">
      <LeftTree />
      <RightTree />
      <LeftStones />
      <RightStones />
      <svg
        ref={canvas}
        className="ai-lab-landscape__leaves"
        viewBox="0 0 1680 800"
        preserveAspectRatio="none"
        focusable="false"
      >
        <g className="ai-lab-landscape__loose-leaves">
          <Foliage leaves={looseLeaves} />
        </g>
      </svg>
      {fallingLeaves.map(({ left, drift, turn, delay, duration, width }, index) => (
        <div
          key={left}
          className="ai-lab-landscape__falling-leaf"
          style={
            {
              left,
              width,
              animationDelay: delay,
              animationDuration: duration,
              "--leaf-drift": drift,
              "--leaf-turn": turn,
            } as CSSProperties
          }
        >
          <svg viewBox="-7 -26 53 49" focusable="false">
            <Leaf spec={[0, 0, index % 2 ? 12 : -18, 1, index % 3 === 1]} />
          </svg>
        </div>
      ))}
    </div>
  );
}
