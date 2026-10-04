import type { ReactNode } from "react";

/** Generic browser frame — a "website inside a website" shell. No iframes. */
export function BrowserFrame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-lg border bg-surface">
      <div className="flex items-center gap-3 border-b bg-background px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
        </div>
        <div className="label-mono flex-1 truncate rounded-xs bg-surface px-3 py-1 text-[10px] text-muted-foreground">
          {url}
        </div>
      </div>
      {children}
    </div>
  );
}

const BARS = [22, 30, 26, 38, 34, 46, 42, 55, 50, 62, 58, 70];

/** FlyttRadar dashboard concept. Illustrative values only. */
export function FlyttRadarPreview() {
  return (
    <BrowserFrame url="flyttradar.app / översikt">
      <div className="grid min-h-[340px] grid-cols-[96px_1fr] md:grid-cols-[160px_1fr]">
        <aside className="bg-graphite p-3 text-graphite-foreground md:p-4">
          <div className="font-display text-sm font-semibold">
            FR<span className="text-primary">/</span>
          </div>
          <ul className="mt-6 space-y-1">
            {["Översikt", "Områden", "Signaler", "Sparade"].map((x, i) => (
              <li
                key={x}
                className={`label-mono rounded-xs px-2 py-1.5 text-[9px] md:text-[10px] ${i === 0 ? "bg-primary text-primary-foreground" : "opacity-60"}`}
              >
                {x}
              </li>
            ))}
          </ul>
        </aside>
        <div className="p-4 md:p-6">
          <div className="label-mono text-[10px] text-muted-foreground">Dashboard</div>
          <div className="mt-1 font-display text-lg font-medium tracking-tight md:text-xl">Prioriterade områden</div>
          <div className="mt-4 grid grid-cols-3 border-y">
            {[
              ["12", "Aktiva"],
              ["04", "Nya"],
              ["7D", "Fönster"],
            ].map(([n, l], i) => (
              <div key={l} className={`py-3 ${i > 0 ? "border-l pl-3" : ""}`}>
                <div className="font-display text-xl font-medium md:text-2xl">{n}</div>
                <div className="label-mono text-[9px] text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-md border p-3 md:p-4">
            <div className="label-mono flex justify-between text-[9px] md:text-[10px]">
              <span>Area signal / South</span>
              <span className="text-primary">● Live concept</span>
            </div>
            <div className="mt-4 flex h-24 items-end gap-1">
              {BARS.map((h, i) => (
                <div
                  key={i}
                  className={`flex-1 ${i === BARS.length - 1 ? "bg-primary" : "bg-foreground/80"}`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}
