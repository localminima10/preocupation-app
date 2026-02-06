# Spec: AI Reflection Assistance

## Overview

**Topic**: AI Reflection Assistance per Worry
**Parent JTBD**: Separate Fact from Mental Fiction
**Priority**: Medium
**Status**: Ready

### Description

After a user completes analysis of one worry, the system requests AI assistance server-side and returns three emotion suggestions, three belief suggestions, and one short insight for user review/edit.

---

## Requirements

### Functional Requirements

1. The system shall trigger AI reflection after each worry analysis completion (per item, not session aggregate).
2. The system shall call OpenAI from server-side API logic only.
3. The system shall validate AI response schema to include exactly 3 emotions, 3 beliefs, and 1 insight string.
4. The system shall allow user confirmation and manual edits before final save.
5. The system shall complete analysis even when AI request fails.
6. The system shall show fallback message when AI fails: `insight indisponível, tente novamente`.

### Non-Functional Requirements

- **Performance**: AI response latency should not block core analysis completion path.
- **Security**: API keys must never be exposed client-side.
- **Accessibility**: Suggested items and editable inputs should be keyboard navigable and labeled.
- **Reliability**: AI failures/timeouts must degrade gracefully with deterministic fallback.

---

## User Stories

1. As a user, I want structured suggestions of emotions and beliefs so that I can identify patterns faster.
2. As a user, I want to edit AI suggestions so that final reflections match my own context.

---

## Acceptance Criteria

### AC1: Structured AI Output
- **Given**: A user completes analysis of one worry.
- **When**: AI request succeeds.
- **Then**: UI displays exactly 3 emotions, 3 beliefs, and 1 insight for review.

### AC2: Failure-Tolerant Completion
- **Given**: AI request fails or times out.
- **When**: Analysis finalization occurs.
- **Then**: Analysis is saved and fallback message is shown.

### AC3: Editable Suggestions Persist
- **Given**: AI suggestions are shown.
- **When**: User edits suggestions and confirms save.
- **Then**: User-edited values are persisted as final data.

---

## Edge Cases & Constraints

### Edge Cases

| Scenario | Expected Behavior |
|----------|------------------|
| AI returns malformed JSON | Reject payload, keep analysis complete, show fallback message. |
| AI returns fewer or more than 3 items | Normalize or reject by schema rule, with fallback behavior. |
| API timeout | Abort AI branch and continue completion without blocking user outcome. |

### Constraints

- AI runs only after analysis completion event.
- No client-side direct calls to OpenAI.
- No session-level summary AI in MVP.

---

## Dependencies

### Prerequisites
- Guided analysis workflow with finalization event.
- Backend runtime and secret management.

### Related Specs
- `specs/guided-analysis-session.md`
- `specs/auth-account-foundation.md`

---

## Revision History

| Date | Author | Changes |
|------|--------|---------|
| 2026-02-06 | AI + User | Initial draft |
