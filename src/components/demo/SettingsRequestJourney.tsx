import { useState, type CSSProperties } from "react";
import { JourneyRail, DataPacket } from "./AccountRequestJourney";
import { BankidPacketContents } from "./BankidPacketContents";
import { settingsJourneys } from "./settingsJourney";
import type { ProductTourState } from "./productTourState";
export function SettingsJourney({
  state: s,
  onPause,
}: {
  state: ProductTourState;
  onPause: () => void;
}) {
  const stages = settingsJourneys[s.settingsAction];
  const [inspection, setInspection] = useState<{ run: number; index: number } | null>(null);
  const index =
    inspection?.run === s.run && s.status !== "running" ? inspection.index : Math.max(0, s.index);
  const stage = stages[index]!;
  const inspect = (i: number) => {
    onPause();
    setInspection({ run: s.run, index: i });
  };
  const labels = stages.map((x) =>
    x.node === "react"
      ? "Product"
      : x.node === "postgres"
        ? "PostgreSQL"
        : x.node === "express"
          ? "API"
          : x.node === "gate"
            ? "Session gate"
            : x.node === "redis"
              ? "Temp auth"
              : x.node === "provider"
                ? "Provider"
                : x.node === "identity"
                  ? "Identity"
                  : x.node === "storage"
                    ? "Encryption"
                    : x.node,
  );
  return (
    <div
      className="rj rj-settings"
      style={
        {
          "--rj-progress": `${(Math.max(0, s.index) / (stages.length - 1)) * 100}%`,
        } as CSSProperties
      }
    >
      <div className="rj-heading">
        <span>SETTINGS / {s.settingsAction.toUpperCase()}</span>
        <span>{s.status.toUpperCase()}</span>
      </div>
      <JourneyRail
        labels={labels.map((x, i) => `${i + 1} · ${x}`)}
        current={Math.max(0, s.index)}
        inspected={index}
        onInspect={inspect}
      />
      <div className="rj-travel" aria-hidden="true">
        <span />
      </div>
      <div className="rj-focus">
        <DataPacket
          title={stage.title}
          label="SETTINGS"
          caption={s.status === "paused" ? "PAUSED / INSPECTING" : "SYSTEM JOURNEY"}
        >
          <div className="rj-transform">
            <strong>{stage.transformation}</strong>
          </div>
          {s.settingsAction === "reconnect" && index > 0 && (
            <BankidPacketContents kind={stage.kind} />
          )}
          {stage.kind === "profile" && (
            <pre>
              {JSON.stringify(
                { first_name: s.settingsDraft.firstName, last_name: s.settingsDraft.lastName },
                null,
                2,
              )}
            </pre>
          )}
          {stage.kind === "preferences" && (
            <pre>
              {JSON.stringify(
                {
                  notificationPreferences: {
                    email: s.settingsDraft.email,
                    inApp: s.settingsDraft.inApp,
                    quietHours: s.settingsDraft.quietHours,
                  },
                },
                null,
                2,
              )}
            </pre>
          )}
        </DataPacket>
        <div className="rj-controls">
          <button disabled={index === 0} onClick={() => inspect(index - 1)}>
            ← Previous detail
          </button>
          <button disabled={index === stages.length - 1} onClick={() => inspect(index + 1)}>
            Next detail →
          </button>
        </div>
      </div>
      <div className="rj-explanation" aria-live="polite">
        <div>
          <small>CURRENT STATION</small>
          <p>{stage.title}</p>
        </div>
        <div>
          <small>TRANSFORMATION</small>
          <p>{stage.transformation}</p>
        </div>
        <div>
          <small>WHY</small>
          <p>{stage.why}</p>
        </div>
      </div>
    </div>
  );
}
