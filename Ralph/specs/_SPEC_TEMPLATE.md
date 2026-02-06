# Spec: <TOPIC_OF_CONCERN>
<!--
  SPECIFICATION TEMPLATE
  ======================
  One spec file per "Topic of Concern" within a Job to Be Done (JTBD).

  NAMING: specs/[topic-name].md (e.g., specs/authentication.md, specs/color-extraction.md)

  SCOPE TEST: "One Sentence Without 'And'"
  - Can you describe this topic in one sentence without conjoining unrelated capabilities?
  - GOOD: "The color extraction system analyzes images to identify dominant colors"
  - BAD: "The user system handles authentication, profiles, and billing" (should be 3 specs)

  GUIDELINES:
  - Keep specs focused on WHAT, not HOW (implementation details)
  - Include clear acceptance criteria
  - Define edge cases and constraints
  - Let Ralph determine exact implementation approach
  - Update specs if inconsistencies discovered (rare, use subagent)
-->

## Overview

**Topic**: <TOPIC_NAME>
**Parent JTBD**: <JOB_TO_BE_DONE>
**Priority**: <PRIORITY:High|Medium|Low>
**Status**: <STATUS:Draft|Ready|In Progress|Complete>

### Description

<DESCRIPTION>

<!--
  Describe what this feature/component does from the user's perspective.
  Focus on the problem being solved and the value delivered.
-->

---

## Requirements

### Functional Requirements

<!--
  What the system must DO. Be specific and testable.
  Use "The system shall..." or "Users can..." format.
-->

1. <REQUIREMENT_1>
2. <REQUIREMENT_2>
3. <REQUIREMENT_3>

### Non-Functional Requirements

<!--
  Quality attributes: performance, security, scalability, etc.
-->

- **Performance**: <PERFORMANCE_REQ>
- **Security**: <SECURITY_REQ>
- **Accessibility**: <A11Y_REQ>
- **Reliability**: <RELIABILITY_REQ>

---

## User Stories

<!--
  Format: "As a [role], I want [capability] so that [benefit]"
-->

1. As a <ROLE>, I want to <ACTION> so that <BENEFIT>.
2. As a <ROLE>, I want to <ACTION> so that <BENEFIT>.

---

## Acceptance Criteria

<!--
  CRITICAL: These define "done" for this spec.
  Be specific and measurable. Ralph uses these to verify implementation.
  Format: Given [context], When [action], Then [expected result]
-->

### AC1: <CRITERIA_NAME>
- **Given**: <PRECONDITION>
- **When**: <ACTION>
- **Then**: <EXPECTED_RESULT>

### AC2: <CRITERIA_NAME>
- **Given**: <PRECONDITION>
- **When**: <ACTION>
- **Then**: <EXPECTED_RESULT>

### AC3: <CRITERIA_NAME>
- **Given**: <PRECONDITION>
- **When**: <ACTION>
- **Then**: <EXPECTED_RESULT>

---

## Edge Cases & Constraints

<!--
  What happens in unusual situations? What are the boundaries?
-->

### Edge Cases

| Scenario | Expected Behavior |
|----------|------------------|
| <EDGE_CASE_1> | <BEHAVIOR_1> |
| <EDGE_CASE_2> | <BEHAVIOR_2> |
| <EDGE_CASE_3> | <BEHAVIOR_3> |

### Constraints

- <CONSTRAINT_1>
- <CONSTRAINT_2>
- <CONSTRAINT_3>

---

## Dependencies

<!--
  What must exist before this can be implemented?
  What other specs does this relate to?
-->

### Prerequisites
- <PREREQUISITE_1>
- <PREREQUISITE_2>

### Related Specs
- `specs/<RELATED_SPEC_1>.md`
- `specs/<RELATED_SPEC_2>.md`

---

## API / Interface (if applicable)

<!--
  Define inputs, outputs, and interfaces.
  This section is optional - include only if helpful.
-->

### Inputs
| Name | Type | Required | Description |
|------|------|----------|-------------|
| <INPUT_1> | <TYPE> | <YES/NO> | <DESC> |

### Outputs
| Name | Type | Description |
|------|------|-------------|
| <OUTPUT_1> | <TYPE> | <DESC> |

---

## Notes

<!--
  Additional context, references, or considerations.
  Design decisions, tradeoffs, alternatives considered.
-->

- <NOTE_1>
- <NOTE_2>

---

## Revision History

| Date | Author | Changes |
|------|--------|---------|
| <DATE> | <AUTHOR> | Initial draft |
