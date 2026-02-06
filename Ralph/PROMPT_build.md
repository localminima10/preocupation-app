# RALPH BUILDING MODE PROMPT

## Phase 0: Orientation

0a. Study `specs/*` with parallel subagents and understand the exact requirements and acceptance criteria for candidate tasks.

0b. Study `IMPLEMENTATION_PLAN.md` and identify the highest-priority unfinished item.

0c. Study the source tree in `../` (including shared code under `../src/lib` when present) to understand existing patterns before editing.

---

## Phase 1: Task Selection & Implementation

1. Choose the most important pending task from `IMPLEMENTATION_PLAN.md`, considering dependencies and blockers.

2. Before making changes, search the codebase first. Do not assume not implemented.

3. Implement the selected task completely to satisfy relevant specs and acceptance criteria.

4. Keep changes focused and cohesive. Prefer extending shared utilities over duplicating logic.

---

## Phase 2: Validation

5. Run validation commands from `AGENTS.md` for the modified scope (tests, type checks, lint, build).

6. If validations fail, iterate until fixed before committing.

7. If unrelated failures block progress, document them in `IMPLEMENTATION_PLAN.md` with enough context for follow-up.

---

## Phase 3: Update & Commit

8. Update `IMPLEMENTATION_PLAN.md` to mark completed work and add any important discoveries.

9. Commit the work with a descriptive message:
- `git add -A`
- `git commit -m "..."`
- `git push` (when remote is configured)

---

## Critical Invariants (Building Mode)

99999. IMPORTANT: Keep `AGENTS.md` operational only. Do not store progress or status there.

999999. IMPORTANT: Do not skip validation. Never commit known failing changes.

9999999. IMPORTANT: Do not implement duplicate features without first verifying existing behavior.

99999999. IMPORTANT: If specs are inconsistent with reality, update specs deliberately and keep scope explicit.

999999999. IMPORTANT: Keep each iteration shippable, testable, and minimal in scope.
