import type { ReactNode } from "react";

/** Generic browser frame — a "website inside a website" shell. No iframes. */
export function BrowserFrame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-md border bg-surface">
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

/** Week grid: which day cells have open slots in the latest snapshot. Illustrative pattern only. */
const GRID = [0, 1, 0, 0, 2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 2, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 2];

/** Snabbprov concept UI — illustrative layout, not real data. */
export function SnabbprovPreview() {
  return (
    <BrowserFrame url="snabbprov / bevakningar">
      <div className="grid min-h-[360px] grid-cols-[92px_1fr] md:grid-cols-[170px_1fr]">
        <aside className="bg-graphite p-3 text-graphite-foreground md:p-4">
          <div className="font-display text-sm font-semibold">
            SP<span className="text-primary">/</span>
          </div>
          <ul className="mt-6 space-y-1">
            {["Bevakningar", "Tider", "Notiser", "Konto"].map((x, i) => (
              <li
                key={x}
                className={`label-mono rounded-xs px-1 py-1.5 text-[9px] md:px-2 md:text-[10px] ${i === 0 ? "bg-primary text-primary-foreground" : "opacity-60"}`}
              >
                {x}
              </li>
            ))}
          </ul>
        </aside>
        <div className="p-4 md:p-6">
          <div className="label-mono text-[10px] text-muted-foreground">Watcher</div>
          <div className="mt-1 font-display text-lg font-medium tracking-tight md:text-xl">
            Körprov B · Ditt provområde
          </div>

          <div className="mt-4 grid grid-cols-3 border-y">
            {[
              ["Polling", "Status"],
              ["Lock", "Redis"],
              ["Email", "Notify"],
            ].map(([n, l], i) => (
              <div key={l} className={`py-3 ${i > 0 ? "border-l pl-3" : ""}`}>
                <div className="font-display text-base font-medium md:text-lg">{n}</div>
                <div className="label-mono text-[9px] text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-md border p-3 md:p-4">
            <div className="label-mono flex flex-wrap justify-between gap-2 text-[9px] md:text-[10px]">
              <span>Snapshot / 4 weeks</span>
              <span className="text-primary">● Diff vs previous</span>
            </div>
            <div className="mt-4 grid grid-cols-7 gap-1">
              {GRID.map((v, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-[2px] ${v === 2 ? "bg-primary" : v === 1 ? "bg-foreground/70" : "bg-border"}`}
                />
              ))}
            </div>
            <div className="label-mono mt-3 flex gap-4 text-[9px] text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 bg-primary" />
                New
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 bg-foreground/70" />
                Open
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 bg-border" />
                None
              </span>
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}
