# Registration source audit

Inspected the local Snabbprov implementation at `C:/Users/Kickfooter/Desktop/trafikverket-bevakning` on 2026-10-10. This portfolio simulates the new-account success branch; it does not call that application.

- `frontend/src/app/register/page.tsx`: POST `/api/auth/register`; firstName, lastName, email, password, acceptTerms, termsVersion. Confirmation remains client-side. After success, getSession determines routing to verify-email or the neutral login continuation.
- `frontend/next.config.ts`: `/api/:path*` rewrites to `${backendUrl}/api/:path*`.
- `backend/src/server.js`: CORS origin handling, express.json (100kb), cookie parser and global API limiter precede auth routes.
- `backend/src/routes/authRoutes.js`: createAccountLimiter, validateBody(registerSchema), register.
- `backend/src/validation/schemas.js`: strict Zod object; normalized names/email, password minimum 8, accepted terms, current literal terms version.
- `backend/src/middleware/rateLimiter.js`: registration 5 attempts per 15 minutes per IP; global API 600 per 15 minutes.
- `backend/src/services/authService.js`: registerUserWithSession hashes with bcrypt 12; transaction inserts users with separately bound values, terms acceptance, verification state, and app session; commits or rolls back.
- `backend/src/services/appSessionService.js`: app_sessions, access token signing and opaque refresh credential (stored as a hash).
- `backend/src/controllers/authController.js`: sets app-auth cookies, attempts verification email, returns 202 and `ok({registration:{next:"CONTINUE"}})`. Duplicate addresses deliberately return the same public contract. This response alone is not proof of a new account.
- `backend/src/utils/response.js`: success wrapper `{success:true,data}`.

No invented 201 response, generic middleware chain, database columns, or claim that registration omits authentication. Actual source does create an unverified app session; email ownership is still pending. All displayed passwords/hashes/cookies are placeholders. Other tour stages are unchanged.

## Verify Email source audit

Verified in the same source checkout on 2026-10-10:

- `authRoutes.js`: POST `/api/auth/email-verification/confirm`; requireAuth, emailVerificationLimiter, validateBody(registrationEmailVerificationSchema), confirmRegistrationEmail. Body contains only code; account comes from req.user.userId.
- `schemas.js`: code is a trimmed string matching exactly six digits.
- `rateLimiter.js`: emailVerificationLimiter uses a user-based key, 5 requests per 15 minutes. Shared with resend; global API limiter also applies.
- `accountService.js`: createVerification stores bcrypt hash (12 rounds) and a 15-minute expiry in account_verifications. Confirmation locks the newest unused, unexpired registration_email row with FOR UPDATE; bcrypt.compare checks submittedCode against code_hash. On success, used_at and users.email_verified_at are set in the same transaction. Failure rolls back.
- `authController.js`: successful confirmation returns HTTP 200, `{success:true,data:{email,emailVerified:true}}`; invalid/expired code returns 400.
- Resend source was inspected but no optional resend interaction was added. It locks the account, invalidates pending codes, issues a new hashed code and calls sendEmail, protected by the shared limiter. No separate timed cooldown was inferred.

The simulation uses 123456 only as explicitly fictional input; overview packets mask it and reducer/trace never retain it. Identity is revealed but is not submitted automatically.

## Identity source audit

Inspected `backend/src/api/userRoutes.js`, `controllers/userProfileController.js`, `services/userProfileService.js`, `utils/ssn.js`, `utils/cryptoSSN.js`, `services/identityVerificationService.js`, and frontend `lib/api/account.ts` and `app/onboarding/page.tsx`.

PUT /api/user/profile with {ssn}; requireAuth, global API middleware, no route-specific Zod schema. normalizeAndValidateSSN removes spaces/hyphens, accepts 10/12 digits, normalizes to 12, checks month/day ranges only (no checksum/full calendar validation). Demo deliberately restricts to a fixed fictional 12-digit input, never retained in state/trace.

encryptSSN uses AES-256-GCM with configured SSN_SECRET. No secret values were read. users.ssn_encrypted is written via bound SQL parameters; public response only exposes has_ssn alongside public profile fields. Every SSN write resets trafikverket_identity_verified=false, trafikverket_identity_verified_at=NULL, trafikverket_identity_last_error=SSN_CHANGED; downstream availability/bookings state is invalidated.

