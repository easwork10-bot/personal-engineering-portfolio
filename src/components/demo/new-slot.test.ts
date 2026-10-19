import { describe, it, expect } from "vitest";
import { initialPlayback, playbackReducer } from "./usePlayback";
import {
  newSlotFound,
  slotDiff,
  currentSnapshot,
  previousSnapshot,
  hasEvent,
  traceThrough,
} from "./scenario";
describe("new slot found scenario", () => {
  it("only emits the genuinely added slot while retaining all current times", () => {
    expect(previousSnapshot).toEqual(["09:00", "11:00"]);
    expect(currentSnapshot).toEqual(["09:00", "11:00", "13:30"]);
    expect(slotDiff).toEqual({ added: ["13:30"], removed: [], unchanged: ["09:00", "11:00"] });
    const delivery = newSlotFound.steps.filter((s) => s.node === "outbox" || s.node === "resend");
    expect(delivery.every((s) => !s.token.includes("09:00") && !s.token.includes("11:00"))).toBe(
      true,
    );
    expect(newSlotFound.steps.findIndex((s) => s.event === "SNAPSHOT_REPLACED")).toBeLessThan(
      newSlotFound.steps.findIndex((s) => s.event === "NOTIFICATION_CREATED"),
    );
  });
  it("switching and reset clear progress but retain the selected scenario; replay is deterministic", () => {
    let s = playbackReducer(initialPlayback, { type: "start" });
    s = playbackReducer(s, { type: "tick", delta: 3000 });
    s = playbackReducer(s, { type: "select", scenario: "new-slot-found" });
    expect(s.index).toBe(-1);
    s = playbackReducer(s, { type: "start" });
    s = playbackReducer(s, { type: "tick", delta: 50000 });
    expect(s.index).toBe(newSlotFound.steps.length - 1);
    expect(s.status).toBe("complete");
    const trace = traceThrough(s.index, newSlotFound);
    expect(hasEvent(s.index, "UI_NOTIFICATION_VISIBLE")).toBe(true);
    s = playbackReducer(s, { type: "start" });
    s = playbackReducer(s, { type: "tick", delta: 50000 });
    expect(traceThrough(s.index, newSlotFound)).toEqual(trace);
    s = playbackReducer(s, { type: "reset" });
    expect(s.scenario).toBe("new-slot-found");
    expect(hasEvent(s.index, "SNAPSHOT_REPLACED")).toBe(false);
    s = playbackReducer(s, { type: "select", scenario: "create-watcher" });
    expect(s.index).toBe(-1);
  });
});
