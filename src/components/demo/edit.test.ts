import { describe, it, expect } from "vitest";
import { initialPlayback, playbackReducer } from "./usePlayback";
import { editDuringPoll, revisionState } from "./editScenario";
import { traceThrough } from "./scenario";
describe("edit during poll", () => {
  it("gates the edit and next poll, preserves stale state, then establishes a silent baseline", () => {
    let s = playbackReducer(initialPlayback, { type: "select", scenario: "edit-during-poll" });
    expect(revisionState(s.index)).toMatchObject({
      revision: 4,
      pending: false,
      times: ["09:00", "11:00"],
    });
    s = playbackReducer(s, { type: "start" });
    s = playbackReducer(s, { type: "tick", delta: 100000 });
    expect(s.status).toBe("waiting");
    expect(editDuringPoll.steps[s.index]!.waitForAction).toBe("edit");
    expect(revisionState(s.index).inFlight).toBe(true);
    expect(playbackReducer(s, { type: "tick", delta: 100000 })).toEqual(s);
    s = playbackReducer(s, { type: "continue" });
    s = playbackReducer(s, { type: "tick", delta: 100000 });
    expect(s.status).toBe("waiting");
    expect(editDuringPoll.steps[s.index]!.waitForAction).toBe("next-poll");
    expect(revisionState(s.index)).toMatchObject({
      revision: 5,
      pending: true,
      discarded: true,
      times: ["09:00", "11:00"],
    });
    expect(traceThrough(s.index, editDuringPoll).map((e) => e.step.event)).not.toContain(
      "BASELINE_ESTABLISHED",
    );
    expect(playbackReducer(s, { type: "tick", delta: 100000 })).toEqual(s);
    s = playbackReducer(s, { type: "continue" });
    s = playbackReducer(s, { type: "tick", delta: 100000 });
    expect(s.status).toBe("complete");
    expect(revisionState(s.index)).toMatchObject({
      revision: 5,
      pending: false,
      established: true,
      times: ["13:30", "14:30", "16:00"],
    });
    expect(
      editDuringPoll.steps.some(
        (s) =>
          s.node === "resend" ||
          s.node === "outbox" ||
          /NEW_TIME_FOUND|TIMES_ADDED|EMAIL/.test(s.event),
      ),
    ).toBe(false);
  });
  it("pause, speed, reset, replay and switching cannot retain an edited watcher", () => {
    let s = playbackReducer(initialPlayback, { type: "select", scenario: "edit-during-poll" });
    s = playbackReducer(s, { type: "start" });
    s = playbackReducer(s, { type: "speed", value: 1.5 });
    s = playbackReducer(s, { type: "toggle" });
    expect(playbackReducer(s, { type: "tick", delta: 1000 })).toEqual(s);
    s = playbackReducer(s, { type: "toggle" });
    s = playbackReducer(s, { type: "tick", delta: 100000 });
    s = playbackReducer(s, { type: "continue" });
    s = playbackReducer(s, { type: "tick", delta: 100000 });
    expect(revisionState(s.index).revision).toBe(5);
    s = playbackReducer(s, { type: "reset" });
    expect(revisionState(s.index).revision).toBe(4);
    s = playbackReducer(s, { type: "start" });
    expect(s.index).toBe(0);
    s = playbackReducer(s, { type: "select", scenario: "session-expired" });
    expect(s.index).toBe(-1);
    expect(s.status).toBe("idle");
  });
});