Difference from brief: updateProfile attempts immediate provider verification after saving. The first-onboarding missing-session branch returns identity_verification=session_required. Existing active sessions may yield verified/mismatch/unavailable. This demo illustrates only missing-session; no BankID starts. HTTP 200 success wrapper, safe profile fields. No partial SSN is returned. Encryption is conceptual blocks, never actual ciphertext.

## BankID source audit

Read loginRoutes.js, loginController.js, temporaryStore.js, trafikverketSessionService.js, cookieStore.js, cryptoCookies.js and identityVerificationService.js in the same local source checkout.

POST /api/login/qr/start uses requireAuth, requireVerifiedEmail, blockIfSessionActive and qrStartLimiter. Provider POST /begin-authentication returns QR material. Only then does the controller store userId, flow, cookieJar and timestamps in temporaryStore (Redis; optional memory fallback). Owned image/status endpoints enforce ownership. GET /api/login/qr/:sessionId/status polls provider POST /check-authentication-status-qr, merges cookies and updates QR material from the provider. Three visual cycles are illustrative, not production timing.

Success is LoginValid plus FpsExternalIdentity cookies OR provider data===true. replaceTrafikverketSessionCookies calls encrypted cookies-table UPSERT and invalidates health/availability caches. cryptoCookies uses AES-256-GCM. Old durable cookies survive failed relogin attempts; completed temporary auth state is deleted.

The controller automatically calls POST /information with the durable session and compares normalized provider identity with controlled decrypted profile identity. Only verification boolean/timestamp/error metadata is persisted. Matched response is HTTP 200 {status:"success",identityMismatch:false}. Source additionally schedules a nonblocking booking sync, intentionally outside this journey's scope. No raw values, real QR, secrets or provider requests are used in the demo.

## Watcher creation source audit

Read watcherRoutes.js, watcherController.js, watcherService.js, schemas.js, availabilityMatcher.js, db/schema.sql, frontend NewWatcherForm.tsx and api/traffic.ts.

POST /api/watchers: requireAuth, requireVerifiedEmail, requireTrafikverketSession, watcherLimiter, validateBody(createWatcherSchema). Owner comes from req.user.userId. Body fields: licenceId, examinationTypeId, cityid, optional email, availability, searchParams, notificationPreferences, request-only allowOverlap. Additional locations live in searchParams.nearbyLocationIds. Real form loads adaptive /api/traffic/watcher-form-data; controller validates against live search-information, including provider search combinations/hindrances. This demo uses labelled B/Driving fixtures and symbolic provider IDs rather than inventing live IDs.

Availability normalizes dateRanges {from,to}, timeWindows {start,end}, weekdays, excludedDates, minimumDaysAhead. Zod checks base shape; separate controller/domain validation checks rules. Profile supplies canonical identity and default notification email. First watcher has no conflict; identical searches return 409 WATCHER_DUPLICATE, partial overlap requires allowOverlap or returns WATCHER_OVERLAP.

Parameterized CTE inserts watchers plus watcher_effectiveness in one statement. Schema defaults: is_active=true, snapshot_revision=0, snapshot_rebaseline_pending=false, times_found=0. Response 200 {success:true,data:public watcher}. No scheduler or polling action runs during the demo's creation journey. Existing next-check action remains user-triggered.

## First background check source audit

Inspected automation/watcher/index.js, scheduler.js, groupWatchers.js, worker.js, automation/keepAlive.js, services/providerAvailabilityService.js, timesService.js, watcherService.js, utils/providerAvailability.js, availabilityMatcher.js, foundTimesRoutes.js and frontend api/foundTimes.ts.

Backend runtime loop loads active watchers and randomizes next cycle 10–18 minutes. Group key includes user ID and canonical query family; group Redis lock loser skips. keepAlive forces fresh health (forceLive:true), rather than reusing the dashboard's five-minute cache. Availability uses user+context epoch+query-scoped cache and separate single-flight: miss owner fetches; waiters reuse or defer. Labelled current local architecture; deployment/release verification is not asserted.

POST /occasion-bundles loops searched-month passes; failed calls throw and empty bundles stop pagination. Source defaults missing bundles to an empty list, so no extra strict response-schema guarantee is claimed. Provider occasions map to canonical slots and normalizeCanonicalSlots deduplicates by slotKey. matchesAvailability applies watcher rules. Fixtures include broad 07:00/19:30 times; displayed filtering and stored result use the same helper.

