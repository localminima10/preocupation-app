# Spec: Localization

## Overview

**Topic**: Localization (pt-BR + en)
**Parent JTBD**: Cross-cutting Foundation
**Priority**: Medium
**Status**: Ready

### Description

The system supports Portuguese (pt-BR) and English (en) for core MVP user journeys, including auth, capture, analysis, action items, and validation/error states.

---

## Requirements

### Functional Requirements

1. The system shall support `pt-BR` and `en` locales in MVP.
2. The system shall localize all core user flow strings (auth, home capture, analysis, action items, fallback/errors).
3. The system shall localize validation and feedback messages.
4. The system shall provide deterministic fallback to default locale for missing keys.

### Non-Functional Requirements

- **Performance**: Locale loading should not introduce significant delay in first render.
- **Security**: Localization must not alter authorization or data logic behavior.
- **Accessibility**: Localized text must remain readable and semantically labeled.
- **Reliability**: Missing keys should degrade predictably to default locale and emit diagnostics.

---

## User Stories

1. As a Portuguese-speaking user, I want to use the app in pt-BR so that reflection feels natural.
2. As an English-speaking user, I want complete UI coverage in English so that no key flows are blocked.

---

## Acceptance Criteria

### AC1: Locale-Specific Rendering
- **Given**: A user with locale set to pt-BR or en.
- **When**: They navigate MVP pages.
- **Then**: All visible core flow strings appear in the selected locale.

### AC2: Error and Validation Localization
- **Given**: A user triggers validation or API error.
- **When**: Error is displayed.
- **Then**: Message is rendered in active locale.

### AC3: Missing Key Fallback
- **Given**: A translation key is unavailable in selected locale.
- **When**: UI resolves that string.
- **Then**: Default locale string is shown and a warning is logged.

---

## Edge Cases & Constraints

### Edge Cases

| Scenario | Expected Behavior |
|----------|------------------|
| Partial translation coverage in release build | Missing keys fall back without breaking rendering. |
| Locale change during active session | Updated locale applies to next render cycle consistently. |
| Mixed hardcoded strings in a page | Considered defect; page fails localization QA criteria. |

### Constraints

- MVP supports exactly two locales.
- Local dictionary-based i18n approach for MVP simplicity.
- Content translations must preserve intent of behavioral prompts.

---

## Dependencies

### Prerequisites
- Core pages and flows implemented.
- Shared i18n utility and dictionary loading mechanism.

### Related Specs
- `specs/capture-inbox.md`
- `specs/guided-analysis-session.md`

---

## Revision History

| Date | Author | Changes |
|------|--------|---------|
| 2026-02-06 | AI + User | Initial draft |
