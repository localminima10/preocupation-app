# Preocupation App - Product Requirements Document

**Version**: 1.0
**Created**: 2026-02-06
**Status**: Ready for Development

---

## 1. Project Overview

### One-Liner
A simple web app that helps users capture worries quickly, separate facts from imagined scenarios, and convert real issues into scheduled actions.

### Problem Statement
People carry many worries throughout the day. Most worries are hypothetical scenarios fueled by emotion and beliefs, but they consume mental energy as if they were immediate facts. Existing tools (notes, task apps, mental repetition) act as generic inboxes and do not guide users to process worries in a structured way.

**Who has this problem**: Individuals with many responsibilities, high cognitive load, and tendency to rumination/anxiety.
**Current solutions**: Keeping worries in mind, dumping into notes apps, mixing worries into to-do lists, journaling.
**Why they fall short**: They collect input but do not guide fact extraction, emotional/belief separation, and decision into action vs release.

### Solution
A mobile-first web application with two core moments:
1. Fast capture (single entry or bulk paste from plain text), in seconds.
2. Guided review session that processes each worry through a structured method:
   - extract objective fact,
   - identify what is emotional/belief/hypothetical,
   - decide whether action is required,
   - either create a scheduled action item or consciously recognize and release.

After each completed analysis, AI suggests 3 emotions, 3 beliefs, and one short insight for user confirmation/editing.

---

## 2. Target Users

### Primary User
**Who**: A person who wants to become more aware of their worries and emotional patterns.
**Their goal**: Reduce mental overload and anxiety by processing worries into clarity.
**Current pain**: Worries remain unresolved mental loops or become mixed with unrelated tasks.

### Secondary Users (if applicable)
None in MVP.

### User Journey
1. **Discovery**: Personal need and self-driven search for a structured way to process worries.
2. **First Use**: User logs in and captures one or more worries quickly.
3. **Aha Moment**: After a review session, user realizes most worries are emotional/belief-driven rather than factual and feels relief.
4. **Habit**: Daily quick capture plus manual review sessions when ready.

---

## 3. Core Value Proposition

### Value Statement
Preocupation App turns vague, anxiety-amplifying worries into either concrete scheduled action or conscious non-action, reducing mental load.

### Key Benefits
1. Removes worries from working memory quickly.
2. Creates clarity between fact and imagined scenario.
3. Converts real issues into specific commitments with time.

### What This Is NOT
- A generic to-do list app.
- A therapy/clinical diagnosis product.

---

## 4. Jobs to Be Done (JTBD)

### JTBD 1: Offload Worries Fast
**When**: I notice worries accumulating during the day.
**I want to**: Capture them instantly with minimal friction.
**So that**: My mind becomes lighter and I can return to the present task.

### JTBD 2: Separate Fact from Mental Fiction
**When**: I sit down to review worries.
**I want to**: Distinguish objective facts from fear-based scenarios and beliefs.
**So that**: I stop overinvesting energy in hypothetical outcomes.

### JTBD 3: Decide and Commit
**When**: A fact requires action.
**I want to**: Define one concrete action and schedule it.
**So that**: I replace worry with execution and accountability.

---

## 5. Features by Topic of Concern

### Topic 1: Capture Inbox (Single + Bulk Paste)

**Parent JTBD**: JTBD 1
**Priority**: High
**MVP**: Yes

#### Description
Home/Inbox allows users to add one worry quickly and also paste multiple worries from plain text. Bulk parsing splits by line and ignores empty lines.

#### Requirements
1. Home has a persistent single-line or text input for quick capture.
2. Home includes a bulk paste section with help text explaining "one worry per line" parsing.
3. Bulk parser creates one worry per non-empty line and stores timestamp automatically.
4. No tags at input in MVP.
5. Worry list shows pending items and supports selecting one for analysis.

#### Acceptance Criteria

**AC1: Quick Capture Works**
- Given: A logged-in user is on Home.
- When: User types a worry and submits.
- Then: A new pending worry is saved with timestamp and appears in the list.

**AC2: Bulk Paste Parsing**
- Given: A logged-in user opens bulk paste section.
- When: User pastes multi-line text and confirms import.
- Then: System creates one pending worry per non-empty line and ignores blank lines.

**AC3: Help Text Visibility**
- Given: A logged-in user views bulk paste section.
- When: Section is rendered.
- Then: Help text clearly states that lines are parsed as separate worries.

