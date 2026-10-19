import type { ReactNode } from "react";
import "./snabbprov-mural.css";

/** Decorative, dashboard-relative composition; never participates in section sizing. */

const red = "text-primary";
const pen = {
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none",
};
const redPen = { ...pen, stroke: "var(--primary)" };

/* ---------- primitives ---------- */

function Mono({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`font-mono text-[10px] leading-[1.5]  ${className}`}>{children}</div>;
}

function Key({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`font-display text-[14px] font-medium leading-tight tracking-tight  ${className}`}
    >
      {children}
    </div>
  );
}

function Tiny({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`font-mono text-[9px] leading-none opacity-60 ${className}`}>{children}</span>
  );
}

function DownArrow({ h = 14, className = "" }: { h?: number; className?: string }) {
  return (
    <svg
      width="12"
      height={h}
      viewBox={`0 0 12 ${h}`}
      className={`my-0.5 block opacity-60 ${className}`}
      aria-hidden="true"
    >
      <path {...pen} d={`M6 1 C 5 ${h / 3}, 7 ${(2 * h) / 3}, 6 ${h - 2}`} />
      <path {...pen} d={`M3 ${h - 5} L6 ${h - 1} L9 ${h - 5}`} />
    </svg>
  );
}

function SideArrow({ className = "", w = 20 }: { className?: string; w?: number }) {
  return (
    <svg
      width={w}
      height="8"
      viewBox={`0 0 ${w} 8`}
      className={`inline-block shrink-0 opacity-60 ${className}`}
      aria-hidden="true"
    >
      <path {...pen} d={`M1 4.4 C ${w / 3} 3.4, ${(2 * w) / 3} 5, ${w - 2} 4`} />
      <path {...pen} d={`M${w - 5} 1.2 L${w - 1.5} 4 L${w - 5} 6.8`} />
    </svg>
  );
}

function RoughBox({
  children,
  className = "",
  hot = false,
}: {
  children: ReactNode;
  className?: string;
  hot?: boolean;
}) {
  return (
    <div className={`relative inline-block px-2 py-1 ${className}`}>
      <svg
        viewBox="0 0 100 40"
        preserveAspectRatio="none"
        className={`absolute inset-0 h-full w-full ${hot ? "text-primary opacity-90" : "opacity-70"}`}
        aria-hidden="true"
      >
        <path
          d="M2 4 C 30 2.5, 70 3.5, 97 2 L98.5 36 C 70 38, 35 37, 3 38.5 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
        />
      </svg>
      <span className="relative">{children}</span>
    </div>
  );
}

function Ellipse({ children }: { children: ReactNode }) {
  return (
    <div className="relative inline-block px-3.5 py-1.5">
      <svg
        viewBox="0 0 100 40"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-70"
        aria-hidden="true"
      >
        <path
          d="M50 3 C 84 1, 99 13, 97 22 C 95 32, 76 39, 48 37 C 17 39, 2 29, 3 20 C 2 9, 23 2, 55 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="relative">{children}</span>
    </div>
  );
}

function Underline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 8"
      preserveAspectRatio="none"
      className={`block h-1.5 w-full ${className}`}
      aria-hidden="true"
    >
      <path
        d="M2 5 C 25 2, 55 7, 98 3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ---------- sketches ---------- */

/** Curved return arrow from the 429 note back up toward the provider request. */
function RetryLoop() {
  return (
    <svg
      width="34"
      height="54"
      viewBox="0 0 34 54"
      className="absolute -right-1 top-[-38px] opacity-70"
      aria-hidden="true"
    >
      <path {...redPen} d="M4 50 C 20 51, 32 35, 28 20 C 25 10, 20 5, 11 3" />
      <path {...redPen} d="M16 1 L10 3.2 L14.5 8" />
    </svg>
  );
}

function RedisStack() {
  return (
    <svg width="30" height="27" viewBox="0 0 34 30" aria-hidden="true">
      <path {...redPen} d="M3 8 L17 2.5 L31 8.2 L17 13.6 Z" />
      <path {...redPen} d="M3 14.5 L17 20 L31 14.3" />
      <path {...redPen} d="M3.2 21 L17 26.6 L30.8 20.8" />
      <path {...redPen} d="M3 8 V21 M31 8.2 V20.8" opacity=".55" />
      <path {...redPen} strokeWidth=".8" d="M12 7.5 L17 5.5 22 7.5 17 9.5 Z M14 11 L17 12" />
    </svg>
  );
}

