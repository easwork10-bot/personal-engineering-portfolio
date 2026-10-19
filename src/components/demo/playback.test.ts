import { describe, it, expect } from "vitest";
import { initialPlayback, playbackReducer } from "./usePlayback";
import { createWatcher, traceThrough } from "./scenario";
describe("deterministic scenario playback", () => {
  it("pauses without losing partial progress and resumes at chosen speed", () => {
    let s = playbackReducer(initialPlayback, { type: "start" });
    s = playbackReducer(s, { type: "tick", delta: 200 });
    s = playbackReducer(s, { type: "toggle" });
    expect(playbackReducer(s, { type: "tick", delta: 999 })).toEqual(s);
    s = playbackReducer(s, { type: "speed", value: 1.5 });
    s = playbackReducer(s, { type: "toggle" });
    s = playbackReducer(s, { type: "tick", delta: 300 });
    expect(s.index).toBe(1);
    expect(s.elapsed).toBe(50);
  });
  it("finishes all steps once, produces stable trace times, and resets cleanly", () => {
    let s = playbackReducer(initialPlayback, { type: "start" });
    s = playbackReducer(s, { type: "tick", delta: 50000 });
    expect(s.status).toBe("complete");
    expect(s.index).toBe(createWatcher.steps.length - 1);
    const trace = traceThrough(s.index);
    expect(trace).toHaveLength(21);
    expect(trace[0]?.elapsed).toBe(0);
    expect(trace[1]?.elapsed).toBe(600);
    expect(playbackReducer(s, { type: "tick", delta: 500 })).toEqual(s);
    s = playbackReducer(s, { type: "start" });
    expect(s.index).toBe(0);
    s = playbackReducer(s, { type: "reset" });
    expect(s.index).toBe(-1);
    expect(s.status).toBe("idle");
  });
});
