# Spec: Guided Analysis Session

## Overview

**Topic**: Guided Analysis Session (Manual, One Item at a Time)
**Parent JTBD**: Separate Fact from Mental Fiction
**Priority**: High
**Status**: Ready

### Description

The system provides a manual review mode where users pick pending worries and process each through a structured flow: fact extraction, reality test, action decision, and outcome completion.

---

## Requirements

### Functional Requirements

1. The system shall allow users to manually start review from Home and select one pending worry at a time.
2. The system shall let users skip a worry; skipped worries remain `PENDING`.
3. The system shall let users delete a worry from the review list.
4. The system shall guide fact extraction and flag hypothetical language patterns in the fact field.
5. The system shall capture excess category in the reality test step (`emotion`, `belief`, `imagined_scenario`).
6. The system shall require explicit branch selection: `requires_action` or `no_action`.
7. The system shall require a specific action and datetime when branch is `requires_action`.
8. The system shall record recognized/released outcome when branch is `no_action`.
9. The system shall allow analyzed worries to be edited or deleted.

### Non-Functional Requirements

- **Performance**: Step transitions should feel immediate on mobile and desktop.
- **Security**: Users can only review and modify worries they own.
- **Accessibility**: Step controls must support keyboard and screen reader navigation.
- **Reliability**: Mid-flow interruptions should preserve draft progress for that selected worry.

---

## User Stories

1. As a user, I want a guided step-by-step review so that I can separate facts from emotional scenarios.
2. As a user, I want to skip some worries during a session so that I can keep momentum without losing pending items.

---

## Acceptance Criteria

### AC1: Manual Selection Flow
- **Given**: A user has pending worries.
- **When**: The user starts review and clicks one pending item.
- **Then**: The guided flow opens for that selected worry.

### AC2: Skip Keeps Pending
- **Given**: A user is reviewing a pending worry.
- **When**: The user chooses skip.
- **Then**: The worry remains pending and available for future review.

### AC3: Action Path Validation
- **Given**: The user selects `requires_action`.
- **When**: The user attempts to save with vague action text or missing datetime.
- **Then**: Save is blocked and the UI requests specific action plus schedule.

### AC4: Non-Action Completion
- **Given**: The user selects `no_action`.
- **When**: The user saves analysis.
- **Then**: The worry leaves pending queue and is stored as recognized outcome.

### AC5: Post-Analysis Edit/Delete
- **Given**: A worry has already been analyzed.
- **When**: The user edits or deletes it.
- **Then**: Edit persists safely or delete removes the record according to data integrity rules.

---

## Edge Cases & Constraints

### Edge Cases

| Scenario | Expected Behavior |
|----------|------------------|
| User exits mid-analysis | Draft step data is preserved for resume. |
| User deletes currently open worry | Flow closes and returns to list without orphan UI state. |
| Hypothetical language not detected automatically | User can still continue by manual correction and submission. |

### Constraints

- Review is manual only in MVP (no reminders).
- One worry analyzed at a time.
- This topic excludes AI suggestion generation internals.

---

## Dependencies

### Prerequisites
- Capture inbox with pending worries.
- Authentication and account data isolation.

### Related Specs
- `specs/capture-inbox.md`
- `specs/ai-reflection-assistance.md`

---

## Revision History

| Date | Author | Changes |
|------|--------|---------|
| 2026-02-06 | AI + User | Initial draft |
