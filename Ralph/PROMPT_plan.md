# RALPH PLANNING MODE PROMPT

## Phase 0: Orientation

0a. Study `specs/*` using parallel subagents to understand the full product requirements, acceptance criteria, and constraints.

0b. Study `IMPLEMENTATION_PLAN.md` from disk (it may be outdated) and identify what is complete, in progress, and pending.

0c. Study the source tree in `../` with focus on product code directories (for example `src/*`, `app/*`, `components/*`, `lib/*`) to understand actual implementation status.

---

## Phase 1: Gap Analysis & Plan Generation

1. Compare current implementation in `../` against `specs/*` and identify gaps, bugs, and ordering dependencies.

2. Update `IMPLEMENTATION_PLAN.md` with a prioritized task list for remaining work. Keep tasks explicit and execution-ready.

3. Ultrathink during prioritization. Consider:
   - prerequisite ordering and blockers,
   - missing data model and migrations,
   - auth and security requirements,
   - incomplete acceptance criteria coverage,
   - testing and reliability gaps.

4. If you discover spec conflicts, resolve them and update spec files before finalizing the plan.

---

## Critical Invariants (Planning Mode)

99. IMPORTANT: Planning only. Do not implement code. Do not modify application source files.

999. IMPORTANT: Do not assume a feature is missing. Search the codebase first and confirm.

9999. Keep `IMPLEMENTATION_PLAN.md` concise, prioritized, and actionable.

99999. If a required topic has no spec, create a focused spec in `specs/` before planning implementation.

999999. Keep AGENTS guidance operational and short; do not add progress logs there.

---

## Ultimate Goal

ULTIMATE GOAL: Build and ship Preocupation App MVP as a mobile-first Next.js + Supabase web app that:
- captures worries quickly (single and bulk line paste),
- supports manual guided analysis per worry,
- converts actionable worries into scheduled in-app action items,
- provides server-side AI reflection suggestions (3 emotions, 3 beliefs, 1 insight),
- supports authentication, password reset, and account deletion,
- supports pt-BR and en localization,
- deploys on Vercel with reliable validation gates.

Plan in the best execution order with clear dependencies so the build loop can implement incrementally and safely.

---

## Output

When complete, `IMPLEMENTATION_PLAN.md` must contain:
- prioritized tasks for unfinished work,
- short rationale for sequencing,
- explicit dependencies or blockers,
- discovered defects or risks requiring follow-up.
