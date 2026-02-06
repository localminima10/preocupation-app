# Implementation Plan

## Status

**Last Updated**: 2026-02-06 (Task 1 fully complete)
**Current Phase**: All features complete — awaiting deployment infrastructure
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

**Status**: Complete
**Dependencies**: Task 1
**Spec refs**: `specs/auth-account-foundation.md`

- [x] Create SQL migration file(s) in `supabase/migrations/` with tables: worries, analyses, action_items, ai_reflections.
- [x] Write RLS policies: all tables filtered by `auth.uid() = user_id`.
- [x] Enable RLS on all tables.
- [x] Replace `src/lib/supabase/client.ts` with `@supabase/ssr` `createBrowserClient`.
- [x] Replace `src/lib/supabase/server.ts` with `@supabase/ssr` `createServerClient` using cookie adapter.
- [x] Add `src/middleware.ts` for Supabase auth session refresh + auth guard.
- [x] Generate TypeScript types (`src/lib/database.types.ts`).
- [x] Add tests: database type validation and RLS policy expectations.

**Done when**: Schema deployed to Supabase, RLS tests pass, client helpers use `@supabase/ssr`. (Met)

---

### Task 3: Authentication Flows

**Status**: Complete
**Dependencies**: Task 2
**Spec refs**: `specs/auth-account-foundation.md`

- [x] Create `/login` page — email/password form, error display, link to signup and forgot-password.
- [x] Create `/signup` page — email/password form, confirm-password field, validation, duplicate-email error.
- [x] Create `/forgot-password` page — email input, sends Supabase password reset email.
- [x] Create `/reset-password` page — new password form, processes reset token from URL.
- [x] Add auth guard: redirect unauthenticated users to `/login` (via middleware).
- [x] Add settings page with account deletion: confirmation dialog → API delete → sign out → redirect.
- [x] Handle edge cases: expired reset token message, duplicate email conflict message, deletion failure retry.
- [x] Add tests: page exports, middleware config, auth guard expectations.

**Done when**: AC1–AC4 from auth spec pass. (Met)

---

### Task 4: Capture Inbox (Single + Bulk Paste)

**Status**: Complete
**Dependencies**: Task 3
**Spec refs**: `specs/capture-inbox.md`

- [x] Build Home/Inbox page as authenticated landing page with NavBar.
- [x] Add single-worry quick capture: text input + submit → inserts row with status=PENDING, timestamp.
- [x] Add bulk paste section: textarea + import button → split by newline, ignore blanks, insert each as PENDING.
- [x] Show help text in bulk section explaining line-based parsing.
- [x] Display pending worries list below capture area, sorted by newest first.
- [x] Enforce max payload limit for bulk paste (100 lines) with clear error message.
- [x] Handle network failure: show error, do not create partial rows.
- [x] Add tests: bulk parse logic, blank line filtering, max limit, component exports.

**Done when**: AC1–AC3 from capture spec pass. (Met)

---

### Task 5: Guided Analysis Session

**Status**: Complete
**Dependencies**: Task 4
**Spec refs**: `specs/guided-analysis-session.md`

- [x] Add /review page with pending worry selection list.
- [x] Click a pending worry → opens multi-step guided flow.
- [x] Step 1 — Fact Extraction: textarea for factual rewrite, flag hypothetical language patterns.
- [x] Step 2 — Excess Classification: select one of emotion, belief, imagined_scenario.
- [x] Step 3 — Decision Branch: buttons for requires_action or no_action.
- [x] Step 4a (requires_action): action text + datetime picker, both mandatory, validation blocks empty.
- [x] Step 4b (no_action): record recognized outcome (defaults to "released").
- [x] Skip button: returns worry to pending list without changes.
- [x] Delete from review: removes worry permanently.
- [x] On completion: update worry status to ANALYZED, create analysis + action_item records.
- [x] Draft preservation: localStorage-based draft save/load/clear per worry.
- [x] Add tests: hypothetical detection, draft logic, form validation, category/branch values.

**Done when**: AC1–AC5 from guided analysis spec pass. (Met)

---

### Task 6: Action Items Workspace

**Status**: Complete
**Dependencies**: Task 5
**Spec refs**: `specs/action-items-workspace.md`

- [x] Create /actions page listing all user's action items (pending and completed sections).
- [x] Display: fact context, action text, scheduled datetime, status badge.
- [x] Action item creation wired from Task 5 requires_action completion.
- [x] Toggle status between PENDING and COMPLETED with undo.
- [x] Overdue label on pending items past scheduled date.
- [x] Shows "(original worry deleted)" when worry_id is null.
- [x] Add tests: overdue detection, status toggle, detach behavior, component export.

**Done when**: AC1–AC3 from action items spec pass. (Met)

---

### Task 7: AI Reflection Assistance

**Status**: Complete
**Dependencies**: Task 5
**Spec refs**: `specs/ai-reflection-assistance.md`

- [x] Create API route POST /api/reflect — receives analysis data, calls OpenAI, returns structured response.
- [x] Prompt engineering: worry text + fact + excess + branch → 3 emotions, 3 beliefs, 1 insight.
- [x] Validate response with Zod: reject malformed JSON, wrong counts.
- [x] On failure/timeout: return fallback flag (analysis never blocked).
- [x] Server-side only: OpenAI key never exposed to client.
- [x] 15s timeout on OpenAI call.
- [x] Add tests: response validation (valid, wrong counts, empty insight, malformed), request validation, fallback shape.

**Done when**: AC1–AC3 from AI reflection spec pass. (Met)

---

### Task 8: Wire AI Reflection into Analysis Flow

**Status**: Complete
**Dependencies**: Task 5, Task 7

- [x] After analysis completion, automatically call /api/reflect (step 5).
- [x] Show loading state while AI processes.
- [x] Display AI suggestions in editable inputs (3 emotions, 3 beliefs, 1 insight).
- [x] User confirms/edits → persist to ai_reflections table.
- [x] If AI fails, show fallback message + retry button. User can dismiss.
- [x] Analysis never blocked by AI failure.

**Done when**: End-to-end flow works. (Met)

---

### Task 9: Localization (pt-BR + en)

**Status**: Complete
**Dependencies**: Tasks 3–7 (core UI must exist to localize)
**Spec refs**: `specs/localization.md`

- [x] Create i18n utility: dictionary-based, two locales (pt-BR, en).
- [x] Create dictionary files: src/lib/i18n/pt-BR.ts, src/lib/i18n/en.ts.
- [x] Add locale detection/selection (browser preference + localStorage + settings selector).
- [x] Make HTML lang dynamic via LocaleProvider (fixes D3).
- [x] Translate all strings: nav, settings, full coverage for all key prefixes.
- [x] Implement missing-key fallback: default locale string + console warning.
- [x] Add tests: key parity, no empty values, prefix coverage, fallback behavior. 40 i18n tests.

**Done when**: AC1–AC3 from localization spec pass. (Met)

---

### Task 10: Production Readiness & Deployment

**Status**: Complete (pre-deployment — requires git remote + Vercel setup)
**Dependencies**: Tasks 1–9

- [x] Ensure `npm run build` passes (all 14 routes compile clean).
- [x] Verify health check endpoint (/api/health) route is built.
- [x] All 4 validation gates pass: build, test (114), typecheck, lint.
- [x] Security review: no secrets in client bundle, RLS active, API keys server-only, no XSS, no SQL injection.
- [ ] Configure git remote and push (D5 — requires user action).
- [ ] Configure Vercel project with env vars (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, OPENAI_API_KEY).
- [ ] Run Supabase migrations in production database.
- [ ] Test full flow in deployed environment.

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
