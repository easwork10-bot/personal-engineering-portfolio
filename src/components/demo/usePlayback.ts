import { useEffect, useReducer, useRef } from "react";
import { scenarios, type ScenarioId, type DemoStep } from "./scenario";
export interface Playback {
  scenario: ScenarioId;
  index: number;
  elapsed: number;
  status: "idle" | "running" | "paused" | "waiting" | "complete";
  speed: number;
  run: number;
}
export type Action =
  | { type: "start" | "reset" | "toggle" | "continue" }
  | { type: "select"; scenario: ScenarioId }
  | { type: "speed"; value: number }
  | { type: "tick"; delta: number };
export const initialPlayback: Playback = {
  scenario: "create-watcher",
  index: -1,
  elapsed: 0,
  status: "idle",
  speed: 1,
  run: 0,
};
export function playbackReducer(state: Playback, action: Action): Playback {
  switch (action.type) {
    case "select":
      return {
        ...initialPlayback,
        scenario: action.scenario,
        speed: state.speed,
        run: state.run + 1,
      };
    case "continue":
      return state.status === "waiting"
        ? { ...state, index: state.index + 1, elapsed: 0, status: "running" }
        : state;
    case "start":
      return { ...state, index: 0, elapsed: 0, status: "running", run: state.run + 1 };
    case "reset":
      return {
        ...initialPlayback,
        scenario: state.scenario,
        speed: state.speed,
        run: state.run + 1,
      };
    case "toggle":
      return state.status === "running"
        ? { ...state, status: "paused" }
        : state.status === "paused"
          ? { ...state, status: "running" }
          : state;
    case "speed":
      return [0.75, 1, 1.5].includes(action.value) ? { ...state, speed: action.value } : state;
    case "tick": {
      if (state.status !== "running") return state;
      return { ...state, ...advanceSteps(state, scenarios[state.scenario].steps, action.delta) };
    }
  }
}

export function advanceSteps(
  state: { index: number; elapsed: number; speed: number; status: Playback["status"] },
  steps: DemoStep[],
  delta: number,
): Pick<Playback, "index" | "elapsed" | "status" | "speed"> {
  let elapsed = state.elapsed + delta * state.speed,
    index = state.index;
  let step = steps[index];
  while (step && elapsed >= step.duration) {
    if (step.waitForAction) return { ...state, index, elapsed: step.duration, status: "waiting" };
    elapsed -= step.duration;
    if (index === steps.length - 1)
      return { ...state, index, elapsed: step.duration, status: "complete" };
    index++;
    step = steps[index];
  }
  return { ...state, index, elapsed };
}

export function usePlayback(initialScenario: ScenarioId = "create-watcher") {
  const [state, dispatch] = useReducer(playbackReducer, {
    ...initialPlayback,
    scenario: initialScenario,
  });
  usePlaybackClock(state.status === "running", (delta) => dispatch({ type: "tick", delta }));
  return { state, dispatch };
}

export function usePlaybackClock(running: boolean, tick: (delta: number) => void) {
  const onTick = useRef(tick);
  onTick.current = tick;
  useEffect(() => {
    if (!running) return;
    let frame: number;
    let previous = performance.now();
    const tick = (now: number) => {
      onTick.current(Math.min(now - previous, 100));
      previous = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);
}
