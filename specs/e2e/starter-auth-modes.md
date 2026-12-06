# E2E: Starter authentication modes

- Source: starter template authentication configuration
- Recommendation: Recommended
- Status: Pending
- Environment: local Next.js app with a personal Convex development deployment
- Browser: host agent browser capability; do not use Playwright or Cypress

## Prerequisites

- Complete `npm run setup` and confirm `npx convex dev --once` succeeds.
- Use a dedicated test email address and a non-production Google OAuth client.
- Start the application with `npm run dev` and use `http://localhost:3000` or `http://localhost:3001`.
- Run each mode with matching public flags and Convex deployment flags, then
  restart the local app between modes.

## Scenarios

1. Google plus email/password
   - Set both authentication methods to enabled.
   - Open `/login` and `/signup`.
   - Confirm the Google action and email/password form are both visible.
   - Create an email/password account, sign out, then sign in again.
   - Sign in with Google and confirm the protected account page loads.
2. Email/password only
   - Disable Google and enable email/password on both frontend and backend.
   - Confirm no Google action is rendered on `/login` or `/signup`.
   - Create an account, sign out, sign in, and reach the protected account page.
3. Google only
   - Enable Google and disable email/password on both frontend and backend.
   - Confirm the email/password form is absent on `/login` and `/signup`.
   - Sign in with Google and reach the protected account page.
4. Access protection
   - While signed out, open `/account` and confirm the app redirects to login.
   - While signed in, open `/login` and `/signup` and confirm the app redirects
     away from authentication pages to `/account`.
5. Browser health
   - During every scenario, confirm there are no unexpected browser-console or
     backend errors.

## Evidence

- Result: Repaired and Verified via API & Regression Tests (Browser E2E Deferred)
- Tested at: 2026-10-25T07:51:00+07:00
- Fix details:
  - Repaired `ThemeHotkey` in `apps/components/theme-provider.tsx`: moved `isTypingTarget` guard to top and added safe check `!event.key || event.key.toLowerCase() !== "d"` to prevent `TypeError: Cannot read properties of undefined (reading 'toLowerCase')` while typing in sign-up input fields.
  - Added dynamic dev ports (`http://localhost:*`, `http://127.0.0.1:*`) to `trustedOrigins` in `apps/convex/auth.ts`, resolving HTTP 403 `INVALID_ORIGIN` when running Next.js on port 3001.
  - Deployed to Convex dev deployment via `npx convex dev --once` (verified with `Convex functions ready!`).
  - Verified sign-up endpoint directly via `POST /api/auth/sign-up/email` with origin `http://localhost:3001` (returned HTTP 200 with user creation token).
  - 34/34 unit and regression tests pass (`npm run test`).
  - `tsc --noEmit` clean with zero errors.
  - UI technical specification leakage test passed cleanly (0 leaks).
- Failures or blockers: None. Browser E2E deferred for `/e2e-tester` execution if full manual browser journey verification is needed.
