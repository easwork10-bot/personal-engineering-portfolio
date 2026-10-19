import type { DemoNode, DemoScenario, NodeId } from "./scenario";
const sequence: [NodeId, string, string, string][] = [
  ["scheduler", "Start revision 4 poll", "SCHEDULER_CYCLE_STARTED", "POLL r4"],
  ["postgres", "Load watcher · revision 4", "WATCHER_LOADED", "REV 4"],
  ["redis", "Acquire poll coordination", "REDIS_LOCK_ACQUIRED", "LOCK"],
  ["gate", "Provider session healthy", "SESSION_HEALTH_CONFIRMED", "ACTIVE"],
  [
    "provider",
    "Revision 4 request in flight · edit the watcher",
    "PROVIDER_REQUEST_STARTED",
    "IN FLIGHT r4",
  ],
  ["react", "Search-defining time-window edit submitted", "WATCHER_EDITED", "13:00–18:00"],
  ["express", "Validate input and authenticated ownership", "WATCHER_EDIT_VALIDATED", "VALID"],
  ["postgres", "Persist new search · revision 4 → 5", "WATCHER_REVISION_CHANGED", "REV 5"],
  ["baseline", "rebaseline_pending = true", "WATCHER_REBASELINE_STARTED", "PENDING"],
  [
    "provider",
    "Original response returns with revision 4",
    "PROVIDER_REQUEST_SUCCEEDED",
    "RESPONSE r4",
  ],
  ["guard", "Request revision 4 ≠ current revision 5", "REVISION_MISMATCH", "4 ≠ 5"],
  ["guard", "Discard stale result · snapshot unchanged", "STALE_RESULT_DISCARDED", "DISCARD ✕"],
  ["scheduler", "Start revision 5 poll", "SCHEDULER_CYCLE_STARTED", "POLL r5"],
  ["postgres", "Load current watcher · revision 5", "WATCHER_LOADED", "REV 5"],
  ["redis", "Acquire new poll coordination", "REDIS_LOCK_ACQUIRED", "LOCK"],
  ["gate", "Provider session healthy", "SESSION_HEALTH_CONFIRMED", "ACTIVE"],
  ["provider", "Request availability for revision 5", "PROVIDER_REQUEST_STARTED", "REQUEST r5"],
  ["provider", "Revision 5 result received", "PROVIDER_REQUEST_SUCCEEDED", "RESPONSE r5"],
  ["guard", "Request revision 5 = current revision 5", "REVISION_MATCHED", "MATCH ✓"],
  ["filter", "Normalize local demo slots", "SLOTS_NORMALIZED", "NORMALIZE"],
  ["filter", "Apply new time window · 13:00–18:00", "AVAILABILITY_FILTERED", "3 MATCHES"],
  ["baseline", "Pending search edit requires a new baseline", "REBASELINE_APPLIED", "BASELINE"],
  [
    "postgres",
    "Store 13:30 · 14:30 · 16:00 as baseline",
    "BASELINE_ESTABLISHED",
    "NO NOTIFICATION",
  ],
  [
    "baseline",
    "rebaseline_pending = false · monitoring",
    "WATCHER_REBASELINE_COMPLETED",
    "COMPLETE ✓",
  ],
];
export const editDuringPoll: DemoScenario = {
  id: "edit-during-poll",
  title: "Edit during poll",
  steps: sequence.map(([node, label, event, token], i) => ({
    id: `edit-${i}`,
    node,
    label,
    event,
    token,
    duration: 700,
    ...(i === 4
      ? { waitForAction: "edit" as const }
      : i === 11
        ? { waitForAction: "next-poll" as const }
        : {}),
  })),
};
export function revisionState(index: number) {
  const reached = (event: string) =>
    editDuringPoll.steps.slice(0, index + 1).some((s) => s.event === event);
  const saved = reached("WATCHER_REVISION_CHANGED"),
    established = reached("BASELINE_ESTABLISHED");
  return {
    revision: saved ? 5 : 4,
    window: saved ? "13:00–18:00" : "08:00–15:00",
    pending: reached("WATCHER_REBASELINE_STARTED") && !reached("WATCHER_REBASELINE_COMPLETED"),
    established,
    times: established ? ["13:30", "14:30", "16:00"] : ["09:00", "11:00"],
    stale: reached("REVISION_MISMATCH"),
    discarded: reached("STALE_RESULT_DISCARDED"),
    inFlight: reached("PROVIDER_REQUEST_STARTED") && !reached("PROVIDER_REQUEST_SUCCEEDED"),
  };
}
const definitions: [NodeId, string, string, string[]][] = [
  [
    "react",
    "Browser / Product UI",
    "CLIENT",
    [
      "Edit the search while revision 4 is in flight.",
      "Save changes explicitly before the story continues.",
    ],
  ],
  [
    "express",
    "Express API",
    "API",
    [
      "Validate the search-defining change and authenticated watcher ownership.",
      "This demo makes no API requests.",
    ],
  ],
  [
    "postgres",
    "Watcher / PostgreSQL",
    "STATE",
    [
      "Revisions protect newer search configuration from stale in-flight results.",
      "Revision 4 → 5 after the search-defining edit is saved.",
      "Old found_times remain until a successful revision-5 baseline is established.",
    ],
  ],
  [
    "scheduler",
    "Scheduler",
    "AUTOMATION",
    ["Each poll captures its watcher revision before the provider request starts."],
  ],
  [
    "redis",
    "Redis",
    "COORDINATION",
    ["Coordinate polling; revision checks additionally protect against concurrent edits."],
  ],
  [
    "provider",
    "Trafikverket",
    "EXTERNAL",
    [
      "Deterministic local responses only.",
      "The original revision-4 request remains in flight while you edit.",
    ],
  ],
  [
    "gate",
    "Provider Session Gate",
    "PROVIDER AUTH",
    ["Provider session remains healthy in this scenario."],
  ],
  [
    "guard",
    "Revision Guard",
    "CONCURRENCY",
    [
      "Request revision: 4 · current revision: 5 after edit.",
      "4 ≠ 5 → discard stale response before snapshot mutation or notification.",
      "The next poll matches revision 5 and may establish its baseline.",
    ],
  ],
  [
    "filter",
    "Normalize / Filter",
    "AVAILABILITY",
    [
      "Apply the current revision-5 window, 13:00–18:00.",
      "Deterministic matching slots: 13:30, 14:30, 16:00.",
    ],
  ],
  [
    "baseline",
    "Rebaseline",
    "STATE",
    [
      "Search-defining edits change the meaning of the watcher; cosmetic edits need not do so.",
      "The next successful result becomes a new baseline, not three newly discovered times.",
      "rebaseline_pending: false → true → false. No notification is created.",
    ],
  ],
];
export const editNodes: DemoNode[] = definitions.map(([id, label, group, details], i) => ({
  id,
  label,
  group,
  details,
  x: i === 9 ? 300 : 100 + (i % 3) * 200,
  y: 65 + Math.floor(i / 3) * 140,
}));
