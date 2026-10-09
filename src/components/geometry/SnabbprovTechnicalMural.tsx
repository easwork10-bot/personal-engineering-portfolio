import type { ReactNode } from "react";

/**
 * Snabbprov technical mural — whiteboard-style annotations framing the
 * Work page preview. Decorative only: absolute, aria-hidden, no pointer events.
 * Side gutters appear from xl; extra detail and the bottom flow from 2xl.
 */

const ink = "text-foreground";
const red = "text-primary";

function Arrow({ h = 18, className = "" }: { h?: number; className?: string }) {
  return (
    <svg width="14" height={h} viewBox={`0 0 14 ${h}`} className={`my-1 block opacity-60 ${className}`} fill="none">
      <path d={`M7 1 C 6 ${h / 3}, 8 ${(2 * h) / 3}, 7 ${h - 2}`} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d={`M3.5 ${h - 6} L7 ${h - 1.5} L10.5 ${h - 6}`} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function Underline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 8" preserveAspectRatio="none" className={`block h-2 w-full ${className}`} fill="none">
      <path d="M2 5 C 25 2, 55 7, 98 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function RoughBox({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative inline-block px-2.5 py-1.5 ${className}`}>
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-60" fill="none">
        <path d="M2 3 L97 2 L98 37 L3 38 Z" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      </svg>
      <span className="relative">{children}</span>
    </div>
  );
}

function Ellipse({ children }: { children: ReactNode }) {
  return (
    <div className="relative inline-block px-4 py-2">
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-70" fill="none">
        <path d="M50 3 C 85 2, 98 12, 97 21 C 96 32, 75 38, 48 37 C 18 37, 3 30, 3 20 C 3 9, 22 3, 55 4" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="relative">{children}</span>
    </div>
  );
}

function Mono({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`font-mono text-[12px] leading-[1.55] 2xl:text-[13px] ${className}`}>{children}</div>;
}

function Key({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`font-display text-[18px] font-medium tracking-tight 2xl:text-[22px] ${className}`}>{children}</div>;
}