recordFoundTimes checks watcher revision under row lock, replaces found_times, updates last_successful_check_at and times_found, then commits. Important difference: new watcher rebaseline=false means first results may be additions and trigger notifications. The demo explicitly isolates first snapshot persistence and omits delivery per request; it does not claim the source always silently baselines. Product separately reads authenticated GET /api/found-times. No live polling or network calls are introduced.

## Current bookings source audit (2026-10-10)

- `frontend/src/lib/api/traffic.ts`: GET `/api/traffic/current-bookings`.
- `backend/src/routes/trafficRoutes.js` and `controllers/currentBookingsController.js`: requireAuth, dashboardReadLimiter, stored profile/verified-identity gates; getCurrentBookingsSnapshot(userId). No provider call.
- `services/currentBookingsSnapshotService.js`: user-scoped current_bookings and current_booking_sync_state; 30-minute due interval, absent/invalidated successful snapshot also due. Atomic replacement deletes/inserts user rows, increments revision, updates successful sync metadata. Failure updates metadata without deleting rows; explicitly invalidated contexts are a separate visibility case.
- `services/currentBookingsSyncService.js`: verified profile and ACTIVE session health, cooldown/due checks, 90-second user lock, recheck, provider read, normalize, replace; release lock. Cached health may be reused. Scheduler performs user maintenance after watcher groups; successful login can bootstrap a due sync.
- `services/currentBookingsService.js`: POST `/examinations`, text/plain body literal `null`; confirmedExaminations array required. Normalizer validates/deduplicates IDs, prefers duration.start with explicit offset, maps limited public fields and optional location metadata.
- Tour opens only the persisted read. Explicit optional explainer illustrates backend work, never real network traffic. Fictional booking and three-watcher grouping are clearly labeled. Failure principle is comparison copy, not a simulated destructive operation.

## Settings source audit (2026-10-12)

- `api/userRoutes.js`, `controllers/userProfileController.js`, `services/userProfileService.js`: GET/PUT `/api/user/profile`; editable first_name, last_name, notification_email, phone_number, ssn. This tour edits names only. Public response exposes has_ssn, never encrypted identity. SSN writes reset verification and invalidate booking/availability context, then immediately attempt identity verification.
- `routes/accountRoutes.js`, `controllers/accountController.js`, `services/accountService.js`: login/notification email changes use current-password + request/confirm code flows. Password change requires current/new password (minimum 8), bcrypt, transaction revokes all old app sessions and creates a fresh session; security notice best-effort. Session revocation and self-deletion exist. Deletion requires current password and RADERA; protects last admin. Destructive controls remain explanatory except explicit demo sign-out.
- `config/appAuth.js`, `utils/jwt.js`, `services/appSessionService.js`: 20-minute access JWT tied to revocable app_sessions; opaque 32-byte refresh credential stored SHA-256, atomically rotated with fixed 30-day expiry; HttpOnly cookies. `frontend/src/lib/api.ts` shares refreshInFlight. POST `/api/auth/refresh`; POST `/api/auth/logout` revokes current refresh-backed session then clears app cookies.
- `routes/watcherRoutes.js`, `validation/schemas.js`, `controllers/watcherController.js`, `services/watcherService.js`, `utils/notificationPreferences.js`: PUT `/api/watchers/:id`, owner-scoped watcher preferences {email,inApp,quietHours}. Persisted in watchers.notification_preferences. Distinct valid HH:mm quiet-hour endpoints, Europe/Stockholm; email delivery deferred. This is not a global account toggle; existing delivery history stays unchanged.
- `routes/trafficRoutes.js`, `services/trafikverketSessionService.js`: GET `/api/traffic/session-status`; ACTIVE/EXPIRED/MISSING/BLOCKED/UNAVAILABLE/UNKNOWN. Unavailability does not mean expiry; identity mismatch is independent.
- `middleware/sessionGate.js`: healthy ACTIVE blocks QR auth unless temporary qr:relogin-authorized flag explicitly permits replacement. Settings labels reconnect as an authorized replacement explainer. Reuses existing BankID packet content and selected stages; old durable provider state preserved until successful replacement. No real tokens, SSN, passwords, hashes or codes are collected/displayed by Settings.
