import { userScopedAvailability } from "./scopeScenario";
import { editDuringPoll } from "./editScenario";
export type NodeId =
  | "react"
  | "next"
  | "express"
  | "auth"
  | "postgres"
  | "redis"
  | "scheduler"
  | "provider"
  | "snapshot"
  | "outbox"
  | "resend"
  | "gate"
  | "bankid"
  | "storage"
  | "identity"
  | "guard"
  | "filter"
  | "baseline"
  | "contextA"
  | "contextB"
  | "cacheA"
  | "cacheB"
  | "singleflight"
  | "decision";
export interface DemoNode {
  id: NodeId;
  label: string;
  group: string;
  x: number;
  y: number;
  details: string[];
}
export interface DemoStep {
  id: string;
  label: string;
  node: NodeId;
  event: string;
  token: string;
  duration: number;
  waitForAction?: "reconnect" | "edit" | "next-poll";
}
export interface DemoScenario {
  id: string;
  title: string;
  steps: DemoStep[];
}
export interface DemoEvent {
  step: DemoStep;
  elapsed: number;
}
export interface WatcherInput {
  licence: string;
  exam: string;
  location: string;
  month: string;
}
export type ScenarioId = keyof typeof scenarios;
export const nodes: DemoNode[] = [
  {
    id: "react",
    label: "Browser / React",
    group: "CLIENT",
    x: 100,
    y: 65,
    details: ["Local watcher form and found-time state.", "No credentials or external requests."],
  },
  {
    id: "next",
    label: "Next.js",
    group: "CLIENT",
    x: 100,
    y: 185,
    details: [
      "Simulated product frontend boundary.",
      "The exhibit itself runs on the existing TanStack Start portfolio.",
    ],
  },
  {
    id: "express",
    label: "Express API",
    group: "API",
    x: 300,
    y: 65,
    details: [
      "POST /api/watchers in this scenario.",
      "This trace describes one route, not a universal middleware chain.",
    ],
  },
  {
    id: "auth",
    label: "Validation / Auth",
    group: "API",
    x: 300,
    y: 185,
    details: [
      "Zod input validation.",
      "Deterministic demo ownership; no sign-in or BankID.",
      "Provider metadata checked against local fixtures.",
    ],
  },
  {
    id: "postgres",
    label: "PostgreSQL",
    group: "STATE",
    x: 500,
    y: 65,
    details: [
      "Durable source of truth.",
      "watchers · found_times · notifications",
      "delivery outbox · app sessions",
      "All writes here are in-memory simulation.",
    ],
  },
  {
    id: "redis",
    label: "Redis",
    group: "STATE",
    x: 500,
    y: 185,
    details: [
      "Distributed coordination · lock",
      "Session-health cache · rate-limit state",
      "Availability coordination; simulated cache MISS.",
    ],
  },
  {
    id: "scheduler",
    label: "Scheduler",
    group: "AUTOMATION",
    x: 100,
    y: 330,
    details: [
      "Scheduler cycle groups compatible watcher queries.",
      "A lock coordinates this polling cycle.",
    ],
  },
  {
    id: "provider",
    label: "Trafikverket",
    group: "EXTERNAL",
    x: 300,
    y: 330,
    details: [
      "External provider boundary, simulated locally.",
      "/occasion-bundles",
      "User-dependent availability; no live calls.",
    ],
  },
  {
    id: "snapshot",
    label: "Snapshot / Diff",
    group: "AUTOMATION",
    x: 500,
    y: 330,
    details: [
      "Old: 09:00 · 11:00",
      "New: 09:00 · 11:00 · 13:30",
      "Added: 13:30",
      "Snapshot and diff commit together.",
    ],
  },
  {
    id: "outbox",
    label: "Notification Outbox",
    group: "DELIVERY",
    x: 200,
    y: 475,
    details: [
      "Delivery row queued after a new matching time.",
      "A durable outbox separates detection from delivery.",
    ],
  },
  {
    id: "resend",
    label: "Resend",
    group: "DELIVERY",
    x: 430,
    y: 475,
    details: ["Simulated outbound email adapter.", "No real email is sent."],
  },
];
export const createWatcher: DemoScenario = {
  id: "create-watcher",
  title: "Create watcher",
  steps: (
    [
      ["react", "React Add Watcher", "WATCHER_SUBMITTED", "FORM"],
      ["next", "POST /api/watchers", "WATCHER_REQUEST_STARTED", "POST /watchers"],
      ["express", "Express route", "ROUTE_MATCHED", "ROUTE"],
      ["auth", "Authenticated owner · email / provider gates", "OWNERSHIP_CONFIRMED", "OWNER", 350],
      ["auth", "Zod validation", "INPUT_VALIDATED", "VALID", 350],
      ["auth", "Provider metadata validation", "METADATA_VALIDATED", "META", 350],
      ["postgres", "PostgreSQL watcher persistence", "WATCHER_CREATED", "SAVE"],
      ["scheduler", "Scheduler cycle", "SCHEDULER_CYCLE_STARTED", "POLL"],
      ["scheduler", "Query group", "QUERY_GROUP_SELECTED", "GROUP", 350],
      ["redis", "Redis lock acquired", "REDIS_LOCK_ACQUIRED", "LOCK"],
      ["redis", "Provider session gate", "PROVIDER_SESSION_READY", "SESSION", 350],
      ["redis", "Availability cache MISS", "AVAILABILITY_CACHE_MISS", "MISS"],
      ["provider", "Trafikverket /occasion-bundles", "PROVIDER_REQUEST_SUCCEEDED", "HTTP", 800],
      ["snapshot", "Normalize slots", "SLOTS_NORMALIZED", "SLOTS"],
      ["snapshot", "matchesAvailability", "AVAILABILITY_MATCHED", "MATCH", 350],
      ["postgres", "Snapshot transaction", "SNAPSHOT_COMMITTED", "COMMIT"],
      ["snapshot", "TIMES_ADDED", "TIMES_ADDED", "+1"],
      ["snapshot", "NEW_TIME_FOUND", "NEW_TIME_FOUND", "13:30", 350],
      ["outbox", "Notification delivery row", "EMAIL_DELIVERY_QUEUED", "QUEUE"],
      ["resend", "Resend", "EMAIL_DELIVERY_SUCCEEDED", "EMAIL"],
      ["react", "UI found-time / notification state", "UI_UPDATED", "FOUND"],
    ] as [NodeId, string, string, string, number?][]
  ).map(([node, label, event, token, duration], i) => ({
    id: `create-${i}`,
    node,
    label,
    event,
    token,
    duration: duration ?? 600,
  })),
};
export const nextScenarios: string[] = [];
export const initialWatcher: WatcherInput = {
  licence: "B",
  exam: "Driving test",
  location: "Gävle",
  month: "2026-11",
};
export function traceThrough(index: number, scenario: DemoScenario = createWatcher): DemoEvent[] {
  let elapsed = 0;
  return scenario.steps.slice(0, index + 1).map((step) => {
    const event = {
      step,
      elapsed,
    };
    elapsed += step.duration;
    return event;
  });
}
export function formatElapsed(ms: number) {
  const s = Math.floor(ms / 1e3);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}.${Math.floor((ms % 1e3) / 100)}`;
}
export const previousSnapshot = ["09:00", "11:00"];
export const currentSnapshot = ["09:00", "11:00", "13:30"];
export function diffSnapshots(previous: readonly string[], current: readonly string[]) {
  return {
    added: current.filter((t) => !previous.includes(t)),
    removed: previous.filter((t) => !current.includes(t)),
    unchanged: current.filter((t) => previous.includes(t)),
  };
}
export const slotDiff = diffSnapshots(previousSnapshot, currentSnapshot);
export const newSlotFound: DemoScenario = {
  id: "new-slot-found",
  title: "New slot found",
  steps: (
    [
      ["scheduler", "Next monitoring cycle", "SCHEDULER_CYCLE_STARTED", "POLL"],
      ["redis", "Redis coordination", "REDIS_LOCK_ACQUIRED", "LOCK"],
      ["redis", "Provider session gate", "PROVIDER_SESSION_READY", "SESSION", 350],
      ["provider", "POST /occasion-bundles", "PROVIDER_REQUEST_STARTED", "HTTP"],
      ["provider", "Local provider fixture returned", "PROVIDER_REQUEST_SUCCEEDED", "SLOTS"],
      ["snapshot", "Canonical normalization", "SLOTS_NORMALIZED", "NORMALIZE"],
      ["snapshot", "matchesAvailability", "AVAILABILITY_FILTERED", "FILTER"],
      [
        "snapshot",
        "Compare previous successful snapshot",
        "SNAPSHOT_COMPARISON_STARTED",
        "DIFF",
        800,
      ],
      ["snapshot", "09:00 remains unchanged", "UNCHANGED_0900", "UNCHANGED", 450],
      ["snapshot", "11:00 remains unchanged", "UNCHANGED_1100", "UNCHANGED", 450],
      ["snapshot", "13:30 is newly added", "ADDED_1330", "+1", 800],
      ["postgres", "Replace current snapshot atomically", "SNAPSHOT_TRANSACTION_STARTED", "TX"],
      ["postgres", "Current found_times committed", "SNAPSHOT_REPLACED", "COMMIT"],
      ["snapshot", "Added +1 · removed 0 · unchanged 2", "TIMES_ADDED", "+1"],
      ["outbox", "NEW_TIME_FOUND · only 13:30", "NOTIFICATION_CREATED", "13:30"],
      ["outbox", "Durable delivery row queued", "EMAIL_DELIVERY_QUEUED", "+1"],
      ["resend", "Simulated email accepted · only 13:30", "EMAIL_DELIVERY_SUCCEEDED", "13:30"],
      ["react", "New-time notification visible", "UI_NOTIFICATION_VISIBLE", "13:30"],
    ] as [NodeId, string, string, string, number?][]
  ).map(([node, label, event, token, duration], i) => ({
    id: `poll-${i}`,
    node,
    label,
    event,
    token,
    duration: duration ?? 600,
  })),
};
export const protectionMode: DemoScenario = {
  id: "429-protection",
  title: "429 protection",
  steps: (
    [
      ["scheduler", "Poll last healthy watcher", "SCHEDULER_CYCLE_STARTED", "POLL"],
      ["redis", "Redis coordination", "REDIS_LOCK_ACQUIRED", "LOCK"],
      ["redis", "Provider session gate", "PROVIDER_SESSION_READY", "SESSION", 350],
      ["redis", "Availability cache MISS", "AVAILABILITY_CACHE_MISS", "MISS"],
      ["provider", "POST /occasion-bundles", "PROVIDER_REQUEST_STARTED", "HTTP"],
      ["provider", "429 Too Many Requests", "PROVIDER_REQUEST_FAILED", "HTTP 429", 800],
      ["redis", "Failure classified: blocked / rate limited", "PROVIDER_BLOCKED", "BLOCKED"],
      ["redis", "Group backoff applied · attempt delayed", "GROUP_BACKOFF_APPLIED", "BACKOFF"],
      ["redis", "Cooldown / protection state updated", "PROTECTION_STATE_UPDATED", "COOLDOWN"],
      [
        "redis",
        "No authoritative result · replacement stopped",
        "SNAPSHOT_WRITE_BLOCKED",
        "STOP",
        800,
      ],
      ["snapshot", "Keep last good state · no replacement", "SNAPSHOT_PRESERVED", "PRESERVED", 800],
      ["scheduler", "Scheduler defers retry until later", "RETRY_DEFERRED", "RETRY LATER", 800],
    ] as [NodeId, string, string, string, number?][]
  ).map(([node, label, event, token, duration], i) => ({
    id: `protection-${i}`,
    node,
    label,
    event,
    token,
    duration: duration ?? 600,
  })),
};
export const sessionExpired: DemoScenario = {
  id: "session-expired",
  title: "Session expired",
  steps: (
    [
      ["scheduler", "Poll active watcher", "SCHEDULER_CYCLE_STARTED", "POLL"],
      ["redis", "Distributed coordination", "REDIS_LOCK_ACQUIRED", "LOCK"],
      ["gate", "Provider session-health lookup", "SESSION_HEALTH_CHECK_STARTED", "HEALTH"],
      ["provider", "GET /is-authorizied", "PROVIDER_HEALTH_REQUEST_STARTED", "HTTP"],
      ["gate", "Provider returned unauthorized", "PROVIDER_SESSION_EXPIRED", "EXPIRED", 800],
      ["gate", "Availability request skipped", "AVAILABILITY_SKIPPED", "STOP"],
      [
        "snapshot",
        "Previous snapshot preserved · awaiting reconnect",
        "SNAPSHOT_PRESERVED",
        "PRESERVED",
      ],
      ["react", "Recruiter starts isolated QR attempt", "QR_LOGIN_STARTED", "RECONNECT"],
      ["express", "POST /api/login/qr/start", "QR_ROUTE_STARTED", "POST"],
      ["express", "Authenticated ownership confirmed", "QR_OWNERSHIP_CONFIRMED", "OWNER", 350],
      ["redis", "Temporary user-scoped QR session", "QR_ATTEMPT_CREATED", "TEMP"],
      ["provider", "Trafikverket /begin-authentication", "PROVIDER_AUTH_STARTED", "BEGIN"],
      ["bankid", "Decorative QR 01 · waiting for BankID", "QR_01_SHOWN", "QR 01", 800],
      ["bankid", "Decorative QR 02", "QR_ROTATED", "QR 02", 800],
      ["bankid", "Decorative QR 03", "QR_ROTATED", "QR 03", 800],
      ["bankid", "Simulated BankID completion", "BANKID_COMPLETED", "SUCCESS"],
      ["redis", "Temporary provider cookie jar · names only", "PROVIDER_COOKIE_JAR_READY", "TEMP"],
      [
        "storage",
        "Encrypt isolated session material · AES-256-GCM",
        "PROVIDER_SESSION_ENCRYPTED",
        "ENCRYPT",
      ],
      [
        "storage",
        "Replace durable provider session after success",
        "PROVIDER_COOKIES_REPLACED",
        "REPLACE",
      ],
      [
        "provider",
        "POST /information · provider identity",
        "PROVIDER_IDENTITY_RETURNED",
        "IDENTITY",
      ],
      ["identity", "Compare canonical profile identity · MATCH", "IDENTITY_VERIFIED", "VERIFIED"],
      [
        "redis",
        "Invalidate old provider health cache",
        "SESSION_HEALTH_CACHE_INVALIDATED",
        "INVALIDATE",
      ],
      ["gate", "Provider session health ACTIVE", "PROVIDER_SESSION_ACTIVE", "ACTIVE"],
      [
        "react",
        "Connected · watcher monitoring · snapshot unchanged",
        "RECONNECT_COMPLETE",
        "CONNECTED",
      ],
    ] as [NodeId, string, string, string, number?][]
  ).map(([node, label, event, token, duration], i) => ({
    id: `session-${i}`,
    node,
    label,
    event,
    token,
    duration: duration ?? 600,
    ...(event === "SNAPSHOT_PRESERVED" ? { waitForAction: "reconnect" } : {}),
  })),
};
export const sessionNodes: DemoNode[] = [
  {
    ...nodes.find((n) => n.id === "react")!,
    x: 100,
    y: 65,
    details: [
      "SNABBPROV AUTH · ACTIVE",
      "Short-lived access credential · rotating refresh credential · revocable app session.",
      "Independent from Trafikverket authentication; the app session stays active throughout.",
    ],
  },
  {
    ...nodes.find((n) => n.id === "express")!,
    x: 300,
    y: 65,
  },
  {
    ...nodes.find((n) => n.id === "redis")!,
    x: 500,
    y: 65,
    details: [
      "Temporary auth attempt scoped to the authenticated user.",
      "Reference ID, QR state and temporary cookie jar. No values shown.",
      "Health cache is invalidated after successful reconnect.",
    ],
  },
  {
    id: "gate",
    label: "Provider Session Gate",
    group: "PROVIDER AUTH",
    x: 100,
    y: 210,
    details: [
      "TRAFIKVERKET SESSION",
      "Possible states: ACTIVE · EXPIRED · MISSING · BLOCKED · UNAVAILABLE · UNKNOWN.",
      "In this scenario: UNKNOWN → EXPIRED → ACTIVE.",
      "Expired provider auth skips availability polling; it does not log out the app user.",
    ],
  },
  {
    ...nodes.find((n) => n.id === "provider")!,
    x: 300,
    y: 210,
    details: [
      "Local fixtures for /is-authorizied, /begin-authentication and POST /information.",
      "No /occasion-bundles request is made in this scenario.",
    ],
  },
  {
    id: "bankid",
    label: "BankID (simulated)",
    group: "PROVIDER AUTH",
    x: 500,
    y: 210,
    details: [
      "POST /api/login/qr/start",
      "Begin authentication → rotating decorative QR → completion.",
      "Temporary auth state belongs to the authenticated user. No real BankID service or usable QR code.",
    ],
  },
  {
    id: "storage",
    label: "Encrypted Session Storage",
    group: "POSTGRESQL",
    x: 100,
    y: 355,
    details: [
      "Encrypted provider session material · AES-256-GCM at rest.",
      "LoginValid and FpsExternalIdentity are cookie names only. No values exposed.",
      "Old durable session stays until isolated auth succeeds; only then encrypt and replace.",
      "Encryption is explained, not performed on actual credentials in this local demo.",
    ],
  },
  {
    id: "identity",
    label: "Identity Verification",
    group: "IDENTITY",
    x: 300,
    y: 355,
    details: [
      "SESSION STATE != IDENTITY STATE",
      "An ACTIVE provider session does not itself prove identity.",
      "POST /information → canonical identity comparison → MATCH → VERIFIED.",
      "This scenario ends ACTIVE + VERIFIED. ACTIVE + MISMATCH is another possible modeled state, not implemented here.",
    ],
  },
  {
    ...nodes.find((n) => n.id === "scheduler")!,
    x: 500,
    y: 355,
  },
  {
    ...nodes.find((n) => n.id === "snapshot")!,
    x: 300,
    y: 485,
    details: [
      "Last successful availability: 09:00 · 11:00 · 13:30.",
      "Preserved throughout reconnect. No replacement, notification, or follow-up availability poll.",
    ],
  },
];
export const scenarios = {
  "create-watcher": createWatcher,
  "new-slot-found": newSlotFound,
  "429-protection": protectionMode,
  "session-expired": sessionExpired,
  "edit-during-poll": editDuringPoll,
  "user-scoped-availability": userScopedAvailability,
};
export function hasEvent(index: number, event: string, scenario: DemoScenario = newSlotFound) {
  return scenario.steps.slice(0, index + 1).some((s) => s.event === event);
}
export const pollDetails: Partial<Record<NodeId, string[]>> = {
  snapshot: [
    "Current state and event history are separate concepts.",
    "Previous: 09:00 · 11:00",
    "Current: 09:00 · 11:00 · 13:30",
    "Unchanged: 09:00 · 11:00. Added: 13:30. Removed: none.",
    "Only added times enter the notification path.",
  ],
  postgres: [
    "found_times = current successful snapshot",
    "TRANSACTION: replace current found_times, update watcher count, create notification event.",
    "After commit: 09:00 · 11:00 · 13:30.",
    "This is replacement state, not append-only history of every poll.",
  ],
  outbox: [
    "Notifications are event/delivery state.",
    "NEW_TIME_FOUND payload: 13:30 only.",
    "A durable delivery row is queued separately from discovery.",
  ],
  resend: [
    "Simulated email accepted.",
    "Payload contains only 13:30, never unchanged times.",
    "No email is actually sent.",
  ],
};
export const protectionDetails: Partial<Record<NodeId, string[]>> = {
  provider: [
    "External provider · simulated HTTP 429.",
    "Request was rate-limited / blocked.",
    "Do not treat this as empty availability; no authoritative result was obtained.",
  ],
  snapshot: [
    "Last successful state: 09:00 · 11:00 · 13:30.",
    "Current failed poll: not authoritative.",
    "Decision: preserve previous snapshot. No normalization, filtering or snapshot replacement.",
  ],
  postgres: [
    "DB state stays: 09:00 · 11:00 · 13:30.",
    "No replacement transaction is performed for this failed poll.",
  ],
  redis: [
    "Protection / Resilience",
    "Distributed Redis coordination: group backoff and cooldown state.",
    "Failure recorded → protection state updated → retry delayed.",
    "Repeated/systemic failures can contribute to circuit-breaker protection. One 429 does not necessarily open a global circuit.",
    "Redis stores coordination state; the scheduler owns retry timing. No exact threshold or historical timing is asserted.",
  ],
  scheduler: [
    "Retry scheduled later; no real-world delay needs to elapse in this exhibit.",
    "The scheduler respects shared backoff / cooldown state instead of hammering the provider.",
  ],
  outbox: [
    "NEW_TIME_FOUND not emitted. No notification created.",
    "EMAIL not queued. Provider errors are not user availability events.",
  ],
  resend: ["Inactive throughout this scenario.", "No delivery row exists and no email is sent."],
};
