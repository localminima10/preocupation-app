# Ralph Setup Verification Checklist

> **For**: AI Agent
> **Purpose**: After populating Ralph files, use this checklist to verify everything is correct
> **When**: Run through this ENTIRE checklist before declaring setup complete

---

## Instructions for AI

1. Go through EVERY item in this checklist
2. Mark items as ✅ PASS or ❌ FAIL
3. For any FAIL, fix the issue before proceeding
4. Do not skip any section
5. Report results to the human when complete

---

## Section 1: File Existence

Verify all required files exist:

| File | Required | Check |
|------|----------|-------|
| `Ralph/loop.sh` | ✅ Yes | [ ] EXISTS |
| `Ralph/PROMPT_plan.md` | ✅ Yes | [ ] EXISTS |
| `Ralph/PROMPT_build.md` | ✅ Yes | [ ] EXISTS |
| `Ralph/AGENTS.md` | ✅ Yes | [ ] EXISTS |
| `Ralph/IMPLEMENTATION_PLAN.md` | ✅ Yes | [ ] EXISTS |
| `Ralph/loop.config` | ⚠️ Recommended | [ ] EXISTS |
| `Ralph/specs/` directory | ✅ Yes | [ ] EXISTS |
| `Ralph/specs/*.md` (at least 1 spec) | ✅ Yes | [ ] EXISTS |

**Action if FAIL**: Create the missing file using the appropriate template.

---

## Section 2: Placeholder Verification

Search for any remaining `{{PLACEHOLDER}}` values that were not replaced.

### Check Command
```bash
grep -r "{{" Ralph/*.md Ralph/specs/*.md 2>/dev/null | grep -v "_SPEC_TEMPLATE.md"
```

### Expected Result
**ZERO matches** in active files. (`_SPEC_TEMPLATE.md` is a template and may use markers.)

### Files to Check Individually

| File | Placeholders to Verify Replaced |
|------|--------------------------------|
| `loop.sh` | `{{PROJECT_NAME}}`, `{{SOURCE_DIR}}`, `{{PRIMARY_MODEL}}`, `{{AUTO_PUSH}}`, `{{VERBOSE}}` |
| `PROMPT_plan.md` | No unresolved placeholders; project goal and real paths configured |
| `PROMPT_build.md` | No unresolved placeholders; paths aligned with planning prompt |
| `AGENTS.md` | All `{{COMMAND}}` placeholders, `{{PROJECT_NAME}}`, `{{LANGUAGE}}`, `{{FRAMEWORK}}` |
| Each spec file | All `{{PLACEHOLDER}}` values |

**Action if FAIL**: Replace remaining placeholders with actual values.

---

## Section 3: loop.sh Verification

### 3.1 Executable Permission
```bash
ls -la Ralph/loop.sh
```
**Expected**: `-rwx------` (must have `x` permission)

**Action if FAIL**: `chmod +x Ralph/loop.sh`

### 3.2 Configuration Values
Open `loop.config` (preferred) or `loop.sh` defaults and verify:

| Variable | Check |
|----------|-------|
| `PROJECT_NAME` | [ ] Set to actual project name (not placeholder) |
| `SOURCE_DIR` | [ ] Points to actual source directory (relative to Ralph folder) |
| `PRIMARY_MODEL` | [ ] Set to "opus" or "sonnet" |
| `AUTO_PUSH` | [ ] Set to "true" or "false" |
| `VERBOSE` | [ ] Set to "true" or "false" |

### 3.3 Path Validation
Verify `SOURCE_DIR` path actually exists:
```bash
cd Ralph && ls -la [SOURCE_DIR_VALUE]
```
**Expected**: Directory listing (not "No such file or directory")

**Action if FAIL**: Correct the SOURCE_DIR path.

---

## Section 4: PROMPT Files Verification

### 4.1 PROMPT_plan.md Content Check

