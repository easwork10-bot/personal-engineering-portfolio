import { describe, it, expect } from "vitest";
import { protectionMode, currentSnapshot, traceThrough } from "./scenario";
import { playbackReducer, initialPlayback } from "./usePlayback";
describe("429 protection", () => {
  it("never executes the availability success or delivery paths", () => {
    const forbidden = [
      "SLOTS_NORMALIZED",
      "AVAILABILITY_FILTERED",
      "SNAPSHOT_REPLACED",
      "TIMES_REMOVED",
      "NOTIFICATION_CREATED",
      "EMAIL_DELIVERY_QUEUED",
    ];
    expect(protectionMode.steps.some((s) => forbidden.includes(s.event))).toBe(false);
    expect(
      protectionMode.steps.some(
        (s) => s.node === "resend" || s.node === "outbox" || s.node === "postgres",
      ),
    ).toBe(false);
    expect(currentSnapshot).toEqual(["09:00", "11:00", "13:30"]);
    expect(protectionMode.steps.map((s) => s.event)).toContain("SNAPSHOT_PRESERVED");
  });
  it("preserves deterministic replay, pause, reset and switching semantics", () => {
    let s = playbackReducer(initialPlayback, { type: "select", scenario: "429-protection" });
    s = playbackReducer(s, { type: "start" });
    s = playbackReducer(s, { type: "tick", delta: 2000 });
    s = playbackReducer(s, { type: "toggle" });
    expect(playbackReducer(s, { type: "tick", delta: 9000 })).toEqual(s);
    s = playbackReducer(s, { type: "speed", value: 1.5 });
    s = playbackReducer(s, { type: "toggle" });
    s = playbackReducer(s, { type: "tick", delta: 50000 });
    expect(s.status).toBe("complete");
    const trace = traceThrough(s.index, protectionMode);
    expect(trace.at(-1)?.step.event).toBe("RETRY_DEFERRED");
    s = playbackReducer(s, { type: "start" });
    s = playbackReducer(s, { type: "tick", delta: 50000 });
    expect(traceThrough(s.index, protectionMode)).toEqual(trace);
    s = playbackReducer(s, { type: "reset" });
    expect(s.scenario).toBe("429-protection");
    expect(s.index).toBe(-1);
    s = playbackReducer(s, { type: "select", scenario: "new-slot-found" });
    expect(s.index).toBe(-1);
  });
});
