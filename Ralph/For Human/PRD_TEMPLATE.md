# PRD Template

> **Purpose**: This template shows the expected output format from the PRD interview
> **Usage**: AI generates this format after interviewing you
> **Note**: All `{{PLACEHOLDER}}` values are filled by the AI based on interview answers

---

# {{PROJECT_NAME}} - Product Requirements Document

**Version**: 1.0
**Created**: {{DATE}}
**Status**: {{STATUS:Draft|Ready for Development}}

---

## 1. Project Overview

### One-Liner
{{ONE_SENTENCE_DESCRIPTION}}

### Problem Statement
{{PROBLEM_DESCRIPTION}}

**Who has this problem**: {{WHO_HAS_PROBLEM}}
**Current solutions**: {{CURRENT_ALTERNATIVES}}
**Why they fall short**: {{WHY_ALTERNATIVES_FAIL}}

### Solution
{{SOLUTION_DESCRIPTION}}

---

## 2. Target Users

### Primary User
**Who**: {{PRIMARY_USER_DESCRIPTION}}
**Their goal**: {{PRIMARY_USER_GOAL}}
**Current pain**: {{PRIMARY_USER_PAIN}}

### Secondary Users (if applicable)
{{SECONDARY_USERS_OR_NONE}}

### User Journey
1. **Discovery**: How do they find this? {{DISCOVERY}}
2. **First Use**: What's their first action? {{FIRST_USE}}
3. **Aha Moment**: When do they "get it"? {{AHA_MOMENT}}
4. **Habit**: What brings them back? {{RETENTION_HOOK}}

---

## 3. Core Value Proposition

### Value Statement
{{VALUE_PROPOSITION}}

### Key Benefits
1. {{BENEFIT_1}}
2. {{BENEFIT_2}}
3. {{BENEFIT_3}}

### What This Is NOT
- {{NOT_THIS_1}}
- {{NOT_THIS_2}}

---

## 4. Jobs to Be Done (JTBD)

High-level user needs this product addresses:

### JTBD 1: {{JTBD_1_NAME}}
**When**: {{SITUATION}}
**I want to**: {{MOTIVATION}}
**So that**: {{OUTCOME}}

### JTBD 2: {{JTBD_2_NAME}}
**When**: {{SITUATION}}
**I want to**: {{MOTIVATION}}
**So that**: {{OUTCOME}}

### JTBD 3: {{JTBD_3_NAME}}
**When**: {{SITUATION}}
**I want to**: {{MOTIVATION}}
**So that**: {{OUTCOME}}

---

## 5. Features by Topic of Concern

> Each topic becomes a separate Ralph spec file

---

### Topic 1: {{TOPIC_1_NAME}}

**Parent JTBD**: {{RELATED_JTBD}}
**Priority**: {{PRIORITY:High|Medium|Low}}
**MVP**: {{YES_OR_NO}}

#### Description
{{TOPIC_1_DESCRIPTION}}

#### Requirements
1. {{REQUIREMENT_1}}
2. {{REQUIREMENT_2}}
3. {{REQUIREMENT_3}}

#### Acceptance Criteria

**AC1: {{AC_NAME}}**
- Given: {{PRECONDITION}}
- When: {{ACTION}}
- Then: {{EXPECTED_RESULT}}

**AC2: {{AC_NAME}}**
- Given: {{PRECONDITION}}
- When: {{ACTION}}
- Then: {{EXPECTED_RESULT}}

#### Edge Cases
- {{EDGE_CASE_1}}: {{HANDLING}}
- {{EDGE_CASE_2}}: {{HANDLING}}

#### Dependencies
- Requires: {{DEPENDENCIES_OR_NONE}}

---

### Topic 2: {{TOPIC_2_NAME}}

**Parent JTBD**: {{RELATED_JTBD}}
**Priority**: {{PRIORITY:High|Medium|Low}}
**MVP**: {{YES_OR_NO}}

#### Description
{{TOPIC_2_DESCRIPTION}}

#### Requirements
1. {{REQUIREMENT_1}}
2. {{REQUIREMENT_2}}
3. {{REQUIREMENT_3}}

#### Acceptance Criteria

**AC1: {{AC_NAME}}**
- Given: {{PRECONDITION}}
- When: {{ACTION}}
- Then: {{EXPECTED_RESULT}}

**AC2: {{AC_NAME}}**
- Given: {{PRECONDITION}}
- When: {{ACTION}}
- Then: {{EXPECTED_RESULT}}

#### Edge Cases
- {{EDGE_CASE_1}}: {{HANDLING}}
- {{EDGE_CASE_2}}: {{HANDLING}}

#### Dependencies
- Requires: {{DEPENDENCIES_OR_NONE}}

---

### Topic 3: {{TOPIC_3_NAME}}

**Parent JTBD**: {{RELATED_JTBD}}
**Priority**: {{PRIORITY:High|Medium|Low}}
**MVP**: {{YES_OR_NO}}

#### Description
{{TOPIC_3_DESCRIPTION}}

