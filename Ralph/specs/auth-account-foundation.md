# Spec: Authentication and Account Foundation

## Overview

**Topic**: Authentication & Account Foundation
**Parent JTBD**: Cross-cutting Foundation
**Priority**: High
**Status**: Ready

### Description

The system provides account access with Supabase Auth (email/password), recovery flow, user-level data isolation, and account deletion in settings.

---

## Requirements

### Functional Requirements

1. The system shall support email/password sign-up and login using Supabase Auth.
2. The system shall provide forgot-password flow for credential recovery.
3. The system shall enforce row-level isolation so users can only access their own worries and action items.
4. The system shall provide account deletion in settings for MVP.
5. The system shall remove user-owned data per deletion policy when account deletion is confirmed.

### Non-Functional Requirements

- **Performance**: Auth interactions should complete within typical consumer web expectations.
- **Security**: Supabase RLS and server-side checks must prevent cross-user data access.
- **Accessibility**: Auth and settings forms should meet baseline accessibility patterns.
- **Reliability**: Password reset and account deletion flows must be resilient to token/session edge cases.

---

## User Stories

1. As a user, I want to access my private worries securely so that no one else can see them.
2. As a user, I want to recover access and delete my account when needed so that I control my data lifecycle.

---

## Acceptance Criteria

### AC1: Sign Up and Login
- **Given**: A visitor with valid email and password.
- **When**: They sign up and log in.
- **Then**: They are authenticated and can access Home.

### AC2: Password Recovery
- **Given**: A user who forgot password.
- **When**: They complete reset flow and set a new password.
- **Then**: They can log in with the new password.

### AC3: Data Isolation
- **Given**: Two different authenticated users.
- **When**: One user queries or mutates app data.
- **Then**: They cannot read or modify records owned by the other user.

### AC4: Account Deletion
- **Given**: An authenticated user in settings.
- **When**: They confirm account deletion.
- **Then**: Account is deleted, owned data is removed per policy, and session is terminated.

---

## Edge Cases & Constraints

### Edge Cases

| Scenario | Expected Behavior |
|----------|------------------|
| Duplicate email on sign-up | Return clear conflict message. |
| Expired reset token | Reject and guide user to request a new reset link. |
| Deletion operation fails halfway | Keep account active and surface explicit retry path. |

### Constraints

- MVP auth provider is Supabase only.
- MVP login methods are email/password only.
- Multi-user organizations and sharing are out of scope for MVP.

---

## Dependencies

### Prerequisites
- Supabase project configuration (Auth + Postgres + RLS).
- Environment variable management for Supabase credentials.

### Related Specs
- `specs/capture-inbox.md`
- `specs/action-items-workspace.md`

---

## Revision History

| Date | Author | Changes |
|------|--------|---------|
| 2026-02-06 | AI + User | Initial draft |
