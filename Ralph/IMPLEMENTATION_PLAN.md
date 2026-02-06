# Implementation Plan

## Status

**Last Updated**: 2026-02-06 (Task 1 fully complete)
**Current Phase**: Implementation — Task 2 next
**Version Tag**: v0.3.0

---

## Gap Analysis Summary

The codebase has a bootstrap skeleton (Next.js 15 App Router, TypeScript, Supabase client stubs, health route, smoke test) but **zero feature implementation**. All 6 spec topics are fully pending. Additionally, the Supabase client setup needs correction for proper SSR auth (currently uses basic `createClient` instead of `@supabase/ssr`).

### Discovered Defects

| ID | Defect | Impact | Resolution |
|----|--------|--------|------------|
| D1 | Supabase client uses `createClient` from `@supabase/supabase-js` instead of `@supabase/ssr` helpers | Auth sessions won't persist across server/client boundary in App Router | Replace with `@supabase/ssr` `createBrowserClient` / `createServerClient` during Task 2 |
| D2 | No middleware.ts for auth session refresh | Supabase auth tokens expire without refresh, breaking authenticated routes | Add Next.js middleware with Supabase session refresh during Task 2 |
| D3 | `lang="pt-BR"` is hardcoded in layout.tsx | Blocks localization (language must be dynamic) | Fix during Task 9 (Localization) |
| D4 | Baseline dependencies were previously missing | Tooling commands unavailable in early setup | Resolved: dependencies installed and baseline validations now pass |
| D5 | No git remote configured | Cannot push or deploy | Resolve before deployment task |

### Risk Register

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| RLS misconfiguration leaks data between users | M | H | Write RLS policy tests as part of Task 2 |
| OpenAI response schema drift | M | M | Zod validation on server, fallback on parse failure |
| Mid-analysis abandonment loses user work | M | M | Draft persistence in DB or localStorage |
| Bulk paste with thousands of lines | L | M | Enforce max line count (e.g., 100) with clear error |

---

## Priority Tasks

### Execution Order Rationale

Tasks follow the dependency chain: **tooling → database → auth → features → cross-cutting → deployment**. Each task produces a working increment that can be validated before the next starts. Localization wraps all UI work and must come after core flows are built.

---

### Task 1: Install Dependencies & Verify Baseline (BLOCKING)

**Status**: Complete
**Dependencies**: None
**Spec refs**: Foundation for all

- [x] Run `npm install` and confirm lockfile generation.
- [x] Add `@supabase/ssr` package (needed for App Router auth).
- [x] Run and pass: `npm run build`, `npm test`, `npm run typecheck`, `npm run lint`.
- [x] Fix any baseline errors in existing skeleton code.

**Done when**: All four validation commands exit 0. (Met)

---

### Task 2: Supabase Foundation — Schema, RLS, Client Fix

**Status**: Not started
**Dependencies**: Task 1
**Spec refs**: `specs/auth-account-foundation.md`

- [ ] Create SQL migration file(s) in `supabase/migrations/` with tables:
  - `worries` (id uuid PK, user_id uuid FK→auth.users, text text, status text CHECK(PENDING|ANALYZED), created_at timestamptz)
  - `analyses` (id uuid PK, worry_id uuid FK→worries, user_id uuid, fact_text text, excess_category text CHECK(emotion|belief|imagined_scenario), branch text CHECK(requires_action|no_action), action_text text NULL, action_datetime timestamptz NULL, recognized_outcome text NULL, created_at timestamptz)
  - `action_items` (id uuid PK, user_id uuid, worry_id uuid NULL FK→worries ON DELETE SET NULL, fact_context text, action_text text, scheduled_at timestamptz, status text CHECK(PENDING|COMPLETED), created_at timestamptz)
  - `ai_reflections` (id uuid PK, analysis_id uuid FK→analyses, emotions text[], beliefs text[], insight text, created_at timestamptz)
- [ ] Write RLS policies: all tables filtered by `auth.uid() = user_id`.
- [ ] Enable RLS on all tables.
- [ ] Replace `src/lib/supabase/client.ts` with `@supabase/ssr` `createBrowserClient`.
- [ ] Replace `src/lib/supabase/server.ts` with `@supabase/ssr` `createServerClient` using cookie adapter.
- [ ] Add `src/middleware.ts` for Supabase auth session refresh.
- [ ] Generate TypeScript types from Supabase schema (`supabase gen types`).
- [ ] Add tests: RLS isolation (user A cannot read user B rows).

**Done when**: Schema deployed to Supabase, RLS tests pass, client helpers use `@supabase/ssr`.

---

### Task 3: Authentication Flows

