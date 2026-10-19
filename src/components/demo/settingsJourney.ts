import type { JourneyStage } from "./accountJourney";
import { bankidJourney } from "./bankidJourney";
export type SettingsAction =
  | "overview"
  | "profile"
  | "session"
  | "refresh"
  | "password"
  | "notifications"
  | "reconnect"
  | "logout";
export interface SettingsDraft {
  firstName?: string;
  lastName?: string;
  email?: boolean;
  inApp?: boolean;
  quietHours?: { start: string; end: string } | null;
}
const step = (
  node: JourneyStage["node"],
  title: string,
  transformation: string,
  why: string,
  kind = "detail",
): JourneyStage => ({ rail: 0, node, title, transformation, why, kind });
const journey = (rows: JourneyStage[]) => rows.map((s, i) => ({ ...s, rail: i }));
export const settingsJourneys: Record<SettingsAction, JourneyStage[]> = {
  overview: journey([
    step(
      "react",
      "Settings",
      "Inspect the state already introduced",
      "All values and actions are local simulation.",
    ),
    step(
      "express",
      "GET /api/user/profile",
      "Authenticated app session → public profile",
      "Encrypted identity and password material are never returned.",
    ),
    step(
      "postgres",
      "Saved configuration",
      "User profile + watcher preferences",
      "Channel preferences belong to individual watchers.",
    ),
    step(
      "react",
      "Settings ready",
      "Choose a section",
      "Details run only when requested; nothing contacts a real service.",
    ),
  ]),
  profile: journey([
    step(
      "react",
      "Profile update",
      "Names → structured request",
      "Demo profile fields only. Login email changes require a separate verified flow.",
      "profile",
    ),
    step(
      "express",
      "PUT /api/user/profile",
      "requireAuth → allowed profile fields",
      "first_name and last_name are supported fields.",
      "profile",
    ),
    step(
      "postgres",
      "Update user profile",
      "Authenticated user → parameterized UPDATE",
      "No identity change is included in this request.",
    ),
    step(
      "react",
      "Profile saved",
      "Public response → current product state",
      "The saved names remain available across Settings tabs.",
    ),
  ]),
  session: journey([
    step(
      "react",
      "App session model",
      "HttpOnly cookie → access JWT",
      "Access lifetime: 20 minutes. No credential values are displayed.",
    ),
    step(
      "express",
      "Revocable authentication",
      "Access JWT → session id → app_sessions",
      "Authentication checks the durable session is active and unexpired.",
    ),
    step(
      "postgres",
      "Refresh credential model",
      "Opaque refresh credential → SHA-256 at rest",
      "Rotation atomically replaces the stored hash. Absolute session lifetime: 30 days, not extended on refresh.",
    ),
    step(
      "react",
      "Independent security states",
      "App session ≠ provider session ≠ identity",
      "Revoking app access does not delete Trafikverket session data.",
    ),
  ]),
  refresh: journey([
    step(
      "react",
      "Simulated access expiry",
      "API requests A / B / C → one refresh operation",
      "The frontend shares refreshInFlight; concurrent requests await the same refresh.",
    ),
    step(
      "express",
      "POST /api/auth/refresh",
      "Refresh credential → validation",
      "Credentials stay in HttpOnly cookies; no values enter this visualization.",
    ),
    step(
      "postgres",
      "Atomic refresh rotation",
      "Consume old credential → replace stored hash",
      "Revoked or expired sessions fail validation. The original expiry stays fixed.",
    ),
    step(
      "react",
      "Request continues",
      "New access credential + rotated refresh credential",
      "Successful requests retry. Provider connection and identity are unchanged.",
    ),
  ]),
  password: journey([
    step(
      "react",
      "Change password · demo",
      "Current password + new password → protected request",
      "Fixed conceptual inputs only; no password is collected or displayed.",
    ),
    step(
      "express",
      "POST /api/account/change-password",
      "Current-password verification → bcrypt new password",
      "The source requires both inputs and at least eight characters for the new password.",
    ),
    step(
      "postgres",
      "Replace app sessions",
      "Persist new password → revoke all prior sessions → create new session",
      "These changes commit atomically. Hashes and credentials remain hidden.",
    ),
    step(
      "react",
      "Password change completed",
      "Fresh app cookies → this browser stays signed in",
      "A security email is best-effort in the source; this demo sends nothing.",
    ),
  ]),
  notifications: journey([
    step(
      "react",
      "Watcher notification preferences",
      "Channel controls → notificationPreferences",
      "This modifies the selected demo watcher, not a global account switch.",
      "preferences",
    ),
    step(
      "express",
      "PUT /api/watchers/:id",
      "Authentication + ownership + Zod validation",
      "Email and inApp are booleans; quiet hours use distinct HH:mm start/end values.",
      "preferences",
    ),
    step(
      "postgres",
      "Persist watcher preferences",
      "watchers.notification_preferences → durable channel eligibility",
      "Europe/Stockholm quiet hours defer email delivery. Discovery and delivery remain separate.",
    ),
    step(
      "react",
      "Preferences saved",
      "Response → updated controls",
      "An earlier delivered notification stays delivered; preference changes do not rewrite delivery history.",
    ),
  ]),
  reconnect: journey([
    step(
      "gate",
      "Approved replacement · simulation",
      "Healthy session normally blocks QR login",
      "This shortened explainer assumes an authorized mismatch/identity-change replacement. Old durable state stays intact while a new attempt runs.",
    ),
    ...["attempt", "QR 03", "encrypt", "persist", "compare", "complete"].map((kind) =>
      bankidJourney.find((s) => s.kind === kind)!,
    ),
  ]),
  logout: journey([
    step(
      "react",
      "Confirmed demo sign out",
      "Explicit confirmation → app logout",
      "This affects the simulated app session only.",
    ),
    step(
      "express",
      "POST /api/auth/logout",
      "Refresh credential identifies the current app session",
      "No credential value is displayed.",
    ),
    step(
      "postgres",
      "Revoke current app session",
      "app_sessions.revoked_at → set",
      "Provider session data is not deleted.",
    ),
    step(
      "react",
      "Cookies cleared",
      "Authenticated product view → signed out",
      "Restore the demo to continue exploring; no real account was affected.",
    ),
  ]),
};