#### Edge Cases
- Extremely long pasted text: enforce max payload and return clear error.
- Duplicate lines in same paste: allow duplicates in MVP (no dedupe blocking).

#### Dependencies
- Requires: Topic 4 (Authentication & Account Foundation)

---

### Topic 2: Guided Analysis Session (Manual, One Item at a Time)

**Parent JTBD**: JTBD 2
**Priority**: High
**MVP**: Yes

#### Description
User starts a manual review session from Home, sees pending worries, chooses one, and completes guided steps to extract fact, classify non-factual content, decide action vs non-action, and save result.

#### Requirements
1. Review is manually triggered; no reminders in MVP.
2. Session UI shows pending worries and allows user to click one for analysis.
3. User can skip an item (remains pending) or delete it.
4. Step 1 enforces factual rewrite guidance (flag hypothetical language patterns).
5. Step 2 captures emotional/belief/hypothetical excess category.
6. Step 3 asks if fact requires action.
7. If yes, Step 4 enforces specific action text and mandatory date/time.
8. If no, Step 5 records conscious non-action (recognized/released result).
9. After completion, analyzed worries can be edited or deleted by the user.

#### Acceptance Criteria

**AC1: Manual Flow with Item Selection**
- Given: User has pending worries.
- When: User starts review and selects one item.
- Then: System opens the guided flow for that selected item.

**AC2: Skip Behavior**
- Given: User is in analysis of a pending worry.
- When: User clicks skip.
- Then: Item remains pending and can be reviewed later.

**AC3: Action Path Validation**
- Given: User marks "requires action".
- When: User submits with vague action or missing date/time.
- Then: System blocks save and requests specific action plus schedule.

**AC4: Non-Action Path Completion**
- Given: User marks "no action possible / choose not to act".
- When: User saves analysis.
- Then: Item is stored as recognized (non-action outcome) and removed from pending queue.

**AC5: Post-Analysis Edit/Delete**
- Given: A worry has already been analyzed.
- When: User edits or deletes that worry.
- Then: Changes persist (for edit) or the record is removed (for delete), respecting data integrity rules.

#### Edge Cases
- User abandons mid-analysis: preserve draft state for that item.
- User deletes item from list: item is removed and never enters analysis.

#### Dependencies
- Requires: Topic 1

---

### Topic 3: Action Items Workspace

**Parent JTBD**: JTBD 3
**Priority**: High
**MVP**: Yes

#### Description
Facts requiring action become Action Items with due date/time and status tracking inside app only (no external calendar integration in MVP).

#### Requirements
1. Action Items page lists fact, action, scheduled datetime, and status.
2. New action item is created only from analysis flow.
3. User can mark action status as pending or completed.
4. Actions remain associated with original worry for traceability.
5. If a linked analyzed worry is deleted, action item remains and link is set to null (detached).

#### Acceptance Criteria

**AC1: Action Item Creation**
- Given: User completes analysis path "requires action" with valid fields.
- When: User saves.
- Then: One action item is created and visible in Action Items page.

**AC2: Status Update**
- Given: Action item exists.
- When: User marks it completed.
- Then: Status updates and persists across refresh/session.

**AC3: Worry Deletion Detaches Action**
- Given: An action item is linked to an analyzed worry.
- When: User deletes that analyzed worry.
- Then: Action item remains in the list and the relation to worry is removed safely.

#### Edge Cases
- Past datetime selected: allow in MVP but label as overdue.
- Missing linkage to original worry at creation time: reject write transaction.
- Linked worry deleted after creation: preserve action item as detached record.

#### Dependencies
- Requires: Topic 2

---

### Topic 4: Authentication & Account Foundation

**Parent JTBD**: Cross-cutting
**Priority**: High
**MVP**: Yes

#### Description
Supabase-based authentication and account isolation for a single-user model per account.

#### Requirements
1. Email + password sign-up/login via Supabase Auth.
2. Forgot-password flow included in MVP.
3. Each user accesses only their own worries/action items.
4. Database uses Supabase Postgres with row-level security (RLS).
5. Account deletion flow is available in settings and removes user account/data in MVP.

#### Acceptance Criteria

**AC1: Auth Entry**
- Given: New user provides email/password.
- When: User signs up and logs in.
- Then: User reaches authenticated Home view.

**AC2: Password Recovery**
- Given: User forgot password.
- When: User requests reset and sets a new password.
- Then: User can authenticate with new password.