**Status**: Not started
**Dependencies**: Task 2
**Spec refs**: `specs/auth-account-foundation.md`

- [ ] Create `/login` page — email/password form, error display, link to signup and forgot-password.
- [ ] Create `/signup` page — email/password form, confirm-password field, validation, duplicate-email error.
- [ ] Create `/forgot-password` page — email input, sends Supabase password reset email.
- [ ] Create `/reset-password` page — new password form, processes reset token from URL.
- [ ] Add auth guard: redirect unauthenticated users to `/login` (via middleware or layout check).
- [ ] Add settings page (or section) with account deletion: confirmation dialog → Supabase delete → sign out → redirect.
- [ ] Handle edge cases: expired reset token message, duplicate email conflict message, deletion failure retry.
- [ ] Add tests: signup→login round-trip, unauthorized redirect, session persistence across refresh.

**Done when**: AC1–AC4 from auth spec pass. User can sign up, log in, recover password, and delete account.

---

### Task 4: Capture Inbox (Single + Bulk Paste)

**Status**: Not started
**Dependencies**: Task 3
**Spec refs**: `specs/capture-inbox.md`

- [ ] Build Home/Inbox page as authenticated landing page.
- [ ] Add single-worry quick capture: text input + submit → inserts row with status=PENDING, timestamp.
- [ ] Add bulk paste section: textarea + import button → split by newline, ignore blanks, insert each as PENDING.
- [ ] Show help text in bulk section explaining line-based parsing.
- [ ] Display pending worries list below capture area, sorted by newest first.
- [ ] Enforce max payload limit for bulk paste (e.g., 100 lines) with clear error message.
- [ ] Handle network failure: show error, do not create partial rows.
- [ ] Add tests: single capture creates row, bulk paste splits correctly, blank lines ignored, max limit enforced.

**Done when**: AC1–AC3 from capture spec pass. Worries appear in pending list.

---

### Task 5: Guided Analysis Session

**Status**: Not started
**Dependencies**: Task 4
**Spec refs**: `specs/guided-analysis-session.md`

- [ ] Add "Start Review" entry point from Home showing pending worries.
- [ ] Click a pending worry → opens multi-step guided flow.
- [ ] Step 1 — Fact Extraction: textarea for factual rewrite, flag hypothetical language patterns (e.g., "what if", "might", "could").
- [ ] Step 2 — Excess Classification: select one of `emotion`, `belief`, `imagined_scenario`.
- [ ] Step 3 — Decision Branch: radio/buttons for `requires_action` or `no_action`.
- [ ] Step 4a (requires_action): action text input + datetime picker, both mandatory. Block save if empty.
- [ ] Step 4b (no_action): record recognized outcome (e.g., "released"), save.
- [ ] Skip button: returns worry to pending list without changes.
- [ ] Delete from review: removes worry permanently.
- [ ] On completion: update worry status to ANALYZED, create analysis record.
- [ ] Post-analysis: allow edit and delete of analyzed worries.
- [ ] Draft preservation: if user abandons mid-analysis, preserve progress (localStorage or DB draft).
- [ ] Add tests: full action path, full no-action path, skip keeps pending, action path validation blocks incomplete data.

**Done when**: AC1–AC5 from guided analysis spec pass. Worries flow from pending → analyzed.

---

### Task 6: Action Items Workspace

**Status**: Not started
**Dependencies**: Task 5
**Spec refs**: `specs/action-items-workspace.md`

- [ ] Create Action Items page listing all user's action items.
- [ ] Display: fact context, action text, scheduled datetime, status badge.
- [ ] Action item creation wired from Task 5 `requires_action` completion.
- [ ] Toggle status between PENDING and COMPLETED, persists across sessions.
- [ ] When analyzed worry is deleted: action item remains, worry_id set to NULL (ON DELETE SET NULL in schema handles this).
- [ ] Label past-due items as overdue.
- [ ] Add tests: creation from analysis, status toggle persists, detach on worry deletion.

**Done when**: AC1–AC3 from action items spec pass.

---

### Task 7: AI Reflection Assistance

**Status**: Not started
**Dependencies**: Task 5
**Spec refs**: `specs/ai-reflection-assistance.md`

- [ ] Create API route `POST /api/reflect` — receives analysis data, calls OpenAI, returns structured response.
- [ ] Prompt engineering: send worry text + fact + excess + branch as context, request exactly 3 emotions, 3 beliefs, 1 insight.
- [ ] Validate response with Zod: reject malformed JSON, wrong counts.
- [ ] On success: display suggestions in UI after analysis completion, allow user to edit before saving.
- [ ] On failure/timeout: save analysis normally, show fallback message "insight indisponível, tente novamente".
- [ ] Persist final (possibly edited) suggestions to `ai_reflections` table.
- [ ] Enforce server-side only: no OpenAI key exposure to client.
- [ ] Add timeout (e.g., 15s) to OpenAI call.
- [ ] Add tests: successful reflection round-trip, malformed response triggers fallback, timeout triggers fallback, edited values persist.

