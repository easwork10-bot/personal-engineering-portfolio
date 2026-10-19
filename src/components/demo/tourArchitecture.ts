import { tourStages } from "./productTourState";
import { architectureLinks } from "./demoPresentation";
import { architectureNodes } from "./demoPresentation";
export const productTourNodes = architectureNodes.map((n) => {
  if (n.id === "storage")
    return {
      ...n,
      label: "Encryption / Storage",
      details: [
        "AES-256-GCM conceptually protects profile identity and provider session material at rest.",
        "Canonical identity belongs to the profile, not each watcher.",
        "This demo animates encryption boundaries; it retains no actual credentials or encrypted secrets.",
      ],
    };
  if (n.id === "filter")
    return {
      ...n,
      label: "Normalize / Filter",
      details: [
        "Convert provider slots into a canonical model, then apply watcher-specific constraints.",
        "Provider response shape and user preferences are separate responsibilities.",
      ],
    };
  if (n.id === "snapshot")
    return {
      ...n,
      details: [
        "The current successful result replaces found_times.",
        "Only genuinely added matching slots become discovery events; failed reads must not erase the last snapshot.",
      ],
    };
  if (n.id === "auth")
    return {
      ...n,
      details: [
        "Validate input, authenticated ownership and verification state.",
        "Passwords are hashed; one-time verification codes are not stored as plaintext.",
        "The portfolio uses local fixtures. No sign-up, password hashing or live verification service is invoked.",
      ],
    };
  if (n.id === "postgres")
    return {
      ...n,
      details: [
        "Persist users, watcher configuration, successful snapshots and separate delivery state.",
        "The browser can close while backend monitoring continues.",
        "Product screen reads use stored user-owned data.",
      ],
    };
  return n;
});

export const productTourLinks = [
  ...new Map(
    [
      ...architectureLinks,
      ...Object.values(tourStages).flatMap((stage) =>
        stage.systemSteps.flatMap((step, i) => {
          const from = stage.systemSteps[i - 1]?.node;
          return from && from !== step.node ? [{ from, to: step.node }] : [];
        }),
      ),
    ].map((edge) => [`${edge.from}-${edge.to}`, edge]),
  ).values(),
];
