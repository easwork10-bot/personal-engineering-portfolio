import type { NodeId } from "./scenario";
// Source audit: Desktop/trafikverket-bevakning, 2026-10-10; registration-source.md.
export interface AccountData {
  firstName: string;
  lastName: string;
  email: string;
}
export const demoAccount: AccountData = {
  firstName: "Demo",
  lastName: "Visitor",
  email: "demo@snabbprov.example",
};
export const journeyRail = [
  "Product",
  "Browser / React",
  "HTTP",
  "Next.js boundary",
  "Express",
  "Application",
  "PostgreSQL",
  "Response",
  "Product state",
];
export interface JourneyStage {
  rail: number;
  node: NodeId;
  title: string;
  transformation: string;
  why: string;
  kind: string;
}
export const accountJourney: JourneyStage[] = [
  {
    rail: 0,
    node: "react",
    title: "Form values",
    transformation: "Fields gather into client data",
    why: "Confirmation stays in the form. Only registration fields cross the boundary.",
    kind: "form",
  },
  {
    rail: 1,
    node: "react",
    title: "Client data",
    transformation: "Form values → application object",
    why: "Only names and fictional email are retained by this demo. The password is always a mask.",
    kind: "object",
  },
  {
    rail: 2,
    node: "react",
    title: "JSON / HTTP",
    transformation: "Application object → JSON request",
    why: "Serialization gives the data a transport representation.",
    kind: "request",
  },
  {
    rail: 3,
    node: "next",
    title: "Next.js rewrite",
    transformation: "/api/:path* → Express /api/:path*",
    why: "The browser keeps a stable API boundary; business logic remains in Express.",
    kind: "request",
  },
  {
    rail: 4,
    node: "express",
    title: "Express receives HTTP",
    transformation: "HTTP body → parsed JSON",
    why: "CORS origin handling, a 100 kB JSON limit and cookie parsing run before the route.",
    kind: "request",
  },
  {
    rail: 4,
    node: "express",
    title: "Request gates",
    transformation: "Global API limiter → createAccountLimiter → allowed",
    why: "Registration allows 5 attempts per 15 minutes per IP, alongside the global API limiter.",
    kind: "gates",
  },
  {
    rail: 4,
    node: "auth",
    title: "Zod / registerSchema",
    transformation: "Untrusted JSON → validated input",
    why: "A strict schema checks fields and normalizes email. Zod is not the SQL-injection defense.",
    kind: "schema",
  },
  {
    rail: 5,
    node: "auth",
    title: "Route → controller → service",
    transformation: "HTTP request → CREATE ACCOUNT command",
    why: "register handles HTTP; registerUserWithSession owns the account transaction.",
    kind: "command",
  },
  {
    rail: 5,
    node: "auth",
    title: "Password transformation",
    transformation: "Masked password → bcrypt (12 rounds) → password_hash",
    why: "Plaintext is never persisted. Hash blocks here are illustrative, not credentials.",
    kind: "hash",
  },
  {
    rail: 6,
    node: "postgres",
    title: "Parameterized persistence",
    transformation: "SQL command + separately bound values",
    why: "Parameters keep application values separate from SQL syntax.",
    kind: "sql",
  },
  {
    rail: 6,
    node: "postgres",
    title: "Account transaction",
    transformation: "0 demo users → INSERT → 1 demo user",
    why: "users, terms_acceptances, verification state and app_sessions commit together. Email remains unverified.",
    kind: "database",
  },
  {
    rail: 7,
    node: "auth",
    title: "Service → controller",
    transformation: "Committed result → cookies + verification email attempt",
    why: "This source creates an app session, access JWT and refresh credential at registration. No credential is exposed here.",
    kind: "result",
  },
  {
    rail: 7,
    node: "express",
    title: "Express response",
    transformation: "Result → HTTP 202 response",
    why: "Duplicate email receives the same public body; the frontend checks its own session before routing.",
    kind: "response",
  },
  {
    rail: 7,
    node: "next",
    title: "Next.js → React",
    transformation: "← HTTP response crosses the frontend boundary",
    why: "CONTINUE is a neutral response, not a user record or password hash.",
    kind: "response",
  },
  {
    rail: 8,
    node: "react",
    title: "Product state",
    transformation: "getSession() → unverified session → Verify email",
    why: "A durable demo account now exists. Email ownership must be verified next.",
    kind: "complete",
  },
];