function Cylinder() {
  return (
    <svg width="30" height="34" viewBox="0 0 30 34" className="opacity-75" aria-hidden="true">
      <path {...pen} d="M3 6.5 C 3 2.6, 27 2.2, 27 6.4 C 27 10, 3.4 10.6, 3 6.5 Z" />
      <path {...pen} d="M3 6.5 L3.3 27 C 3.6 31.4, 26.6 31.2, 26.8 26.8 L27 6.4" />
      <path
        {...pen}
        d="M3.2 16.6 C 5 20.4, 25 20.2, 26.9 16.4 M3.2 22 C6 25.5 24 25.4 26.8 21.9"
        opacity=".6"
      />
      <path d="M21 24 L24 23.4" stroke="var(--primary)" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function Phone() {
  return (
    <svg width="32" height="49" viewBox="0 0 30 46" className="opacity-80" aria-hidden="true">
      <path
        {...pen}
        d="M5 2.5 C 11 1.8, 19 2.2, 25 2.6 C 27 2.8, 27.6 4, 27.5 6 L27.2 40 C 27.1 42.4, 26 43.4, 24 43.3 L6 43.6 C 3.8 43.6, 2.6 42.6, 2.7 40.2 L2.9 5.6 C 3 3.6, 3.6 2.6, 5 2.5 Z"
      />
      <path {...pen} strokeWidth=".8" d="M12 5 H18 M12 40 H18" />
      <path {...pen} d="M8 11 H13 V16 H8 Z M17 11 H22 V16 H17 Z M8 20 H13 V25 H8 Z" />
      <path
        d="M17 20 H19 M21 22 V25 M17 24 H19"
        stroke="var(--primary)"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        {...pen}
        d="M10 32 C 12 29.5, 18 29.5, 20 32 M12 34.5 C 13.5 33, 16.5 33, 18 34.5"
        opacity=".6"
      />
    </svg>
  );
}

function Envelope() {
  return (
    <svg width="26" height="19" viewBox="0 0 30 22" className="opacity-75" aria-hidden="true">
      <path {...pen} d="M2.5 3 C 10 2.4, 20 2.6, 27.6 3.1 L27.3 19.4 L2.8 19.6 Z" />
      <path {...pen} d="M2.8 3.4 L15 12.2 L27.4 3.4" />
      <path d="M21 16 L25 16" stroke="var(--primary)" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function IsoCube() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 22 22"
      className={`${red} opacity-75`}
      aria-hidden="true"
    >
      <path
        {...pen}
        d="M11 1.3 L20.2 6.1 L19.9 16.2 L11 21 L2.2 15.8 L2 6.2 Z M2 6.2 L11 11.2 L20.2 6.1 M11 11.2 L11 21"
      />
    </svg>
  );
}

/** Sparse construction marks replace the location sketch. */
function TopConstruction() {
  return (
    <svg width="190" height="32" viewBox="0 0 190 32" aria-hidden="true">
      <g {...pen} strokeWidth=".9" opacity=".22">
        <path d="M10 16 H110 M22 12 V20 M38 13 V19 M54 12 V20 M70 13 V19 M86 12 V20 M102 13 V19" />
        <path d="M137 3 V29 M150 3 V25 M163 3 V29 M132 8 H174 M132 20 H168" />
      </g>
      <path
        {...redPen}
        strokeWidth=".8"
        opacity=".5"
        d="M7 10 V22 M1 16 H13 M116 12 L121 8 M118 8 H121 V11"
      />
    </svg>
  );
}

function StoryConnectors({ side }: { side: "left" | "right" }) {
  return (
    <svg
      className={`sp-story sp-story-${side}`}
      viewBox="0 0 160 776"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {side === "left" ? (
        <>
          <path
            {...pen}
            opacity=".4"
            d="M155 25 C130 32 132 94 115 133 M111 127 L115 134 122 130"
          />
          <path {...redPen} opacity=".5" d="M86 258 Q68 264 71 284 M66 278 L71 285 76 278" />
          <path {...pen} opacity=".4" strokeDasharray="2 4" d="M64 475 Q38 494 54 527" />
          <path {...pen} opacity=".4" d="M48 522 L54 528 57 520" />
        </>
      ) : (
        <>
          <path {...pen} opacity=".4" d="M47 205 Q33 213 51 232 M44 228 L52 233 53 225" />
          <path {...pen} opacity=".32" strokeDasharray="2 4" d="M57 424 Q88 442 72 465" />
          <path {...redPen} opacity=".5" d="M33 592 Q30 602 54 610 M46 610 L55 611 52 603" />
        </>
      )}
    </svg>
  );
}

/** Schematic polling / change-detection signal. No values, no axes â€” not real data. */
function MicroGraph() {
  return (
    <svg width="190" height="62" viewBox="0 0 190 62" className="opacity-55" aria-hidden="true">
      <path
        {...pen}
        strokeWidth="1.4"
        opacity=".6"
        d="M4 44 C 18 42, 26 46, 40 40 S 62 36, 78 41 S 104 46, 120 38 S 150 34, 186 39"
      />
      <path
        {...redPen}
        strokeWidth="1.6"
        d="M4 50 L40 49 L58 50 L72 22 L86 47 L118 46 L132 14 L146 45 L186 44"
      />
      {[
        [72, 22],
        [132, 14],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="2.4" fill="var(--primary)" />
      ))}
      {[
        [40, 40],
        [120, 38],
      ].map(([x, y]) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r="2"
          fill="none"
          stroke="currentColor"
          strokeWidth=".9"
          opacity=".6"
        />
      ))}
    </svg>
  );
}

