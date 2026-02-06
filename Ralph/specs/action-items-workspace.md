# Spec: Action Items Workspace

## Overview

**Topic**: Action Items Workspace
**Parent JTBD**: Decide and Commit
**Priority**: High
**Status**: Ready

### Description

The system stores and displays action commitments created from analyzed worries that require action, allowing users to track pending/completed status inside the app.

---

## Requirements

### Functional Requirements

1. The system shall create an action item only from the `requires_action` branch in analysis flow.
2. The system shall list action items with fact context, action text, scheduled datetime, and status.
3. The system shall allow status updates between `PENDING` and `COMPLETED`.
4. The system shall preserve link to originating worry when available.
5. The system shall keep action items if linked analyzed worry is deleted, setting relation to null.

### Non-Functional Requirements

- **Performance**: Action list render should remain responsive for typical MVP usage.
- **Security**: Action items must be visible and mutable only to owning user.
- **Accessibility**: Status controls must be accessible by keyboard and screen readers.
- **Reliability**: Status changes and detach operations must be transactionally safe.

---

## User Stories

1. As a user, I want worries with real action to become scheduled tasks so that I can move from anxiety to execution.
2. As a user, I want to mark actions complete so that I can see progress and closure.

---

## Acceptance Criteria

### AC1: Create from Analysis
- **Given**: A user completes analysis with `requires_action` and valid action data.
- **When**: The analysis is saved.
- **Then**: Exactly one action item is created and shown in Action Items.

### AC2: Status Persistence
- **Given**: An action item exists.
- **When**: The user marks it completed.
- **Then**: Status persists after page refresh or new session.

### AC3: Detach on Worry Delete
- **Given**: An action item is linked to an analyzed worry.
- **When**: The analyzed worry is deleted.
- **Then**: The action item remains and its worry relation becomes null.

---

## Edge Cases & Constraints

### Edge Cases

| Scenario | Expected Behavior |
|----------|------------------|
| User chooses past datetime for action | Accept and label as overdue in UI. |
| Missing origin relation at creation | Reject creation to avoid invalid records. |
| Deletion race between two clients | Enforce consistent final state via transaction or constraint handling. |

### Constraints

- No external calendar sync in MVP.
- Status model limited to `PENDING` and `COMPLETED` in MVP.
- Action creation path is exclusively from analysis workflow.

---

## Dependencies

### Prerequisites
- Guided analysis workflow with branch decision and schedule inputs.
- Account-scoped persistence layer.

### Related Specs
- `specs/guided-analysis-session.md`
- `specs/auth-account-foundation.md`

---

## Revision History

| Date | Author | Changes |
|------|--------|---------|
| 2026-02-06 | AI + User | Initial draft |