**Done when**: AC1–AC3 from AI reflection spec pass. Analysis never blocked by AI failure.

---

### Task 8: Wire AI Reflection into Analysis Flow

**Status**: Not started
**Dependencies**: Task 5, Task 7

- [ ] After guided analysis completion, automatically call `/api/reflect`.
- [ ] Show loading state while AI processes.
- [ ] Display AI suggestions in editable UI (3 emotions, 3 beliefs, 1 insight).
- [ ] User confirms/edits → persist to `ai_reflections`.
- [ ] If AI fails, user can still dismiss and complete.
- [ ] Add "retry" button for failed AI calls.

**Done when**: End-to-end flow works: analyze worry → AI suggestions appear → user confirms → saved.

---

### Task 9: Localization (pt-BR + en)

**Status**: Not started
**Dependencies**: Tasks 3–7 (core UI must exist to localize)
**Spec refs**: `specs/localization.md`

- [ ] Create i18n utility: dictionary-based, two locales (`pt-BR`, `en`).
- [ ] Create dictionary files: `src/lib/i18n/pt-BR.ts`, `src/lib/i18n/en.ts`.
- [ ] Add locale detection/selection mechanism (browser preference or user setting).
- [ ] Make `<html lang>` dynamic based on active locale (fix D3).
- [ ] Translate all strings: auth pages, capture inbox, guided analysis steps, action items, error messages, validation messages, AI fallback text.
- [ ] Implement missing-key fallback: use default locale string + log warning.
- [ ] Add tests: both locales render correct strings, missing key falls back, validation messages respect locale.

**Done when**: AC1–AC3 from localization spec pass. Both locales fully covered for core flows.

---

### Task 10: Production Readiness & Deployment

**Status**: Not started
**Dependencies**: Tasks 1–9

- [ ] Configure Vercel project with required environment variables.
- [ ] Ensure `npm run build` passes in CI-like environment.
- [ ] Verify health check endpoint (`/api/health`) works in production.
- [ ] Add error logging baseline (console or lightweight service).
- [ ] Configure git remote and push.
- [ ] Test full flow in deployed environment.
- [ ] Security review: no secrets in client bundle, RLS active, HTTPS only.

**Done when**: App is live on Vercel, all core flows work end-to-end.

---

### Medium Priority (Post-Core)

- [ ] **Instrumentation for MVP success metrics**
  - Track `worry_captured` and `worry_analyzed` events per user-day.
  - Add post-analysis relief prompt (Yes/No) and track responses.
  - Add stability/crash telemetry baseline.

- [ ] **UX polish for mobile-first flow**
  - Loading, error, and empty states for all pages.
  - Optimize capture speed for mobile input.
  - Touch-friendly sizing for analysis step controls.

### Low Priority / Tech Debt

- [ ] **Hardening pass**
  - Edge case tests for bulk paste limits, concurrent writes, token expiry.
  - Refactor duplication in form validation paths.

---

## Completed

- [x] PRD interview completed and consolidated into `PRD.md`.
- [x] Ralph specs replaced with Preocupation App domain specs (6 specs ready).
- [x] Ralph prompt and operational files realigned for this project.
- [x] Initial source skeleton created (`src/app`, `src/lib`, `tests`, health route, base configs).

---

## Dependencies Map

```
Task 1: Install deps & verify baseline
  └─► Task 2: Supabase schema + RLS + client fix
       └─► Task 3: Auth flows (signup, login, reset, delete)
            └─► Task 4: Capture inbox (single + bulk)
                 └─► Task 5: Guided analysis session
                      ├─► Task 6: Action items workspace
                      ├─► Task 7: AI reflection API endpoint
                      │    └─► Task 8: Wire AI into analysis flow
                      └───────► Task 9: Localization (after Tasks 3–7)
                                 └─► Task 10: Deployment

Tasks 6, 7 can run in parallel after Task 5.
Task 9 can start partial work after Task 3 but needs Tasks 4–7 for full coverage.
```

---

## Notes & Context

- MVP scope: 3 product screens (Home/Inbox, Guided Analysis, Action Items) + Auth pages + Settings.
- AI is assistive only — runs after user completes analysis, never blocks.
- History/statistics dashboard deferred to v1.1.
- No reminders/notifications in MVP.
- No external calendar sync in MVP.