| Element | Requirement | Check |
|---------|-------------|-------|
| Phase 0 sections | Must have 0a, 0b, 0c orientation steps | [ ] PRESENT |
| Phase 1 | Gap analysis instructions | [ ] PRESENT |
| Guardrails | Numbered items (99999...) | [ ] PRESENT |
| Ultimate Goal | Project-specific goal statement | [ ] PRESENT |
| "Plan only" instruction | Must say NOT to implement | [ ] PRESENT |
| Subagent instructions | References to parallel subagents | [ ] PRESENT |

### 4.2 PROMPT_build.md Content Check

| Element | Requirement | Check |
|---------|-------------|-------|
| Phase 0 sections | Must have 0a, 0b, 0c orientation steps | [ ] PRESENT |
| Task selection | Instructions to pick most important task | [ ] PRESENT |
| Search instruction | "don't assume not implemented" phrase | [ ] PRESENT |
| Validation phase | Instructions to run tests | [ ] PRESENT |
| Commit instructions | git add, commit, push | [ ] PRESENT |
| Guardrails | Numbered items (99999...) | [ ] PRESENT |
| AGENTS.md reference | Reference to check AGENTS.md for commands | [ ] PRESENT |

### 4.3 Path Consistency
Verify paths match between files:

| Path Variable | PROMPT_plan.md | PROMPT_build.md | Must Match |
|---------------|----------------|-----------------|------------|
| SOURCE_DIR (or equivalent source path) | [ ] Value: ___ | [ ] Value: ___ | [ ] MATCH |
| SPECS_DIR (or equivalent specs path) | [ ] Value: ___ | [ ] Value: ___ | [ ] MATCH |
| SHARED_LIB_DIR (or equivalent shared-lib path) | [ ] Value: ___ | [ ] Value: ___ | [ ] MATCH |

**Action if FAIL**: Ensure paths are consistent across both files.

---

## Section 5: AGENTS.md Verification

### 5.1 Line Count Check
```bash
wc -l Ralph/AGENTS.md
```
**Expected**: Under 80 lines (ideally ~60)

**Action if FAIL**: Trim non-essential content. Move progress/status to IMPLEMENTATION_PLAN.md.

### 5.2 Required Sections

| Section | Purpose | Check |
|---------|---------|-------|
| Build commands | How to build the project | [ ] PRESENT |
| Test commands | How to run tests | [ ] PRESENT |
| Validation commands | Type check, lint (if applicable) | [ ] PRESENT |
| Codebase patterns | Key patterns to follow | [ ] PRESENT |

### 5.3 Command Validity
Test each command manually:

| Command | Test Result | Check |
|---------|-------------|-------|
| Install dependencies | [ ] Runs without error | [ ] PASS |
| Build | [ ] Runs without error | [ ] PASS |
| Test | [ ] Runs (may fail, but command works) | [ ] PASS |
| Type check | [ ] Runs or N/A | [ ] PASS |
| Lint | [ ] Runs or N/A | [ ] PASS |

**Action if FAIL**: Fix the command or remove if not applicable.

### 5.4 Content Appropriateness
Verify AGENTS.md contains ONLY operational information:

| Should NOT Contain | Check |
|--------------------|-------|
| Progress updates | [ ] NOT PRESENT |
| Status notes | [ ] NOT PRESENT |
| Completed task lists | [ ] NOT PRESENT |
| Changelogs | [ ] NOT PRESENT |
| Detailed documentation | [ ] NOT PRESENT |

**Action if FAIL**: Move inappropriate content to IMPLEMENTATION_PLAN.md or delete.

---

## Section 6: Specs Verification

### 6.1 Spec File Count
```bash
ls Ralph/specs/*.md | grep -v "_SPEC_TEMPLATE" | wc -l
```
**Expected**: At least 1 spec file (excluding template)

### 6.2 Each Spec File Must Have

For EACH spec file in `Ralph/specs/` (excluding _SPEC_TEMPLATE.md):

