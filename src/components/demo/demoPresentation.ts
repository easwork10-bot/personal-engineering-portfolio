import {
  nodes,
  sessionNodes,
  scenarios,
  type DemoNode,
  type NodeId,
  type ScenarioId,
} from "./scenario";
import { editNodes } from "./editScenario";
import { scopeNodes } from "./scopeScenario";
export const lessons: Record<ScenarioId, { what: string; why: string; action: string }> = {
  "create-watcher": {
    what: "Create a watcher and follow its first successful polling cycle.",
    why: "Authentication, persistence and delivery each have a clear responsibility.",
    action: "Create watcher",
  },
  "new-slot-found": {
    what: "Compare a new provider result with the previous successful snapshot.",
    why: "Only genuinely added times create notifications.",
    action: "Run next poll",
  },
  "429-protection": {
    what: "A provider request is rate-limited and the system enters protection mode.",
    why: "A failed request must never erase last known-good availability.",
    action: "Run next poll",
  },
  "session-expired": {
    what: "Reconnect an expired provider session with simulated BankID.",
    why: "App authentication, provider authentication and identity are separate states.",
    action: "Run poll",
  },
  "edit-during-poll": {
    what: "Edit a watcher while its old provider request remains in flight.",
    why: "Revision checks discard stale results; a changed search gets a new baseline.",
    action: "Start poll",
  },
  "user-scoped-availability": {
    what: "Replay the historical A → 11, B → 0, A → 11 experiment.",
    why: "Equivalent visible searches do not make cross-user availability safe to share.",
    action: "Run experiment",
  },
};
const geography: NodeId[] = [
  "react",
  "next",
  "express",
  "auth",
  "scheduler",
  "redis",
  "gate",
  "provider",
  "postgres",
  "snapshot",
  "outbox",
  "resend",
  "bankid",
  "storage",
  "identity",
  "guard",
  "filter",
  "baseline",
  "singleflight",
  "decision",
  "contextA",
  "cacheA",
  "contextB",
  "cacheB",
];
export function stableNodes(source: DemoNode[]) {
  return source.map((n) => {
    const i = geography.indexOf(n.id);
    return { ...n, x: 100 + (i % 4) * 200, y: 65 + Math.floor(i / 4) * 130 };
  });
}
export const architectureNodes = stableNodes([
  ...new Map(
    [...scopeNodes, ...editNodes, ...sessionNodes, ...nodes].map((n) => [n.id, n]),
  ).values(),
]);
export const architectureLinks = [
  ...new Map(
    Object.values(scenarios)
      .flatMap((s) =>
        s.steps.flatMap((step, i) => {
          const from = s.steps[i - 1]?.node;
          return from && from !== step.node ? [{ from, to: step.node }] : [];
        }),
      )
      .map((e) => [`${e.from}-${e.to}`, e]),
  ).values(),
];
