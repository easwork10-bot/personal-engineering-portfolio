import type { ReactNode } from "react";
import { Layers2, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import "./snabbprov-browser-preview.css";

/** Generic browser frame — a "website inside a website" shell. No iframes. */
export function BrowserFrame({
  url,
  children,
  className,
}: {
  url: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-md border bg-surface", className)}>
      <div className="browser-frame__toolbar flex items-center gap-3 border-b bg-background px-4 py-2.5">
        <div className="browser-frame__dots flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
        </div>
        <div className="browser-frame__location label-mono flex-1 truncate rounded-xs bg-surface px-3 py-1 text-[10px] text-muted-foreground">
          {url}
        </div>
      </div>
      {children}
    </div>
  );
}

/** Week grid: which day cells have open slots in the latest snapshot. Illustrative pattern only. */
const GRID = [0, 1, 0, 0, 2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 2, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 2];
const SLOT_STATES = ["none", "open", "new"] as const;

/** Snabbprov concept UI — illustrative layout, not real data. */
export function SnabbprovPreview() {
  return (
    <figure className="sp-browser-preview">
      <BrowserFrame url="snabbprov / bevakningar" className="sp-browser-preview__frame">
        <div className="sp-browser-preview__viewport">
          <div className="sp-browser-preview__sidebar">
            <p className="sp-browser-preview__mark" aria-hidden="true">
              SP<span>/</span>
            </p>
            <ul lang="sv" role="list">
              {["Bevakningar", "Tider", "Notiser", "Konto"].map((label) => (
                <li key={label}>{label}</li>
              ))}
            </ul>
          </div>

          <div className="sp-browser-preview__content">
            <header className="sp-browser-preview__heading">
              <p className="sp-browser-preview__eyebrow">Watcher</p>
              <h2 lang="sv">Körprov B · Ditt provområde</h2>
            </header>

            <ul
              className="sp-browser-preview__statuses"
              role="list"
              aria-label="Example watcher status"
            >
              <li className="sp-browser-preview__status">
                <span className="sp-browser-preview__status-dot" aria-hidden="true" />
                <div>
                  <strong>Polling</strong>
                  <small lang="sv">Aktiv</small>
                </div>
              </li>
              <li className="sp-browser-preview__status">
                <Layers2 className="sp-browser-preview__lock" aria-hidden="true" />
                <div>
                  <strong>Lock</strong>
                  <small>Redis</small>
                </div>
              </li>
              <li className="sp-browser-preview__status">
                <Mail aria-hidden="true" />
                <div>
                  <strong>Email</strong>
                  <small>Notify</small>
                </div>
              </li>
            </ul>

            <div className="sp-browser-preview__snapshot">
              <p className="sp-browser-preview__snapshot-label">
                <span>Snapshot / 4 weeks</span>
                <span className="sp-browser-preview__diff">Diff vs previous</span>
              </p>
              <div
                className="sp-browser-preview__grid"
                role="img"
                aria-label="Example availability grid with four weeks of illustrative states"
              >
                {GRID.map((state, index) => (
                  <span
                    className="sp-browser-preview__cell"
                    data-state={SLOT_STATES[state]}
                    key={index}
                  />
                ))}
              </div>
              <ul
                className="sp-browser-preview__legend"
                role="list"
                aria-label="Availability legend"
              >
                {(["New", "Open", "None"] as const).map((label) => (
                  <li key={label}>
                    <span
                      className="sp-browser-preview__cell"
                      data-state={label.toLowerCase()}
                      aria-hidden="true"
                    />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </BrowserFrame>
      <figcaption className="sp-browser-preview__caption">
        Concept preview · Illustrative data
      </figcaption>
    </figure>
  );
}
