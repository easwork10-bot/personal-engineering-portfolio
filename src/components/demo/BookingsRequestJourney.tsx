import { useCopy } from "@/i18n/use-copy";
import { bookingFixture } from "./tourShared";
import { useState, type CSSProperties } from "react";
import { JourneyRail, DataPacket } from "./AccountRequestJourney";
import {
  bookingReadJourney,
  bookingReadRail,
  bookingSyncJourney,
  bookingSyncRail,
} from "./bookingJourney";
import type { ProductTourState } from "./productTourState";
export function BookingJourney({
  state,
  onPause,
  onReplay,
}: {
  state: ProductTourState;
  onPause: () => void;
  onReplay: () => void;
}) {
  const t = useCopy();
  const sync = state.operation === "bookingSync";
  const stages = sync ? bookingSyncJourney : bookingReadJourney;
  const labels = sync ? bookingSyncRail : bookingReadRail;
  const [inspection, setInspection] = useState<{ run: number; index: number } | null>(null);
  const inspecting = inspection?.run === state.run && state.status !== "running";
  const index = inspecting ? inspection.index : Math.max(0, state.index);
  const stage = stages[index]!;
  const inspect = (index: number) => {
    onPause();
    setInspection({ run: state.run, index });
  };
  return (
    <div
      className="rj rj-bookings"
      style={
        {
          "--rj-progress": `${(stages[Math.max(0, state.index)]!.rail / 6) * 100}%`,
        } as CSSProperties
      }
    >
      <div className="rj-heading">
        <span>
          {t(sync ? "CURRENT BOOKINGS / BACKGROUND SYNC" : "CURRENT BOOKINGS / APPLICATION READ")}
        </span>
        <span>
          {state.index + 1} / {stages.length}
        </span>
      </div>
      <p className="rj-completed">
        {t(
          sync
            ? "Optional explainer · saved booking remains visible"
            : "Provider: quiet · no external request on navigation",
        )}
      </p>
      <JourneyRail
        labels={labels}
        current={stages[Math.max(0, state.index)]!.rail}
        inspected={stage.rail}
        onInspect={(rail) => inspect(stages.findIndex((s) => s.rail === rail))}
      />
      <div className="rj-travel" aria-hidden="true">
        <span />
      </div>
      <div className="rj-focus">
        <div className="rj-focus-label">
          <span>{t(inspecting ? "INSPECTING" : "CURRENT TRANSFORMATION")}</span>
          <span>{t(state.status.toUpperCase())}</span>
        </div>
        <div className="rj-station-tabs">
          {stages.map(
            (s, i) =>
              s.rail === stage.rail && (
                <button key={s.kind} aria-pressed={i === index} onClick={() => inspect(i)}>
                  {t(s.title)}
                </button>
              ),
          )}
        </div>
        <DataPacket
          title={t(stage.title)}
          label={t("CURRENT BOOKINGS")}
          caption={t(
            sync
              ? "→ BACKGROUND WORK"
              : stage.rail >= 5
                ? "← SAVED STATE RESPONSE"
                : "→ APPLICATION READ",
          )}
        >
          <div className="rj-transform">
            <strong>{t(stage.transformation)}</strong>
          </div>
          {["request", "boundary", "auth"].includes(stage.kind) && (
            <pre>
              GET /api/traffic/current-bookings{"\n"}
              {t("App session · authenticated user")}
            </pre>
          )}
          {stage.kind === "read" && (
            <pre>
              {
                "SELECT … FROM current_bookings\nWHERE user_id = $1;\nSELECT … FROM current_booking_sync_state\nWHERE user_id = $1;"
              }
            </pre>
          )}
          {["response", "ready", "provider-result", "normalize", "commit"].includes(stage.kind) && (
            <dl className="rj-fields">
              <div>
                <dt>examinationName</dt>
                <dd>{t(bookingFixture.exam)}</dd>
              </div>
              <div>
                <dt>locationName</dt>
                <dd>{bookingFixture.location}</dd>
              </div>
              <div>
                <dt>startsAt</dt>
                <dd>{bookingFixture.startsAt}</dd>
              </div>
              <div>
                <dt>Data</dt>
                <dd>{t("DEMO DATA")}</dd>
              </div>
            </dl>
          )}
          {stage.kind === "user-sync" && (
            <div className="rj-transform">
              <span>{t("Watcher 1 · Watcher 2 · Watcher 3")}</span>
              <span>{t("↓ same user")}</span>
              <strong>{t("ONE booking-sync responsibility")}</strong>
              <small>{t("Illustrative grouping, not three real saved watchers")}</small>
            </div>
          )}
          {stage.kind === "provider-request" && (
            <pre>
              {
                "POST /examinations\nContent-Type: text/plain\n\nnull\n\nAuthenticated provider context · values hidden"
              }
            </pre>
          )}
          {stage.kind === "commit" && (
            <pre>
              {
                "BEGIN → lock sync row\nDELETE previous user snapshot\nINSERT normalized latest result\nUPDATE revision + successful sync time\nCOMMIT ✓"
              }
            </pre>
          )}
          {stage.kind === "preserve" && (
            <dl className="rj-fields">
              <div>
                <dt>{t("Successful provider read")}</dt>
                <dd>{t("Replace snapshot ✓")}</dd>
              </div>
              <div>
                <dt>{t("Failed provider read")}</dt>
                <dd>{t("Keep previous snapshot ✓")}</dd>
              </div>
            </dl>
          )}
        </DataPacket>
        <div className="rj-controls">
          <button disabled={index === 0} onClick={() => inspect(index - 1)}>
            {t("← Previous detail")}
          </button>
          <button disabled={index === stages.length - 1} onClick={() => inspect(index + 1)}>
            {t("Next detail →")}
          </button>
          <button
            onClick={() => {
              setInspection(null);
              onReplay();
            }}
          >
            {t(t("Replay") + " ")}
            {t(sync ? "booking sync" : "bookings read")}
          </button>
        </div>
      </div>
      <div className="rj-explanation" aria-live="polite">
        <div>
          <small>{t("CURRENT STATION")}</small>
          <p>{t(stage.title)}</p>
        </div>
        <div>
          <small>{t("TRANSFORMATION")}</small>
          <p>{t(stage.transformation)}</p>
        </div>
        <div>
          <small>{t("WHY")}</small>
          <p>{t(stage.why)}</p>
        </div>
      </div>
    </div>
  );
}
