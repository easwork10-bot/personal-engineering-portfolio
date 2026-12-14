import { useCopy } from "@/i18n/use-copy";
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
  const t = useCopy();
  return (
    <div className={cn("overflow-hidden rounded-md border bg-surface", className)}>
      <div className="browser-frame__toolbar flex items-center gap-3 border-b bg-background px-4 py-2.5">
        <div className="browser-frame__dots flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
        </div>
        <div className="browser-frame__location label-mono flex-1 truncate rounded-xs bg-surface px-3 py-1 text-[10px] text-muted-foreground">
          {t(url)}
        </div>
      </div>
      {t(children)}
    </div>
  );
}

/** Week grid: which day cells have open slots in the latest snapshot. Illustrative pattern only. */
const GRID = [0, 1, 0, 0, 2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 2, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 2];
const SLOT_STATES = ["none", "open", "new"] as const;

/** Snabbprov concept UI — illustrative layout, not real data. */
export function SnabbprovPreview() {
  const t = useCopy();
  return (
    <figure className="sp-browser-preview">
      <BrowserFrame url="snabbprov / watchers" className="sp-browser-preview__frame">
        <div className="sp-browser-preview__viewport">
          <div className="sp-browser-preview__sidebar">
            <p className="sp-browser-preview__mark" aria-hidden="true">
              SP<span>/</span>
            </p>
            <ul role="list">
              {["Watchers", "Times", "Notifications", "Account"].map((label) => (
                <li key={label}>{t(label)}</li>
              ))}
            </ul>
          </div>

          <div className="sp-browser-preview__content">
            <header className="sp-browser-preview__heading">
              <p className="sp-browser-preview__eyebrow">{t("Watcher")}</p>
              <h2>{t("Driving test B · Your test area")}</h2>
            </header>

            <ul
              className="sp-browser-preview__statuses"
              role="list"
              aria-label={t("Example watcher status")}
            >
              <li className="sp-browser-preview__status">
                <span className="sp-browser-preview__status-dot" aria-hidden="true" />
                <div>
                  <strong>{t("Polling")}</strong>
                  <small>{t("Active")}</small>
                </div>
              </li>
              <li className="sp-browser-preview__status">
                <Layers2 className="sp-browser-preview__lock" aria-hidden="true" />
                <div>
                  <strong>{t("Lock")}</strong>
                  <small>Redis</small>
                </div>
              </li>
              <li className="sp-browser-preview__status">
                <Mail aria-hidden="true" />
                <div>
                  <strong>{t("Email")}</strong>
                  <small>{t("Notify")}</small>
                </div>
              </li>
            </ul>

            <div className="sp-browser-preview__snapshot">
              <p className="sp-browser-preview__snapshot-label">
                <span>{t("Snapshot / 4 weeks")}</span>
                <span className="sp-browser-preview__diff">{t("Diff vs previous")}</span>
              </p>
              <div
                className="sp-browser-preview__grid"
                role="img"
                aria-label={t("Example availability grid with four weeks of illustrative states")}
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
                aria-label={t("Availability legend")}
              >
                {(["New", "Open", "None"] as const).map((label) => (
                  <li key={label}>
                    <span
                      className="sp-browser-preview__cell"
                      data-state={label.toLowerCase()}
                      aria-hidden="true"
                    />
                    {t(label)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </BrowserFrame>
      <figcaption className="sp-browser-preview__caption">
        {t("Concept preview · Illustrative data")}
      </figcaption>
    </figure>
  );
}
