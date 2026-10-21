import { tourStepDuration } from "./tourShared";
import { settingsJourneys, type SettingsAction, type SettingsDraft } from "./settingsJourney";
import { bookingReadJourney, bookingSyncJourney } from "./bookingJourney";
import { monitoringJourney } from "./monitoringJourney";
import { watcherJourney } from "./watcherJourney";
import { bankidJourney } from "./bankidJourney";
import { identityJourney } from "./identityJourney";
import { emailJourney } from "./emailJourney";
import { accountJourney, demoAccount, type AccountData } from "./accountJourney";
import { advanceSteps, type Playback } from "./usePlayback";
import { traceThrough, type DemoStep, type DemoEvent, type NodeId } from "./scenario";
export type TourStage =
  | "account"
  | "emailVerification"
  | "identity"
  | "providerConnection"
  | "providerIdentity"
  | "dashboard"
  | "watcherCreation"
  | "monitoring"
  | "availability"
  | "newTime"
  | "notifications"
  | "bookingSync"
  | "bookings"
  | "settings"
  | "complete";
export type ProductView = TourStage | "overview" | "watchers" | "times";
export interface WatcherConfig {
  licence: string;
  exam: string;
  primary: string;
  additional: string;
  dateFrom: string;
  dateTo: string;
  timeFrom: string;
  timeTo: string;
  weekdays: string[];
  excluded: string;
  minDays: number;
  email: boolean;
  inApp: boolean;
}
export const watcherFixture: WatcherConfig = {
  licence: "B",
  exam: "Driving",
  primary: "Gävle",
  additional: "Bollnäs",
  dateFrom: "2026-11-09",
  dateTo: "2026-11-30",
  timeFrom: "08:00",
  timeTo: "18:00",
  weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  excluded: "",
  minDays: 2,
  email: true,
  inApp: true,
};
export interface Slot {
  location: string;
  date: string;
  time: string;
}
export const tourSlots: Slot[] = [
  { location: "Gävle", date: "2026-11-16", time: "09:00" },
  { location: "Gävle", date: "2026-11-16", time: "11:00" },
  { location: "Bollnäs", date: "2026-11-16", time: "14:30" },
];
export const firstProviderSlots: Slot[] = [
  ...tourSlots,
  { location: "Gävle", date: "2026-11-16", time: "19:30" },
  { location: "Bollnäs", date: "2026-11-16", time: "07:00" },
];
export const addedSlot: Slot = { location: "Gävle", date: "2026-11-16", time: "13:30" };
export function matchingSlots(slots: Slot[], c: WatcherConfig) {
  return (c.licence === "B" && c.exam === "Driving" ? slots : []).filter(
    (s) =>
      [c.primary, c.additional].includes(s.location) &&
      s.date >= c.dateFrom &&
      s.date <= c.dateTo &&
      s.time >= c.timeFrom &&
      s.time <= c.timeTo &&
      !c.excluded
        .split(",")
        .map((x) => x.trim())
        .includes(s.date) &&
      c.weekdays.includes("Mon") &&
      c.minDays <= 9,
  );
}
export interface TourDefinition {
  id: TourStage;
  productView: ProductView;
  availableActions: string[];
  systemSteps: DemoStep[];
  activityContent: { action: string; system: string; why: string };
  finalState: TourStage;
}
type Row = [NodeId, string, string, string?];
function define(
  id: TourStage,
  productView: ProductView,
  action: string,
  why: string,
  finalState: TourStage,
  rows: Row[],
): TourDefinition {
  return {
    id,
    productView,
    availableActions: [action],
    activityContent: { action, system: rows.at(-1)?.[1] ?? action, why },
    finalState,
    systemSteps: rows.map(([node, label, event, token], i) => ({
      id: `tour-${id}-${i}`,
      node,
      label,
      event,
      token: token ?? event.split("_")[0]!,
      duration: tourStepDuration(node),
    })),
  };
}
const read: Row[] = [
  ["react", "Open persisted product state", "PRODUCT_VIEW_OPENED", "READ"],
  ["express", "Authenticated, user-owned read", "OWNERSHIP_CHECKED", "AUTH"],
  [
    "postgres",
    "Read durable state; no provider request on screen open",
    "PRODUCT_STATE_READ",
    "READ",
  ],
  ["react", "Render the saved state", "PRODUCT_VIEW_READY", "READY"],
];
export const tourStages: Record<TourStage, TourDefinition> = {
  account: define(
    "account",
    "account",
    "Create account",
    "Passwords are hashed, never persisted as plaintext. This is a local conceptual simulation.",
    "emailVerification",
    accountJourney.map((stage, i) => [
      stage.node,
      stage.title,
      `ACCOUNT_JOURNEY_${i}`,
      stage.kind.toUpperCase(),
    ]),
  ),
  emailVerification: define(
    "emailVerification",
    "emailVerification",
    "Verify email",
    "One-time verification codes are not stored as plaintext; the demo code is illustrative only.",
    "identity",
    emailJourney.map((stage, i) => [
      stage.node,
      stage.title,
      `EMAIL_VERIFICATION_${i}`,
      stage.kind.toUpperCase(),
    ]),
  ),
  identity: define(
    "identity",
    "identity",
    "Save identity securely",
    "Canonical identity belongs to the user profile, not duplicated across watchers.",
    "providerConnection",
    identityJourney.map((stage, i) => [
      stage.node,
      stage.title,
      `IDENTITY_${i}`,
      stage.kind.toUpperCase(),
    ]),
  ),
  providerConnection: define(
    "providerConnection",
    "providerConnection",
    "Connect with BankID",
    "An isolated temporary authentication attempt does not replace durable provider state until success.",
    "providerIdentity",
    bankidJourney.map((stage, i) => [stage.node, stage.title, `PROVIDER_AUTH_${i}`, stage.kind]),
  ),
  providerIdentity: define(
    "providerIdentity",
    "providerIdentity",
    "Verify provider identity",
    "An active provider session does not automatically mean its identity matches the profile.",
    "dashboard",
    [
      [
        "redis",
        "Temporary cookie jar obtained: LoginValid · FpsExternalIdentity (names only)",
        "PROVIDER_COOKIES_OBTAINED",
        "COOKIES",
      ],
      [
        "storage",
        "Encrypt provider cookies at rest · AES-256-GCM",
        "PROVIDER_SESSION_ENCRYPTED",
        "ENCRYPT",
      ],
      [
        "postgres",
        "Replace durable provider session after successful authentication",
        "PROVIDER_SESSION_SAVED",
        "ACTIVE",
      ],
      [
        "provider",
        "POST /information · obtain provider identity",
        "PROVIDER_IDENTITY_RETURNED",
        "IDENTITY",
      ],
      [
        "identity",
        "Compare provider identity with canonical profile · MATCH",
        "IDENTITY_VERIFIED",
        "VERIFIED",
      ],
      ["redis", "Invalidate old provider health cache", "SESSION_HEALTH_INVALIDATED", "ACTIVE"],
    ],
  ),
  dashboard: define(
    "dashboard",
    "overview",
    "Create watcher",
    "A watcher stores monitoring intent; the browser does not poll the provider directly.",
    "watcherCreation",
    [["react", "Open watcher configuration", "WATCHER_FORM_OPENED", "FORM"]],
  ),
  watcherCreation: define(
    "watcherCreation",
    "watcherCreation",
    "Create watcher",
    "Durable configuration describes what, where, when and how to notify, independently of the browser.",
    "monitoring",
    watcherJourney.map((stage, i) => [stage.node, stage.title, `WATCHER_CREATE_${i}`, stage.kind]),
  ),
  monitoring: define(
    "monitoring",
    "watchers",
    "Simulate next check",
    "The backend schedules active watchers without an open browser; real polling is randomized instead of synchronized.",
    "availability",
    monitoringJourney.map((stage, i) => [stage.node, stage.title, `MONITORING_${i}`, stage.kind]),
  ),
  availability: define(
    "availability",
    "times",
    "Simulate next check",
    "The full successful result becomes current state; only genuinely added times become discovery events.",
    "newTime",
    [
      ["scheduler", "Start the next backend check", "SCHEDULER_CYCLE_STARTED", "POLL"],
      ["redis", "Coordinate the same safe user scope", "REDIS_LOCK_ACQUIRED", "LOCK"],
      ["gate", "Check provider session health", "SESSION_HEALTH_CONFIRMED", "ACTIVE"],
      ["provider", "Read the changed local result fixture", "PROVIDER_REQUEST_SUCCEEDED", "SLOTS"],
      [
        "filter",
        "Normalize and apply the stored watcher preferences",
        "AVAILABILITY_FILTERED",
        "FILTER",
      ],
      ["snapshot", "Compare old and current matching slots", "SNAPSHOT_COMPARISON_STARTED", "DIFF"],
      [
        "postgres",
        "Replace successful snapshot; record only actual additions",
        "SNAPSHOT_REPLACED",
        "COMMIT",
      ],
    ],
  ),
  newTime: define(
    "newTime",
    "times",
    "Deliver demo notification",
    "Discovery is durable state; delivery is a separate side effect with its own retry state.",
    "notifications",
    [
      ["snapshot", "Only the newly added 13:30 slot enters delivery", "NEW_TIME_FOUND", "13:30"],
      ["postgres", "Persist the new-time notification record", "NOTIFICATION_CREATED", "+1"],
      ["outbox", "Queue durable notification delivery", "EMAIL_DELIVERY_QUEUED", "13:30"],
      [
        "resend",
        "Simulate email accepted · no actual email sent",
        "EMAIL_DELIVERY_SUCCEEDED",
        "EMAIL",
      ],
      ["react", "Display the in-app notification", "UI_NOTIFICATION_VISIBLE", "+1"],
    ],
  ),
  notifications: define(
    "notifications",
    "notifications",
    "Open notifications",
    "Delivery history is separate from the current availability snapshot.",
    "notifications",
    read,
  ),
  bookings: define(
    "bookings",
    "bookings",
    "Open bookings",
    "Read durable application state without contacting Trafikverket.",
    "bookings",
    bookingReadJourney.map((x) => [x.node, x.title, x.kind, "READ"]),
  ),
  bookingSync: define(
    "bookingSync",
    "bookings",
    "How is this kept current?",
    "User-level background synchronization preserves the latest successful known state.",
    "bookings",
    bookingSyncJourney.map((x) => [x.node, x.title, x.kind, "SYNC"]),
  ),
  settings: define(
    "settings",
    "settings",
    "Open settings",
    "App session, provider session and identity verification remain separate state rails.",
    "settings",
    read,
  ),
  complete: define(
    "complete",
    "settings",
    "Finish product tour",
    "Monitoring, successful state and delivery remain available in the prototype.",
    "complete",
    [
      [
        "react",
        "Product tour complete · explore the working product state",
        "PRODUCT_TOUR_COMPLETE",
        "COMPLETE",
      ],
    ],
  ),
};
export interface ProductTourState {
  replayOnly: boolean;
  deliveryChannels: { email: boolean; inApp: boolean } | null;
  previousSlots: Slot[];
  settingsAction: SettingsAction;
  settingsDraft: SettingsDraft;
  quietHours: { start: string; end: string } | null;
  signedOut: boolean;
  passwordChanges: number;
  account: AccountData;
  stage: TourStage;
  view: ProductView;
  operation: TourStage | null;
  steps: DemoStep[];
  index: number;
  elapsed: number;
  status: Playback["status"];
  speed: number;
  history: DemoEvent[];
  verifiedEmail: boolean;
  identitySaved: boolean;
  providerConnected: boolean;
  identityVerified: boolean;
  hasWatcher: boolean;
  watcher: WatcherConfig;
  slots: Slot[];
  added: Slot[];
  polls: number;
  notification: boolean;
  deliveryResolved: boolean;
  bookingLoaded: boolean;
  settingsVisited: boolean;
  complete: boolean;
  run: number;
  error: string;
}
export const initialTour: ProductTourState = {
  replayOnly: false,
  deliveryChannels: null,
  previousSlots: [],
  settingsAction: "overview",
  settingsDraft: {},
  quietHours: null,
  signedOut: false,
  passwordChanges: 0,
  account: demoAccount,
  stage: "account",
  view: "account",
  operation: null,
  steps: [],
  index: -1,
  elapsed: 0,
  status: "idle",
  speed: 1,
  history: [],
  verifiedEmail: false,
  identitySaved: false,
  providerConnected: false,
  identityVerified: false,
  hasWatcher: false,
  watcher: watcherFixture,
  slots: [],
  added: [],
  polls: 0,
  notification: false,
  deliveryResolved: false,
  bookingLoaded: false,
  settingsVisited: false,
  complete: false,
  run: 0,
  error: "",
};
export type TourAction =
  | { type: "settingsAction"; action: SettingsAction; draft?: SettingsDraft }
  | { type: "restoreDemo" }
  | { type: "run"; stage: TourStage; watcher?: WatcherConfig; account?: AccountData }
  | {
      type: "navigate";
      view: "overview" | "watchers" | "times" | "notifications" | "bookings" | "settings";
    }
  | { type: "tick"; delta: number }
  | {
      type:
        | "reset"
        | "toggle"
        | "replayAccount"
        | "replayEmail"
        | "replayIdentity"
        | "replayBankid"
        | "replayWatcher"
        | "replayMonitoring"
        | "explainBookingSync"
        | "replayBookings"
        | "replay"
        | "inspectSnapshot";
    }
  | { type: "speed"; value: number }
  | { type: "error"; message: string };