| Element | Requirement | Check |
|---------|-------------|-------|
| Overview section | Topic name, JTBD, status | [ ] PRESENT |
| Requirements | At least 2-3 specific requirements | [ ] PRESENT |
| Acceptance criteria | At least 1 AC with Given/When/Then | [ ] PRESENT |
| No placeholders | No `{{}}` remaining | [ ] VERIFIED |

### 6.3 Topic Scope Test
For each spec, verify it passes the "One Sentence Without 'And'" test:

| Spec File | Can describe in one sentence without "and"? | Check |
|-----------|---------------------------------------------|-------|
| [spec1.md] | [ ] YES - focused topic | [ ] PASS |
| [spec2.md] | [ ] YES - focused topic | [ ] PASS |
| ... | ... | ... |

**Action if FAIL**: Split spec into multiple focused specs.

### 6.4 Acceptance Criteria Quality

For each spec, verify acceptance criteria are:

| Quality Check | Requirement |
|---------------|-------------|
| Specific | Not vague ("works correctly" ❌, "returns list of 5-10 colors" ✅) |
| Testable | Can write a test to verify |
| Complete | Covers the main functionality |
| Edge cases | At least considers edge cases |

---

## Section 7: Git Verification

### 7.1 Git Initialized
```bash
git status
```
**Expected**: Shows git status (not "not a git repository")

**Action if FAIL**: `git init`

### 7.2 Remote Configured
```bash
git remote -v
```
**Expected**: Shows at least one remote (origin) **if `AUTO_PUSH=true`**

**Action if FAIL**:
- If `AUTO_PUSH=true`: `git remote add origin [URL]`
- If `AUTO_PUSH=false`: mark as informational, not blocking

### 7.3 Working Directory Clean
```bash
git status --porcelain
```
**Expected**: Empty output (no uncommitted changes)

**Action if FAIL**: Commit or stash changes before running Ralph.

### 7.4 Current Branch
```bash
git branch --show-current
```
**Document**: Current branch is: _______________

**Consider**: Should Ralph run on a feature branch?

---

## Section 8: Backpressure Verification

This is CRITICAL. Weak backpressure = weak results.

### 8.1 Test Suite Exists
```bash
# Run the test command from AGENTS.md
[TEST_COMMAND]
```

| Result | Status |
|--------|--------|
| Tests run and produce output | [ ] PASS |
| Tests exist but some fail | [ ] ACCEPTABLE (Ralph can fix) |
| No tests found | [ ] FAIL - must create tests |
| Command not found | [ ] FAIL - fix AGENTS.md |

### 8.2 Type Checking (if applicable)
```bash
# Run the typecheck command from AGENTS.md
[TYPECHECK_COMMAND]
```

| Result | Status |
|--------|--------|
| Type check runs | [ ] PASS |
| Not applicable (no types) | [ ] N/A |
| Command fails | [ ] FAIL - fix command or remove |

### 8.3 Linting (if applicable)
```bash
# Run the lint command from AGENTS.md
[LINT_COMMAND]
```

| Result | Status |
|--------|--------|
| Linting runs | [ ] PASS |
| Not applicable | [ ] N/A |
| Command fails | [ ] FAIL - fix command or remove |

### 8.4 Build (if applicable)
```bash
# Run the build command from AGENTS.md
[BUILD_COMMAND]
```

| Result | Status |
|--------|--------|
| Build succeeds | [ ] PASS |
| Build fails | [ ] Need to fix before Ralph |
| No build step | [ ] N/A |

---

## Section 9: Cross-Reference Verification

### 9.1 Paths Match Reality

| Configured Path | Actually Exists? | Check |
|-----------------|------------------|-------|
| SOURCE_DIR in prompts | [ ] Directory exists | [ ] PASS |
| SHARED_LIB_DIR in prompts | [ ] Directory exists | [ ] PASS |
| SPECS_DIR in prompts | [ ] Directory exists | [ ] PASS |

### 9.2 Specs Cover Project

Compare specs against project documentation:

| From Project Docs | Covered by Spec? | Check |
|-------------------|------------------|-------|
| [Feature/Requirement 1] | [ ] Yes - specs/[file].md | [ ] COVERED |
| [Feature/Requirement 2] | [ ] Yes - specs/[file].md | [ ] COVERED |
| ... | ... | ... |

**Action if FAIL**: Create missing spec files.

### 9.3 AGENTS.md Matches Tech Stack

| Tech Stack Element | Reflected in AGENTS.md? | Check |
|--------------------|-------------------------|-------|
| Package manager | [ ] Commands use correct PM | [ ] PASS |
| Test framework | [ ] Test command correct | [ ] PASS |
| Build tool | [ ] Build command correct | [ ] PASS |

---

## Section 10: Final Sanity Checks

### 10.1 Read-Through Test
Read through each file as if you were Ralph starting a loop:

1. [ ] PROMPT (plan or build) makes sense and has clear instructions
2. [ ] AGENTS.md has the info needed to build/test
3. [ ] Specs are clear about what needs to be built
4. [ ] No circular references or contradictions

### 10.2 Completeness Check
Could Ralph successfully:

| Task | Possible with Current Setup? | Check |
|------|------------------------------|-------|
| Understand what to build | [ ] Yes - specs are clear | [ ] PASS |
| Know how to build/test | [ ] Yes - AGENTS.md has commands | [ ] PASS |
| Validate its work | [ ] Yes - tests exist | [ ] PASS |
| Commit and continue | [ ] Yes - git is ready | [ ] PASS |

### 10.3 Potential Issues Scan

Review for common issues:

| Issue | Check |
|-------|-------|
| Circular dependencies in specs | [ ] NOT FOUND |
| Conflicting requirements | [ ] NOT FOUND |
| Missing prerequisite specs | [ ] NOT FOUND |
| Vague acceptance criteria | [ ] NOT FOUND |
| Commands that require user input | [ ] NOT FOUND |
| Hardcoded paths that won't work | [ ] NOT FOUND |

---

## Verification Summary

### Results Overview

| Section | Status |
|---------|--------|
| 1. File Existence | [ ] ALL PASS |
| 2. Placeholder Verification | [ ] ALL PASS |
| 3. loop.sh Verification | [ ] ALL PASS |
| 4. PROMPT Files Verification | [ ] ALL PASS |
| 5. AGENTS.md Verification | [ ] ALL PASS |
| 6. Specs Verification | [ ] ALL PASS |
| 7. Git Verification | [ ] ALL PASS |
| 8. Backpressure Verification | [ ] ALL PASS |
| 9. Cross-Reference Verification | [ ] ALL PASS |
| 10. Final Sanity Checks | [ ] ALL PASS |

### Overall Status

- [ ] **READY TO RUN** - All sections pass
- [ ] **NEEDS FIXES** - See failed items above

### Issues Found (if any)

List any issues that need human decision:

1. _______________
2. _______________
3. _______________

---

## Report to Human

When verification is complete, report to the human:

```
## Ralph Setup Verification Complete

**Overall Status**: [READY TO RUN / NEEDS FIXES]

### Summary
- Files: [X/X pass]
- Placeholders: [All replaced / X remaining]
- Commands: [All working / X need fixes]
- Specs: [X specs covering X topics]
- Git: [Ready / Needs setup]
- Backpressure: [Strong / Weak / Missing]

### Issues Requiring Attention
[List any issues, or "None - ready to proceed"]

### Recommendation
[Ready to run `./loop.sh plan` / Need to fix X before proceeding]
```

---

## Post-Verification: First Run Protocol

After passing verification, recommend this first run protocol:

1. **Run planning mode first**:
   ```bash
   cd Ralph && ./loop.sh plan
   ```

2. **Review the generated plan** before building

3. **Start building with limited iterations**:
   ```bash
   cd Ralph && ./loop.sh 5
   ```

4. **Monitor the first 5 iterations** for issues

5. **If all good, continue**:
   ```bash
   cd Ralph && ./loop.sh 20
   ```

This gradual approach catches issues early.