**AC3: Data Isolation**
- Given: Two different user accounts exist.
- When: User A fetches data.
- Then: User A cannot read/write User B records.

**AC4: Account Deletion**
- Given: An authenticated user is in account settings.
- When: User confirms account deletion.
- Then: User account is deleted, owned data is removed according to policy, and user is signed out.

#### Edge Cases
- Duplicate email signup: show clear conflict message.
- Expired password reset token: show retry flow.
- Deletion request interrupted/fails: keep account active and show explicit retry/error message.

#### Dependencies
- Requires: None (foundation)

---

### Topic 5: AI Reflection Assistance per Worry

**Parent JTBD**: JTBD 2
**Priority**: Medium
**MVP**: Yes

#### Description
After each worry analysis is completed, server-side OpenAI call returns structured suggestions (3 emotions + 3 beliefs) and one short insight.

#### Requirements
1. AI runs per completed worry analysis, not per session summary.
2. Prompt uses user-provided analysis fields as context.
3. Output schema includes exactly 3 emotion suggestions, 3 belief suggestions, and one textual insight.
4. User can confirm/edit suggestions before final persistence.
5. AI calls execute in Next.js API route/server context (no key exposure client-side).
6. If AI fails, analysis still completes and shows fallback message: "insight indisponível, tente novamente".

#### Acceptance Criteria

**AC1: Structured Suggestion Output**
- Given: Analysis is completed.
- When: AI request succeeds.
- Then: UI displays 3 emotions, 3 beliefs, and one insight for user review.

**AC2: Failure-Tolerant Completion**
- Given: AI request fails/timeouts.
- When: User completes analysis.
- Then: Analysis is saved normally and fallback message is shown.

**AC3: Editable Suggestions**
- Given: AI suggestions are displayed.
- When: User edits one or more suggestions before saving.
- Then: Edited values are persisted as final values.

#### Edge Cases
- Malformed AI response: validate schema and fail gracefully.
- Slow AI response: enforce timeout and continue with fallback message.

#### Dependencies
- Requires: Topic 2, Topic 4

---

### Topic 6: Localization (pt-BR + en)

**Parent JTBD**: Cross-cutting
**Priority**: Medium
**MVP**: Yes

#### Description
MVP supports Portuguese and English UI strings, including core flow text and validation messages.

#### Requirements
1. App provides pt-BR and en locales.
2. Core journey strings (auth, capture, analysis, action items, errors) are translated.
3. i18n uses local dictionaries in codebase for simplicity.

#### Acceptance Criteria

**AC1: Locale Rendering**
- Given: User locale is pt-BR or en.
- When: User navigates core pages.
- Then: UI strings render in selected language.

**AC2: Validation/Error Translation**
- Given: User triggers validation or API error.
- When: Error is displayed.
- Then: Message appears in active locale.

#### Edge Cases
- Missing translation key: fallback to default locale and log warning.

#### Dependencies
- Requires: Topics 1-5 for full coverage

---

## 6. Technical Considerations

### Tech Stack

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Frontend | Next.js (App Router) + TypeScript | Fast full-stack web delivery with server/client boundaries. |
| Backend | Next.js API routes/server actions | Keeps AI and privileged logic server-side in one codebase. |
| Database | Supabase Postgres | Managed Postgres with straightforward integration. |
| Hosting | Vercel | Native fit for Next.js deployment. |
| Auth | Supabase Auth (email/password) | MVP-ready auth with reset-password support. |

### Integrations

| Service | Purpose | Priority |
|---------|---------|----------|
| Supabase | Auth + Postgres + RLS | MVP |
| OpenAI API | Emotions/beliefs suggestions + insight | MVP |

### Constraints

- Mobile-first UX and low-friction capture.
- Sensitive personal text requires secure transport and storage practices.
- No external calendar integrations in MVP.
- No notification/reminder system in MVP.
- No history/statistics screen in MVP.

### Technical Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| AI output inconsistency | M | M | Strict output schema + server-side validation + fallback behavior. |
| RLS misconfiguration exposes data | M | H | Policy tests and least-privilege SQL policies per table. |
| Over-scoped UX in first release | M | M | Limit MVP to 3 screens + defer analytics/history features. |

---

## 7. MVP Scope

### What's IN MVP (v1.0)