function Marks() {
  return (
    <svg className="sp-mural-marks" viewBox="0 0 160 60" aria-hidden="true">
      <g {...pen} opacity=".18" strokeWidth=".6">
        <path d="M4 8 H46 M4 19 H35 M4 30 H46 M12 2 V37 M25 2 V30 M38 2 V37 M116 37 H150 M124 30 V50 M140 34 V46" />
        <path d="M72 4 V16 M66 10 H78 M48 48 H78 M50 45 V51 M59 47 V51 M68 45 V51 M77 47 V51" />
      </g>
      <path {...redPen} opacity=".45" d="M95 30 h7 m-3 -3 v6 M146 7 l5 -2" />
    </svg>
  );
}

export function SnabbprovTechnicalMural() {
  return (
    <div
      aria-hidden="true"
      className="sp-mural pointer-events-none absolute inset-0 z-0 select-none overflow-hidden text-foreground"
    >
      <div className="sp-cluster sp-provider">
        <div className="-rotate-2">
          <Ellipse>
            <Key>Trafikverket</Key>
          </Ellipse>
        </div>
        <svg width="38" height="20" viewBox="0 0 38 20" className="ml-10 opacity-60">
          <path {...pen} d="M2 17 C12 19 25 12 34 3 M28 4 L35 2 33 9" />
        </svg>
        <div className="ml-7">
          <Mono>
            Provider API → <span className={red}>GET</span>
            <br />
            /availability
          </Mono>
          <Mono className="sp-micro opacity-50">
            ?locationId=…
            <br />
            &amp;cityId=…
            <br />
            &amp;start=…
          </Mono>
        </div>
        <Marks />
      </div>
      <div className="sp-cluster sp-retry">
        <RetryLoop />
        <span
          className={`block -rotate-6 font-display text-[23px] font-bold italic leading-none ${red}`}
        >
          429
        </span>
        <Mono className="ml-3 mt-1 opacity-65">
          ↳ backoff
          <br />↳ retry
          <br />↳ jitter
        </Mono>
      </div>
      <div className="sp-cluster sp-redis">
        <div className="flex items-center gap-2">
          <RedisStack />
          <Key>Redis</Key>
        </div>
        <Mono className="mt-1 opacity-70">
          lock · TTL 120s
          <br />
          single-flight · cache
        </Mono>
        <svg width="90" height="23" viewBox="0 0 90 23" className="ml-5 opacity-75">
          <path {...pen} strokeDasharray="2 3" strokeWidth="1.3" d="M2 2 Q6 19 83 17" />
          <path {...pen} d="M78 13 L84 17 78 21" />
        </svg>
        <div className="flex items-center gap-1 -rotate-2">
          <RoughBox>
            <Mono>snapshot</Mono>
          </RoughBox>
          <SideArrow w={12} />
          <RoughBox>
            <Mono>diff Δ</Mono>
          </RoughBox>
        </div>
        <div className="ml-16 mt-1 flex items-center gap-1">
          <SideArrow w={15} />
          <RoughBox hot>
            <Mono className={red}>notify</Mono>
          </RoughBox>
        </div>
      </div>
      <div className="sp-cluster sp-postgres">
        <div className="flex items-center gap-2">
          <Cylinder />
          <Key>PostgreSQL</Key>
        </div>
        <Mono className="mt-1 opacity-70">
          watchers · snapshots
          <br />
          notifications · users
        </Mono>
        <Mono className="sp-micro mt-2 opacity-45">
          SELECT *<br />
          FROM snapshots
          <br />
          WHERE user_id = $1
        </Mono>
        <Marks />
      </div>
      <div className="sp-top-construction">
        <TopConstruction />
      </div>
      <StoryConnectors side="left" />
      <StoryConnectors side="right" />
      <div className="sp-cluster sp-auth">
        <Key>BankID</Key>
        <div className={`w-12 ${red}`}>
          <Underline />
        </div>
        <div className="mt-2 flex items-start gap-2">
          <Phone />
          <div>
            <Mono>begin-authentication</Mono>
            <DownArrow h={9} />
            <Mono>rotating QR</Mono>
            <DownArrow h={9} />
            <Mono>session cookies</Mono>
          </div>
        </div>
        <div className="sp-micro sp-cookie-pill mt-2">
          <Tiny>HttpOnly · Secure · SameSite</Tiny>
        </div>
        <Marks />
      </div>
      <div className="sp-cluster sp-http">
        <svg className="sp-http-detail" width="40" height="42" viewBox="0 0 40 42">
          <path {...redPen} strokeWidth=".7" opacity=".35" d="M15 4 V24 M5 14 H25 M28 31 l7 -3" />
          <path {...pen} strokeWidth=".6" opacity=".18" d="M2 33 H24 M7 28 V40 M18 28 V40" />
        </svg>
        <RoughBox>
          <Key>HTTP</Key>
          <Mono className="opacity-65">
            GET POST
            <br />
            PUT DELETE
          </Mono>
        </RoughBox>
        <div className="ml-6">
          <DownArrow h={9} />
          <RoughBox>
            <Mono>CORS</Mono>
          </RoughBox>
          <DownArrow h={9} />
          <RoughBox>
            <Mono>Zod</Mono>
          </RoughBox>
          <Mono className="mt-1 opacity-55">↓ validation</Mono>
        </div>
        <span
          className={`absolute left-[89px] top-12 -rotate-6 font-display text-[15px] italic ${red}`}
        >
          /api/*
        </span>
      </div>
      <div className="sp-cluster sp-docker">
        <svg className="sp-docker-outline" viewBox="0 0 160 80" preserveAspectRatio="none">
          <path
            {...pen}
            strokeWidth=".8"
            opacity=".45"
            d="M9 3 Q3 2 3 10 L4 68 Q3 77 12 76 L149 77 Q158 77 156 67 L157 12 Q157 3 148 4 L10 3"
          />
        </svg>
        <div className="flex items-center gap-2">
          <IsoCube />
          <Key>Docker Compose</Key>
        </div>
        <Mono className="ml-6 mt-2 border-l border-foreground/25 pl-2 opacity-70">
          app · worker
          <br />
          db · redis
        </Mono>
        <Marks />
      </div>
      <div className="sp-cluster sp-resend">
        <div className="flex items-center gap-2">
          <Envelope />
          <Key>Resend</Key>
        </div>
        <Mono className="ml-4 mt-1 opacity-65">
          transactional email
          <br />
          notifications
        </Mono>
      </div>
      <div className="sp-signal">
        <MicroGraph />
      </div>
      <ol className="sp-flow">
        {[
          "user",
          "create watcher",
          "background worker",
          "Trafikverket",
          "snapshot",
          "diff",
          "notification",
        ].map((label, i) => (
          <li
            key={label}
            className={i === 0 || i === 3 || i === 6 ? "text-primary" : "text-muted-foreground"}
          >
            <span className="sp-flow-node" />
            <span>{label}</span>
            {i === 5 && <small>new slot</small>}
            {i === 6 && <small>notify user</small>}
          </li>
        ))}
      </ol>
    </div>
  );
}
