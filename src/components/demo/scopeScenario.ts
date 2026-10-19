import type { DemoNode, DemoScenario, DemoStep, NodeId } from "./scenario";
export type ExperimentUser = "A" | "B";
export const scopeFor = (user: ExperimentUser) => ({
  user,
  providerContext: `context ${user}`,
  canonicalQuery: "Q-42",
  searchDay: "same Swedish search day",
});
export function canShareAvailability(
  a: ReturnType<typeof scopeFor>,
  b: ReturnType<typeof scopeFor>,
) {
  return (
    a.user === b.user &&
    a.providerContext === b.providerContext &&
    a.canonicalQuery === b.canonicalQuery &&
    a.searchDay === b.searchDay
  );
}
const rows: [NodeId, string, string, string][] = [
  [
    "react",
    "Observed development experiment · historical evidence, not live slots",
    "EXPERIMENT_STARTED",
    "A / B / A",
  ],
];
for (const [user, count, round] of [
  ["A", 11, 1],
  ["B", 0, 2],
  ["A", 11, 3],
] as const) {
  const context = user === "A" ? "contextA" : "contextB",
    cache = user === "A" ? "cacheA" : "cacheB";
  rows.push(
    [
      "react",
      `Person ${user}${round === 3 ? " again" : ""} · same visible query Q-42`,
      "USER_CONTEXT_SELECTED",
      `${user} · Q-42`,
    ],
    [
      "express",
      `API · canonical query Q-42 · user ${user}`,
      "CANONICAL_QUERY_SELECTED",
      `${user} · Q-42`,
    ],
    [context, `Use provider context ${user}`, "PROVIDER_CONTEXT_SELECTED", `CONTEXT ${user}`],
  );
  if (!canShareAvailability(scopeFor("A"), scopeFor(user)))
    rows.push([
      "cacheA",
      "A cache NOT ELIGIBLE · user context mismatch",
      "CROSS_USER_REUSE_REJECTED",
      "B ≠ A ✕",
    ]);
  rows.push(
    [context, `Redis coordination · safe scope ${user}`, "SAFE_SCOPE_SELECTED", `SCOPE ${user}`],
    [
      "provider",
      `Historical experiment request · user ${user}${round === 3 ? " again (fresh request, not cache reuse)" : ""}`,
      "PROVIDER_REQUEST_STARTED",
      `${user} REQUEST`,
    ],
    [
      "provider",
      `Provider response · user ${user}`,
      "PROVIDER_REQUEST_SUCCEEDED",
      `${user} RESPONSE`,
    ],
    [
      cache,
      `Normalized observed result · user ${user} · ${count} slots`,
      "AVAILABILITY_RESULT",
      `${user} · ${count} SLOTS`,
    ],
    [
      cache,
      `Illustrative user-scoped result · ${user} / Q-42 · ${count} slots`,
      "SCOPED_RESULT_STORED",
      `${user} SCOPE ✓`,
    ],
  );
}
rows.push(
  [
    "decision",
    "Equivalent visible query does not guarantee equivalent availability",
    "CACHE_HYPOTHESIS_REJECTED",
    "GLOBAL ✕",
  ],
  [
    "decision",
    "Scope by user, provider context, canonical query and Swedish search day",
    "USER_SCOPED_STRATEGY_SHOWN",
    "USER-SCOPED ✓",
  ],
  [
    "singleflight",
    "Same safe scope can share; A and B must use separate requests",
    "SINGLE_FLIGHT_BOUNDARY_SHOWN",
    "SAFE SCOPE ✓",
  ],
  [
    "decision",
    "6 / 6 · architecture decision complete",
    "ARCHITECTURE_DECISION_COMPLETE",
    "COMPLETE ✓",
  ],
);
export const userScopedAvailability: DemoScenario = {
  id: "user-scoped-availability",
  title: "User-scoped availability",
  steps: rows.map(([node, label, event, token], i): DemoStep => ({
    id: `scope-${i}`,
    node,
    label,
    event,
    token,
    duration: 600,
  })),
};
export function experimentState(index: number) {
  const steps = userScopedAvailability.steps.slice(0, index + 1);
  const results = steps.filter((s) => s.event === "AVAILABILITY_RESULT").map((s) => s.token);
  return {
    results,
    a: results.length > 0 ? 11 : null,
    b: results.length > 1 ? 0 : null,
    again: results.length > 2,
    rejected: steps.some((s) => s.event === "CACHE_HYPOTHESIS_REJECTED"),
    scoped: steps.some((s) => s.event === "USER_SCOPED_STRATEGY_SHOWN"),
    complete: steps.some((s) => s.event === "ARCHITECTURE_DECISION_COMPLETE"),
    mismatch: steps.some((s) => s.event === "CROSS_USER_REUSE_REJECTED"),
  };
}
const defs: [NodeId, string, string, string[]][] = [
  [
    "react",
    "Product UI · A / B",
    "VISIBLE QUERY",
    [
      "Same licence B, Driving exam, Gävle, Q-42.",
      "Different provider contexts; no personal identifiers or credential values are displayed.",
    ],
  ],
  [
    "express",
    "API / Canonical query",
    "REQUEST",
    [
      "Canonical visible query Q-42 is equivalent for both users.",
      "Equivalent visible parameters do not establish a safe sharing scope.",
    ],
  ],
  [
    "provider",
    "Trafikverket",
    "SIMULATED",
    [
      "OBSERVED DEVELOPMENT EXPERIMENT: A → 11, B → 0, A → 11.",
      "These historical counts explain an engineering decision. They are not current availability or production traffic logs.",
    ],
  ],
  [
    "contextA",
    "A · Provider / Redis scope",
    "USER A",
    [
      "Provider context A only.",
      "COORDINATION: distributed lock inside the safe scope.",
      "Never borrow another user's authoritative result.",
    ],
  ],
  [
    "singleflight",
    "Single-flight",
    "COORDINATION",
    [
      "Prevent duplicate provider requests inside a safe scope.",
      "Same user + same provider context + same canonical query, within the search-day scope.",
      "A request 1 and A request 2 can share; B needs a separate provider request.",
      "Cross-user sharing is forbidden for correctness.",
    ],
  ],
  [
    "contextB",
    "B · Provider / Redis scope",
    "USER B",
    [
      "Provider context B only.",
      "A cache is NOT ELIGIBLE: USER CONTEXT MISMATCH.",
      "B makes its own provider request and receives the observed result 0.",
    ],
  ],
  [
    "cacheA",
    "A · Availability result",
    "USER-SCOPED CACHE",
    [
      "CURRENT LOCAL IMPLEMENTATION · pending full release verification.",
      "Short-lived normalized availability · TTL ≈ 120 seconds.",
      "Scope: user + provider context + canonical query + Swedish search day.",
      "Does not contain SSN, provider cookies, watcher preferences or bookings.",
      "This is an illustrative architecture state, not a literal Redis inspection.",
    ],
  ],
  [
    "decision",
    "Architecture decision",
    "EVIDENCE",
    [
      "Original hypothesis: equivalent visible search → equivalent provider availability.",
      "Observed development experiment: A → 11, B → 0, A → 11.",
      "Hypothesis rejected. Provider context can change authoritative availability.",
      "Never reuse one user's availability as another user's. Optimize only inside a context proven safe to share.",
    ],
  ],
  [
    "cacheB",
    "B · Availability result",
    "USER-SCOPED CACHE",
    [
      "CURRENT LOCAL IMPLEMENTATION · pending full release verification.",
      "TTL ≈ 120 seconds; scope includes user, provider context, canonical query and Swedish search day.",
      "Contains normalized availability, not SSN, cookies, watcher preferences or bookings.",
      "B's zero result is authoritative for B in the historical experiment; A's 11 must not be substituted.",
    ],
  ],
];
export const scopeNodes: DemoNode[] = defs.map(([id, label, group, details], i) => ({
  id,
  label,
  group,
  details,
  x: 100 + (i % 3) * 200,
  y: 65 + Math.floor(i / 3) * 175,
}));
