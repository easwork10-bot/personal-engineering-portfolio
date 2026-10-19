export const bookingFixture = {
  exam: "Driving test / B",
  location: "Gävle",
  dateLabel: "24 November 2026",
  time: "10:15",
  startsAt: "2026-11-24T10:15:00+01:00",
} as const;
export function tourStepDuration(node: string) {
  return ["react", "next", "express"].includes(node) ? 650 : 1050;
}
