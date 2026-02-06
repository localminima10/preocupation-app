# Spec: Capture Inbox

## Overview

**Topic**: Capture Inbox (Single + Bulk Paste)
**Parent JTBD**: Offload Worries Fast
**Priority**: High
**Status**: Ready

### Description

The system provides a fast inbox so users can register worries in seconds and remove them from working memory. Users can add one worry at a time or paste multiple worries in plain text, parsed by line.

---

## Requirements

### Functional Requirements

1. The system shall allow a logged-in user to capture one worry quickly from Home and save it as `PENDING`.
2. The system shall allow bulk paste input where each non-empty line creates one worry record.
3. The system shall ignore blank lines in bulk paste import.
4. The system shall show help text in the bulk paste section explaining that worries are identified one per line.
5. The system shall store automatic creation timestamp for each new worry.
6. The system shall not require tags during capture in MVP.

### Non-Functional Requirements

- **Performance**: Single capture submission should complete fast enough for sub-10-second user flow.
- **Security**: Only authenticated users can create worries in their own account scope.
- **Accessibility**: Inputs and submit/import actions must be keyboard accessible and labeled.
- **Reliability**: Failed submissions must return explicit error feedback without data corruption.

---

## User Stories

1. As a user with a busy day, I want to capture a worry in seconds so that I can return focus quickly.
2. As a user who writes in another notes app, I want to paste multiple lines at once so that I can migrate worries without retyping.

---

## Acceptance Criteria

### AC1: Quick Single Capture
- **Given**: An authenticated user on Home.
- **When**: The user submits one worry in the quick capture input.
- **Then**: A new `PENDING` worry is created with timestamp and appears in the pending list.

### AC2: Bulk Paste Parsing
- **Given**: An authenticated user opens bulk paste section.
- **When**: The user pastes multiline text and confirms import.
- **Then**: One worry is created per non-empty line and blank lines are ignored.

### AC3: Bulk Help Text
- **Given**: A user views the bulk paste section.
- **When**: The section is rendered.
- **Then**: The UI shows explanatory help text stating that parsing is line-based.

---

## Edge Cases & Constraints

### Edge Cases

| Scenario | Expected Behavior |
|----------|------------------|
| Very large pasted payload | Reject with clear message and preserve input for retry. |
| Duplicate lines in same paste | Allow duplicates in MVP; save as independent worries. |
| Submission during network failure | Show error and avoid partial writes. |

### Constraints

- No tag assignment at capture time in MVP.
- Mobile-first layout for capture and paste.
- This topic does not include review-session logic.

---

## Dependencies

### Prerequisites
- Authentication and account-scoped access control.
- Persisted worries table/model.

### Related Specs
- `specs/auth-account-foundation.md`
- `specs/guided-analysis-session.md`

---

## Revision History

| Date | Author | Changes |
|------|--------|---------|
| 2026-02-06 | AI + User | Initial draft |