export function tourEvents(s: Pick<ProductTourState, "history" | "index" | "steps">): DemoEvent[] {
  const offset = s.history.length ? s.history.at(-1)!.elapsed + s.history.at(-1)!.step.duration : 0;
  return [
    ...s.history,
    ...traceThrough(s.index, { id: "tour", title: "Tour", steps: s.steps }).map((e) => ({
      ...e,
      elapsed: e.elapsed + offset,
    })),
  ];
}
function start(
  s: ProductTourState,
  stage: TourStage,
  steps = tourStages[stage].systemSteps,
): ProductTourState {
  return {
    ...s,
    history: tourEvents(s),
    replayOnly: false,
    operation: stage,
    steps: steps.map((step) => ({ ...step, id: `${step.id}-run${s.run + 1}` })),
    index: 0,
    elapsed: 0,
    status: "running",
    run: s.run + 1,
    error: "",
  };
}
export function tourReducer(s: ProductTourState, a: TourAction): ProductTourState {
  if (a.type === "inspectSnapshot") {
    if (s.polls < 2 || s.status === "running" || s.status === "paused" || s.signedOut) return s;
    return { ...start(s, "availability"), replayOnly: true };
  }
  if (a.type === "restoreDemo")
    return s.signedOut
      ? {
          ...s,
          history: tourEvents(s),
          signedOut: false,
          operation: null,
          steps: [],
          index: -1,
          status: "idle",
        }
      : s;
  if (a.type === "settingsAction") {
    if (
      s.signedOut ||
      !s.identityVerified ||
      s.view !== "settings" ||
      s.status === "running" ||
      s.status === "paused"
    )
      return s;
    if (a.action === "notifications" && !s.hasWatcher) return s;
    const draft = a.draft ?? {};
    if (
      draft.quietHours &&
      (!/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.quietHours.start) ||
        !/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.quietHours.end) ||
        draft.quietHours.start === draft.quietHours.end)
    )
      return { ...s, error: "Use different valid start and end times." };
    return start(
      { ...s, settingsAction: a.action, settingsDraft: draft },
      "settings",
      settingsJourneys[a.action].map((x, i) => ({
        id: `settings-${a.action}-${i}`,
        node: x.node,
        label: x.title,
        event: x.title,
        token: "SIMULATED",
        duration: tourStepDuration(x.node),
      })),
    );
  }
  const replayActions: Record<string, TourStage[]> = {
    replay: s.operation ? [s.operation] : [],
    replayBookings: ["bookings", "bookingSync"],
    replayMonitoring: ["monitoring"],
    replayWatcher: ["watcherCreation"],
    replayBankid: ["providerConnection"],
    replayIdentity: ["identity"],
    replayEmail: ["emailVerification"],
    replayAccount: ["account"],
  };
  if (a.type in replayActions) {
    if (!s.operation || s.signedOut || !replayActions[a.type]!.includes(s.operation)) return s;
    return {
      ...start(s, s.operation, s.steps),
      replayOnly: s.replayOnly || s.status === "complete",
    };
  }
  if (a.type === "explainBookingSync") {
    if (
      !s.identityVerified ||
      !s.bookingLoaded ||
      s.view !== "bookings" ||
      s.status === "running" ||
      s.status === "paused"
    )
      return s;
    return start(s, "bookingSync");
  }
  if (a.type === "reset") return { ...initialTour, run: s.run + 1 };
  if (a.type === "error") return { ...s, error: a.message };
  if (a.type === "speed") return [0.75, 1, 1.5].includes(a.value) ? { ...s, speed: a.value } : s;
  if (a.type === "toggle")
    return {
      ...s,
      status: s.status === "running" ? "paused" : s.status === "paused" ? "running" : s.status,
    };
  if (a.type === "tick") {
    if (s.status !== "running") return s;
    const next = { ...s, ...advanceSteps(s, s.steps, a.delta) };
    if (next.status !== "complete" || !s.operation || s.replayOnly) return next;
    const op = s.operation;
    if (op === "account") return { ...next, stage: "emailVerification", view: "emailVerification" };
    if (op === "emailVerification")
      return { ...next, verifiedEmail: true, stage: "identity", view: "identity" };
    if (op === "identity")
      return {
        ...next,
        identitySaved: true,
        stage: "providerConnection",
        view: "providerConnection",
      };
    if (op === "providerConnection")
      return {
        ...next,
        providerConnected: true,
        identityVerified: true,
        stage: "dashboard",
        view: "providerIdentity",
      };
    if (op === "providerIdentity")
      return {
        ...next,
        providerConnected: true,
        identityVerified: true,
        stage: s.hasWatcher ? "monitoring" : "dashboard",
        view: "overview",
      };
    if (op === "dashboard") return { ...next, stage: "watcherCreation", view: "watcherCreation" };
    if (op === "watcherCreation")
      return { ...next, hasWatcher: true, stage: "monitoring", view: "watchers" };
    if (op === "monitoring")
      return {
        ...next,
        slots: matchingSlots(firstProviderSlots, s.watcher),
        polls: 1,
        stage: "availability",
        view: "watchers",
      };
    if (op === "availability") {
      const slots = matchingSlots([...tourSlots, addedSlot], s.watcher);
      return {
        ...next,
        slots,
        previousSlots: s.slots,
        added: slots.filter(
          (slot) =>
            !s.slots.some(
              (old) =>
                old.time === slot.time && old.date === slot.date && old.location === slot.location,
            ),
        ),
        polls: 2,
        stage: "newTime",
        view: "times",
      };
    }
    if (op === "newTime")
      return {
        ...next,
        notification: s.added.length > 0,
        deliveryResolved: true,
        deliveryChannels: { email: s.watcher.email, inApp: s.watcher.inApp },
        stage: "notifications",
        view: "notifications",
      };
    if (op === "bookings") return { ...next, bookingLoaded: true };
    if (op === "settings")
      return {
        ...next,
        settingsVisited: true,
        account:
          s.settingsAction === "profile"
            ? {
                ...s.account,
                firstName: s.settingsDraft.firstName ?? s.account.firstName,
                lastName: s.settingsDraft.lastName ?? s.account.lastName,
              }
            : s.account,
        watcher:
          s.settingsAction === "notifications"
            ? {
                ...s.watcher,
                email: s.settingsDraft.email ?? s.watcher.email,
                inApp: s.settingsDraft.inApp ?? s.watcher.inApp,
              }
            : s.watcher,
        quietHours:
          s.settingsAction === "notifications"
            ? (s.settingsDraft.quietHours ?? null)
            : s.quietHours,
        signedOut: s.settingsAction === "logout",
        passwordChanges: s.passwordChanges + (s.settingsAction === "password" ? 1 : 0),
      };
    if (op === "complete") return { ...next, complete: true, stage: "complete" };
    return next;
  }
  if (s.status === "running" || s.status === "paused") return s;
  if (a.type === "navigate") {
    if (!s.identityVerified || s.signedOut) return s;
    if (a.view === "settings")
      return tourReducer(
        { ...s, view: "settings" },
        { type: "settingsAction", action: "overview" },
      );
    // Opening the dashboard preserves the completed setup journey.
    if (a.view === "overview") return { ...s, view: a.view };
    const op = a.view === "bookings" ? "bookings" : "notifications";
    const steps =
      a.view === "bookings"
        ? tourStages.bookings.systemSteps
        : read.map(([node, label, event, token], i) => ({
            id: `read-${a.view}-${i}`,
            node,
            label,
            event,
            token: token ?? "READ",
            duration: 400,
          }));
    return start({ ...s, view: a.view }, op, steps);
  }
  if (a.type === "run") {
    if (s.signedOut) return s;
    const stage = a.stage;
    if (stage === "monitoring" && !s.hasWatcher) return s;
    if (
      stage === "complete" &&
      !(s.polls === 2 && s.deliveryResolved && s.bookingLoaded && s.settingsVisited)
    )
      return s;
    if (
      stage !== s.stage &&
      !(stage === "dashboard" && s.identityVerified && !s.hasWatcher) &&
      !(stage === "providerConnection" && s.identityVerified) &&
      stage !== "complete"
    )
      return s;
    const base = a.watcher
      ? { ...s, watcher: { ...a.watcher } }
      : a.account && stage === "account"
        ? {
            ...s,
            account: {
              firstName: a.account.firstName,
              lastName: a.account.lastName,
              email: a.account.email,
            },
          }
        : s;
    if (stage === "newTime" && s.added.length === 0) {
      return start(
        { ...s, stage: "notifications", view: "notifications", deliveryResolved: true },
        "notifications",
        [
          {
            id: `no-added-${s.run}`,
            node: "snapshot",
            label: "No added matching slots · no notification generated",
            event: "NO_ADDED_TIMES",
            token: "NO EVENT",
            duration: 550,
          },
        ],
      );
    }
    const steps =
      stage === "newTime"
        ? tourStages.newTime.systemSteps.filter(
            (step) => s.watcher.email || !["outbox", "resend"].includes(step.node),
          )
        : tourStages[stage].systemSteps;
    return start(base, stage, steps);
  }
  return s;
}
