import type { NodeId, ScenarioId } from "./scenario";

type Lab = {
  title: string;
  concept: string;
  question: string;
  before: string;
  trigger: string;
  result: string;
  invariant?: string;
  normal: string;
  normalNodes: NodeId[];
};

export const labPresentation: Record<ScenarioId, Lab> = {
  "create-watcher": {
    title: "Create watcher",
    concept: "Request lifecycle",
    question: "What has to succeed before monitoring configuration becomes durable?",
    before: "Authenticated owner · no watcher saved",
    trigger: "Submit a valid watcher configuration.",
    result: "Watcher durable · first successful snapshot saved · demo delivery completed",
    normal: "Form → REST → validation / ownership → PostgreSQL → monitoring",
    normalNodes: ["react", "next", "express", "auth", "postgres"],
  },
  "new-slot-found": {
    title: "New slot",
    concept: "State vs event",
    question: "Why doesn’t every poll send every time again?",
    before: "Successful snapshot · 09:00, 11:00",
    trigger: "Provider returns 09:00, 11:00 and 13:30.",
    result: "Full snapshot · 3 times / ADDED · 13:30 only → NEW_TIME_FOUND",
    normal: "Successful result → full snapshot / only added times → notification",
    normalNodes: ["provider", "filter", "snapshot", "postgres", "outbox", "resend"],
  },
  "429-protection": {
    title: "Provider 429",
    concept: "Preserve good state",
    question: "A failed external request is not evidence that zero appointments exist.",
    before: "Snapshot · 09:00, 11:00, 13:30 / provider usable before request",
    trigger: "Trafikverket rate-limits the next availability request: HTTP 429.",
    result: "Snapshot · 3 times PRESERVED / notification · NONE / next check · RETRY LATER",
    invariant: "A failed provider request must not erase the last known-good snapshot.",
    normal: "Provider success → normalize / filter → replace snapshot. A 429 blocks this branch.",
    normalNodes: ["provider", "filter", "snapshot", "postgres", "outbox", "resend"],
  },
  "session-expired": {
    title: "Session expired",
    concept: "Separate auth domains",
    question: "Why can I still use Snabbprov when the Trafikverket session has expired?",
    before: "App ACTIVE · provider expired · identity verified · watcher and snapshot durable",
    trigger: "Next monitoring cycle checks provider session health.",
    result: "App ACTIVE · watcher and snapshot PRESERVED · provider reconnected · monitoring READY",
    normal:
      "Healthy provider session → availability. Expired session → reconnect before monitoring.",
    normalNodes: ["scheduler", "gate", "provider", "filter", "snapshot"],
  },
  "edit-during-poll": {
    title: "Edit during poll",
    concept: "Revision race protection",
    question: "What if the user’s search changes while an old request is still running?",
    before: "Watcher r4 · 08:00–15:00 / poll starts under revision 4",
    trigger: "Save 13:00–18:00 as revision 5 while the old request is in flight.",
    result: "r4 response DISCARDED · r5 baseline established · no false new-time notification",
    invariant:
      "An old response must not overwrite state created under a newer watcher configuration.",
    normal: "Matching revision → commit snapshot. Changed revision → discard, then rebaseline.",
    normalNodes: ["provider", "guard", "filter", "snapshot", "postgres"],
  },
  "user-scoped-availability": {
    title: "User-scoped availability",
    concept: "Safe cache boundaries",
    question: "When is duplicated work actually equivalent?",
    before: "Historical experiment · same visible query / A → 11, B → 0, A → 11",
    trigger: "Compare unsafe global sharing with user / provider-context isolation.",
    result:
      "Cross-user sharing BLOCKED · same safe scope joins one request · CURRENT LOCAL ARCHITECTURE",
    invariant: "Visible query equality alone is not a safe availability-sharing boundary.",
    normal:
      "User + provider context + canonical query + search day → safe same-scope single-flight",
    normalNodes: ["contextA", "cacheA", "singleflight", "provider", "contextB", "cacheB"],
  },
};