function Cross({ style }: { style: React.CSSProperties }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" className="absolute text-primary opacity-30" style={style} fill="none">
      <path d="M9 0 V18 M0 9 H18" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

export function SnabbprovTechnicalMural() {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-0 select-none overflow-hidden ${ink}`}>
      {/* faint construction grid */}
      <svg className="absolute inset-0 hidden h-full w-full opacity-[0.12] xl:block" aria-hidden="true">
        <defs>
          <pattern id="sp-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0 H0 V48" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="calc(50% - 540px)" height="100%" fill="url(#sp-grid)" />
      </svg>
      <Cross style={{ left: "6%", top: "46%" }} />
      <Cross style={{ right: "7%", top: "40%" }} />

      {/* LEFT gutter */}
      <div className="absolute left-0 top-0 hidden h-full flex-col justify-between py-8 pl-5 opacity-75 xl:flex" style={{ width: "calc(50% - 540px)" }}>
        <div>
          <div className="-rotate-2"><Ellipse><Key>Trafikverket</Key></Ellipse></div>
          <Arrow h={22} className="ml-8" />
          <Mono>Provider API</Mono>
          <Mono className={`${red} font-medium`}>GET /availability</Mono>
          <Mono className="hidden opacity-70 2xl:block">?locationId=…<br />&cityId=…<br />&start=…</Mono>
          <div className="mt-3 flex items-baseline gap-2">
            <span className={`font-display text-[22px] font-semibold ${red}`}>429</span>
            <Mono className="opacity-70">rate limit</Mono>
          </div>
          <Mono className="opacity-70">backoff · retry + jitter</Mono>
        </div>

        <div>
          <Key>Redis</Key>
          <div className={`w-14 ${red}`}><Underline /></div>
          <Mono className="mt-1 opacity-80">· lock<br />· TTL 120s<br />· single-flight<br />· cache</Mono>
          <div className="mt-3">
            <RoughBox><Mono>snapshot</Mono></RoughBox>
            <Arrow className="ml-4" />
            <RoughBox><Mono>diff</Mono></RoughBox>
            <Arrow className={`ml-4 ${red}`} />
            <RoughBox className={red}><Mono className="font-medium">notify</Mono></RoughBox>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2">
            <svg width="22" height="26" viewBox="0 0 22 26" fill="none" className="opacity-70">
              <ellipse cx="11" cy="5" rx="9" ry="3.5" stroke="currentColor" strokeWidth="1.2" />
              <path d="M2 5 V20 C2 22, 6 24, 11 24 C16 24, 20 22, 20 20 V5 M2 12.5 C2 14.5, 6 16, 11 16 C16 16, 20 14.5, 20 12.5" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <Key className="text-[16px] 2xl:text-[19px]">PostgreSQL</Key>
          </div>
          <Mono className="mt-1 opacity-75">· watchers<br />· snapshots<br />· notifications<br />· users</Mono>
          <Mono className="mt-2 hidden opacity-60 2xl:block">SELECT *<br />FROM snapshots<br />WHERE user_id = $1</Mono>
        </div>
      </div>

      {/* RIGHT gutter */}
      <div className="absolute right-0 top-0 hidden h-full flex-col justify-between py-8 pr-5 text-right opacity-75 xl:flex" style={{ width: "calc(50% - 540px)" }}>
        <div className="flex flex-col items-end">
          <Key>BankID</Key>
          <div className={`w-16 ${red}`}><Underline /></div>
          <Mono className="mt-1">begin-authentication</Mono>
          <Arrow />
          <Mono>rotating QR</Mono>
          <Arrow />
          <Mono>session cookies</Mono>
          <Mono className="opacity-65">HttpOnly · Secure<br />SameSite</Mono>
        </div>

        <div className="flex flex-col items-end">
          <RoughBox><Key className="text-[16px] 2xl:text-[19px]">HTTP</Key></RoughBox>
          <Mono className="mt-1 opacity-70">GET · POST<br />PUT · DELETE</Mono>
          <Arrow />
          <Mono>CORS → Zod</Mono>
          <Mono className="opacity-70">validation</Mono>
          <div className={`mt-1 -rotate-3 font-display text-[20px] font-semibold italic ${red}`}>/api/*</div>
        </div>

        <div className="flex flex-col items-end">
          <div className="flex items-center gap-2">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className={`${red} opacity-70`}>
              <path d="M11 1 L20 6 V16 L11 21 L2 16 V6 Z M2 6 L11 11 L20 6 M11 11 V21" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
            </svg>
            <Key className="text-[16px] 2xl:text-[19px]">Docker Compose</Key>
          </div>
          <Mono className="mt-1 opacity-75">app · worker<br />db · redis</Mono>
          <div className="mt-4">
            <Key className="text-[16px] 2xl:text-[19px]">Resend</Key>
            <Mono className="opacity-65">transactional email<br />notifications</Mono>
          </div>
        </div>
      </div>

      {/* BOTTOM system flow — wide screens only, sits in the section's bottom padding */}
      <div className="absolute inset-x-0 bottom-3 hidden justify-center opacity-75 2xl:flex">
        <ol className="relative flex items-start gap-10">
          <span className="absolute left-2 right-2 top-[5px] h-px bg-foreground/30" />
          {["user", "create watcher", "background worker", "Trafikverket", "snapshot", "diff", "notification"].map((s, i) => {
            const hot = i === 0 || i === 5 || i === 6;
            return (
              <li key={s} className="relative flex flex-col items-center gap-1.5">
                <span className={`block size-[11px] rounded-full border ${hot ? "border-primary bg-primary" : "border-foreground/50 bg-pale"}`} />
                <Mono className={`text-[11px] 2xl:text-[11px] ${hot ? red : "opacity-70"}`}>{s}</Mono>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