#### Requirements
1. {{REQUIREMENT_1}}
2. {{REQUIREMENT_2}}
3. {{REQUIREMENT_3}}

#### Acceptance Criteria

**AC1: {{AC_NAME}}**
- Given: {{PRECONDITION}}
- When: {{ACTION}}
- Then: {{EXPECTED_RESULT}}

#### Edge Cases
- {{EDGE_CASE_1}}: {{HANDLING}}

#### Dependencies
- Requires: {{DEPENDENCIES_OR_NONE}}

---

*[Add more topics as needed - one per distinct feature area]*

---

## 6. Technical Considerations

### Tech Stack

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Frontend | {{FRONTEND}} | {{REASON}} |
| Backend | {{BACKEND}} | {{REASON}} |
| Database | {{DATABASE}} | {{REASON}} |
| Hosting | {{HOSTING}} | {{REASON}} |
| Auth | {{AUTH}} | {{REASON}} |

### Integrations

| Service | Purpose | Priority |
|---------|---------|----------|
| {{SERVICE_1}} | {{PURPOSE}} | {{MVP/Later}} |
| {{SERVICE_2}} | {{PURPOSE}} | {{MVP/Later}} |

### Constraints

- {{CONSTRAINT_1}}
- {{CONSTRAINT_2}}
- {{CONSTRAINT_3}}

### Technical Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| {{RISK_1}} | {{H/M/L}} | {{H/M/L}} | {{MITIGATION}} |
| {{RISK_2}} | {{H/M/L}} | {{H/M/L}} | {{MITIGATION}} |

---

## 7. MVP Scope

### What's IN MVP (v1.0)

| Feature | Topic | Why MVP |
|---------|-------|---------|
| {{FEATURE_1}} | {{TOPIC}} | {{REASON}} |
| {{FEATURE_2}} | {{TOPIC}} | {{REASON}} |
| {{FEATURE_3}} | {{TOPIC}} | {{REASON}} |

### What's OUT of MVP (Later Versions)

| Feature | Version | Why Deferred |
|---------|---------|--------------|
| {{FEATURE_A}} | v1.1 | {{REASON}} |
| {{FEATURE_B}} | v2.0 | {{REASON}} |
| {{FEATURE_C}} | v2.0 | {{REASON}} |

### MVP Success Criteria

The MVP is successful when:
1. {{SUCCESS_CRITERIA_1}}
2. {{SUCCESS_CRITERIA_2}}
3. {{SUCCESS_CRITERIA_3}}

---

## 8. Success Metrics

### Key Metrics

| Metric | Target | How to Measure |
|--------|--------|----------------|
| {{METRIC_1}} | {{TARGET}} | {{MEASUREMENT}} |
| {{METRIC_2}} | {{TARGET}} | {{MEASUREMENT}} |
| {{METRIC_3}} | {{TARGET}} | {{MEASUREMENT}} |

### Qualitative Success Indicators

- {{QUALITATIVE_1}}
- {{QUALITATIVE_2}}

---

## 9. Open Questions & Decisions

### Unresolved Questions

| Question | Options | Decision Needed By |
|----------|---------|-------------------|
| {{QUESTION_1}} | {{OPTIONS}} | {{TIMELINE}} |
| {{QUESTION_2}} | {{OPTIONS}} | {{TIMELINE}} |

### Assumptions Made

| Assumption | Risk if Wrong | Validation Plan |
|------------|---------------|-----------------|
| {{ASSUMPTION_1}} | {{RISK}} | {{VALIDATION}} |
| {{ASSUMPTION_2}} | {{RISK}} | {{VALIDATION}} |

---

## 10. Topics Summary (for Ralph Specs)

Quick reference for creating spec files:

| Topic | Spec File | Priority | MVP | Dependencies |
|-------|-----------|----------|-----|--------------|
| {{TOPIC_1}} | `specs/{{topic-1}}.md` | {{P}} | {{Y/N}} | {{DEPS}} |
| {{TOPIC_2}} | `specs/{{topic-2}}.md` | {{P}} | {{Y/N}} | {{DEPS}} |
| {{TOPIC_3}} | `specs/{{topic-3}}.md` | {{P}} | {{Y/N}} | {{DEPS}} |
| {{TOPIC_4}} | `specs/{{topic-4}}.md` | {{P}} | {{Y/N}} | {{DEPS}} |

### Suggested Implementation Order

1. {{FIRST_TOPIC}} - Foundation, no dependencies
2. {{SECOND_TOPIC}} - Depends on #1
3. {{THIRD_TOPIC}} - Can parallel with #2
4. {{FOURTH_TOPIC}} - Requires #1, #2

---

## Appendix A: Glossary

| Term | Definition |
|------|------------|
| {{TERM_1}} | {{DEFINITION}} |
| {{TERM_2}} | {{DEFINITION}} |

---

## Appendix B: References

- {{REFERENCE_1}}
- {{REFERENCE_2}}

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | {{DATE}} | {{AUTHOR}} | Initial PRD |

---

*Generated via PRD Interview Process*
