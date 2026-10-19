import { describe, it, expect } from "vitest";
import { initialPlayback, playbackReducer } from "./usePlayback";
import { sessionExpired, traceThrough, currentSnapshot } from "./scenario";
describe("provider session reconnect", () => {
  it("requires explicit recruiter action and safely replaces only after BankID success", () => {
    let s = playbackReducer(initialPlayback, { type: "select", scenario: "session-expired" });
    s = playbackReducer(s, { type: "start" });
    s = playbackReducer(s, { type: "tick", delta: 50000 });
    expect(s.status).toBe("waiting");
    expect(
      traceThrough(s.index, sessionExpired).some((e) => e.step.event === "QR_LOGIN_STARTED"),
    ).toBe(false);
    expect(playbackReducer(s, { type: "tick", delta: 50000 })).toEqual(s);
    s = playbackReducer(s, { type: "continue" });
    expect(s.status).toBe("running");
    s = playbackReducer(s, { type: "tick", delta: 50000 });
    expect(s.status).toBe("complete");
    const events = traceThrough(s.index, sessionExpired).map((e) => e.step.event);
    expect(events.indexOf("PROVIDER_COOKIES_REPLACED")).toBeGreaterThan(
      events.indexOf("BANKID_COMPLETED"),
    );
    expect(events.indexOf("IDENTITY_VERIFIED")).toBeGreaterThan(
      events.indexOf("PROVIDER_COOKIES_REPLACED"),
    );
    expect(events.indexOf("PROVIDER_SESSION_ACTIVE")).toBeGreaterThan(
      events.indexOf("SESSION_HEALTH_CACHE_INVALIDATED"),
    );
    expect(events.filter((e) => e === "QR_ROTATED")).toHaveLength(2);
    expect(events).not.toContain("SNAPSHOT_REPLACED");
    expect(events).not.toContain("EMAIL_DELIVERY_QUEUED");
    expect(currentSnapshot).toEqual(["09:00", "11:00", "13:30"]);
  });
  it("reset, replay and switching discard a pending reconnect", () => {
    let s = playbackReducer(initialPlayback, { type: "select", scenario: "session-expired" });
    s = playbackReducer(s, { type: "start" });
    s = playbackReducer(s, { type: "tick", delta: 50000 });
    s = playbackReducer(s, { type: "reset" });
    expect(s.index).toBe(-1);
    expect(playbackReducer(s, { type: "continue" })).toEqual(s);
    s = playbackReducer(s, { type: "start" });
    expect(s.index).toBe(0);
    s = playbackReducer(s, { type: "select", scenario: "create-watcher" });
    expect(s.status).toBe("idle");
    expect(s.index).toBe(-1);
  });
});