| Feature | Topic | Why MVP |
|---------|-------|---------|
| Quick capture + bulk paste parsing | Topic 1 | Core entry point and immediate user value. |
| Manual guided analysis flow | Topic 2 | Core differentiation and emotional relief mechanism. |
| Action items list and status | Topic 3 | Converts worry into concrete occupancy/action. |
| Auth + data isolation + reset password + account deletion | Topic 4 | Required for private user data handling and user control. |
| AI per-worry suggestions + insight | Topic 5 | Adds reflection support after structured analysis. |
| pt-BR and en localization | Topic 6 | Explicit product requirement for launch. |

### What's OUT of MVP (Later Versions)

| Feature | Version | Why Deferred |
|---------|---------|--------------|
| History + statistics dashboard | v1.1 | Not required for first value loop. |
| Reminder notifications (email/push/in-app scheduled) | v1.1+ | Manual review is enough for initial validation. |
| External calendar integrations | v2.0 | Additional complexity and not needed for MVP goal. |
| Team/shared workspaces | v2.0 | MVP is single-user experience only. |

### MVP Success Criteria

The MVP is successful when:
1. Users build a daily habit of capture + analysis (at least one capture and one analyzed worry per active day).
2. Post-analysis micro-survey (Yes/No) reports at least 90% "Yes" for stress/anxiety relief.
3. Product stability is high: no recurring crashes and near-seamless operation without continuous developer hotfixes.

---

## 8. Success Metrics

### Key Metrics

| Metric | Target | How to Measure |
|--------|--------|----------------|
| Daily capture + analysis habit rate | >= 60% of weekly active users | Events: `worry_captured` + `worry_analyzed` per user-day. |
| Relief confirmation after analysis | >= 90% Yes | In-app Yes/No prompt after each completed analysis. |
| Stability (crash-free sessions) | >= 99.5% | Error logging and session-level crash tracking. |

### Qualitative Success Indicators

- Users report feeling immediate cognitive relief after review sessions.
- Users describe improved awareness of recurring emotional/belief patterns.

---

## 9. Open Questions & Decisions

### Unresolved Questions

None currently.

### Assumptions Made

| Assumption | Risk if Wrong | Validation Plan |
|------------|---------------|-----------------|
| Daily habit target represented by 60% WAU is realistic for MVP | Could overstate retention expectations | Recalibrate target after first 2-4 weeks of real usage data |
| Discovery is primarily self-driven/personal distribution | Growth channels may be unclear | Define acquisition plan once MVP core loop is validated |

---

## 10. Topics Summary (for Ralph Specs)

| Topic | Spec File | Priority | MVP | Dependencies |
|-------|-----------|----------|-----|--------------|
| Capture Inbox (Single + Bulk Paste) | `specs/capture-inbox.md` | High | Y | Auth |
| Guided Analysis Session | `specs/guided-analysis-session.md` | High | Y | Capture |
| Action Items Workspace | `specs/action-items-workspace.md` | High | Y | Analysis |
| Authentication & Account Foundation | `specs/auth-account-foundation.md` | High | Y | None |
| AI Reflection Assistance per Worry | `specs/ai-reflection-assistance.md` | Medium | Y | Analysis, Auth |
| Localization (pt-BR + en) | `specs/localization.md` | Medium | Y | Core flows |

### Suggested Implementation Order

1. Authentication & Account Foundation - foundation and data isolation.
2. Capture Inbox (Single + Bulk Paste) - first usable input surface.
3. Guided Analysis Session - core product differentiation.
4. Action Items Workspace - completes action path of analysis.
5. AI Reflection Assistance per Worry - post-analysis intelligence layer.
6. Localization (pt-BR + en) - finalize launch readiness for both locales.

---

## Appendix A: Glossary

| Term | Definition |
|------|------------|
| Worry | User-submitted concern captured in raw form. |
| Objective Fact | Concrete present-state description without hypothetical projection. |
| Excess | Non-factual residue from original worry (emotion, belief, imagined scenario). |
| Occupation/Action Item | Specific scheduled action derived from factual concern. |
| Recognized | Analysis outcome where user consciously decides no action is possible/needed. |

---

## Appendix B: References

- `Ralph/For AI/RALPH_GUIDE.md`
- `Ralph/For Human/PRD_INTERVIEW_GUIDE.md`
- `Ralph/For Human/PRD_TEMPLATE.md`
- `Ralph/For Human/WORKFLOW_SCENARIO_3_Idea Only (Fresh Start).md`

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-02-06 | AI + User | Initial PRD from interview |

---

*Generated via PRD Interview Process*
