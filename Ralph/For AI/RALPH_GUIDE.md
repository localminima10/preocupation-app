# The Ralph Wiggum Method: Complete AI Reference Guide

> **Purpose**: This document provides everything an AI agent needs to understand, set up, and execute Ralph loops correctly. Read this document completely before attempting to configure or run Ralph.

---

## Table of Contents

1. [What is Ralph?](#1-what-is-ralph)
2. [Core Philosophy](#2-core-philosophy)
3. [How Ralph Works](#3-how-ralph-works)
4. [The File System](#4-the-file-system)
5. [Setting Up Ralph](#5-setting-up-ralph)
6. [Running Ralph](#6-running-ralph)
7. [Writing Effective Specs](#7-writing-effective-specs)
8. [Writing Effective Prompts](#8-writing-effective-prompts)
9. [The AGENTS.md File](#9-the-agentsmd-file)
10. [Backpressure: The Key to Success](#10-backpressure-the-key-to-success)
11. [Common Failures and How to Avoid Them](#11-common-failures-and-how-to-avoid-them)
12. [The Complete Workflow](#12-the-complete-workflow)
13. [Checklist for AI Agents](#13-checklist-for-ai-agents)

---

## 1. What is Ralph?

Ralph (named after Ralph Wiggum from The Simpsons) is an autonomous AI coding methodology created by Geoffrey Huntley. It runs AI coding agents in automated loops until specifications are fulfilled.

### The Core Mechanism

At its simplest, Ralph is a bash loop:

```bash
while :; do cat PROMPT.md | claude ; done
```

This loop:
1. Feeds a prompt to an AI agent (Claude, Codex, etc.)
2. The agent completes one task, commits, and exits
3. The loop immediately restarts with fresh context
4. The agent reads the current state from disk and picks the next task
5. Repeat until all tasks are complete

### Why It Works

1. **Fresh Context Each Iteration**: Each loop starts clean, avoiding context pollution
2. **State Persists on Disk**: Progress is saved in files and git, not in memory
3. **Self-Correcting**: Multiple iterations allow the AI to fix its own mistakes
4. **Backpressure**: Tests/builds reject invalid work, forcing corrections

---

## 2. Core Philosophy

### "Sit on the loop, not in it"

Your job is to engineer the setup and environment, then let Ralph work autonomously. You observe and course-correct, but you don't do the work.

### Key Principles

| Principle | Explanation |
|-----------|-------------|
| **Context is everything** | Each iteration must start with a known, clean state. Progress lives in files, not context. |
| **Let Ralph Ralph** | Trust the AI's ability to self-identify, self-correct, and self-improve through iteration. |
| **Backpressure is critical** | Tests, type checks, and builds create gates that reject invalid work. |
| **The plan is disposable** | If Ralph goes off track, regenerate the plan. It's cheap compared to wasted iterations. |
| **Tune like a guitar** | Observe failure patterns, then add guardrails reactively. Don't over-prescribe upfront. |

### What Ralph Is NOT

- Ralph is NOT a one-shot code generator
- Ralph is NOT a chatbot you interact with during implementation
- Ralph is NOT magic - it requires proper setup and backpressure
- Ralph is NOT safe without sandboxing (runs with `--dangerously-skip-permissions`)

---

## 3. How Ralph Works

### Three Phases, Two Prompts, One Loop

```
┌─────────────────────────────────────────────────────────────────────────┐
│ PHASE 1: DEFINE REQUIREMENTS (Human + AI Conversation)                  │
│                                                                         │
│   Discuss ideas → Identify JTBD → Break into Topics → Write Specs      │
│                                                                         │
│   Output: specs/*.md files                                              │
└─────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────┐
│ PHASE 2: PLANNING MODE (Run loop with PROMPT_plan.md)                   │
│                                                                         │
│   Read specs → Study existing code → Gap analysis → Generate plan      │
│                                                                         │
│   Output: IMPLEMENTATION_PLAN.md (prioritized task list)                │
│   Rule: NO implementation, NO code changes, ONLY planning               │
└─────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────┐
│ PHASE 3: BUILDING MODE (Run loop with PROMPT_build.md)                  │
│                                                                         │
│   ┌───────────────────────────────────────────────────────────────┐    │
│   │ Each Iteration (Fresh Context):                               │    │
│   │                                                               │    │
│   │ 1. ORIENT    - Study specs, plan, codebase patterns          │    │
│   │ 2. SELECT    - Pick the most important task from plan        │    │
│   │ 3. SEARCH    - Verify current state (don't assume!)          │    │
│   │ 4. IMPLEMENT - Make changes using subagents                  │    │
│   │ 5. VALIDATE  - Run tests/build (backpressure)                │    │
│   │ 6. UPDATE    - Mark task done, note discoveries              │    │
│   │ 7. COMMIT    - git add, commit, push                         │    │
│   │ 8. EXIT      - Context cleared, loop restarts                │    │
│   └───────────────────────────────────────────────────────────────┘    │
│                                                                         │
│   Output: Working code, updated plan, git history                       │
└─────────────────────────────────────────────────────────────────────────┘
```

### Context Management

**What Loads Each Iteration:**
- PROMPT.md (plan or build version)
- AGENTS.md (operational guide)
- specs/* (requirements - read via subagents)
- IMPLEMENTATION_PLAN.md (current state - read from disk)

**What Persists Between Iterations:**
- Files on disk (source code, plan, specs)
- Git history (commits)
- AGENTS.md learnings

**What Does NOT Persist:**
- Conversation context
- In-memory state
- Previous reasoning

---

## 4. The File System

### Required Structure

```
project-root/
├── Ralph/                      # Ralph configuration folder
│   ├── loop.sh                 # The loop orchestrator script
│   ├── PROMPT_plan.md          # Planning mode instructions
│   ├── PROMPT_build.md         # Building mode instructions
│   ├── AGENTS.md               # Operational guide (HOW to build/test)
│   ├── IMPLEMENTATION_PLAN.md  # Task list (WHAT to do next)
│   └── specs/                  # Requirement specifications
│       ├── feature-a.md        # One spec per topic of concern
│       ├── feature-b.md
│       └── ...
├── src/                        # Application source code
└── src/lib/                    # Shared utilities (optional but recommended)
```

### File Purposes

| File | Purpose | Who Writes It | Loaded Each Iteration |
|------|---------|---------------|----------------------|
| `loop.sh` | Orchestrates the loop | Human (once) | N/A (runs the loop) |
| `PROMPT_plan.md` | Instructions for planning | Human (once) | Yes (in plan mode) |
| `PROMPT_build.md` | Instructions for building | Human (once) | Yes (in build mode) |
| `AGENTS.md` | How to build/test the project | Human + Ralph | Yes (always) |
| `IMPLEMENTATION_PLAN.md` | What to do next | Ralph (generated) | Yes (read from disk) |
| `specs/*.md` | What to build (requirements) | Human | Yes (via subagents) |

### Critical Rules

1. **AGENTS.md must stay brief** (~60 lines max). A bloated AGENTS.md pollutes every iteration's context.

2. **IMPLEMENTATION_PLAN.md is disposable**. Regenerate it if Ralph goes off track.

3. **Specs are source of truth**. They define what "done" looks like.

4. **Progress belongs in IMPLEMENTATION_PLAN.md**, not AGENTS.md.

---

## 5. Setting Up Ralph

### Step-by-Step Setup Process

#### Step 1: Prerequisites

Ensure you have:
- [ ] Claude Code CLI installed and authenticated
- [ ] Git repository initialized
- [ ] Git remote configured (for pushing)
- [ ] Test framework set up
- [ ] Type checking configured (if applicable)
- [ ] Linting configured (if applicable)

#### Step 2: Create the Ralph Folder

```bash
mkdir -p Ralph/specs
```

#### Step 3: Create/Populate Required Files

**A. loop.sh** - Copy the template and configure:
```bash
# Key configurations to set:
PROJECT_NAME="YourProject"
SOURCE_DIR="../src"           # Path to source code from Ralph folder
PRIMARY_MODEL="opus"          # or "sonnet" for speed
AUTO_PUSH="true"              # Push after each iteration
```

Make it executable:
```bash
chmod +x Ralph/loop.sh
```

**B. PROMPT_plan.md** - Configure paths and goal:
```markdown
# Replace these placeholders:
{{PROJECT_GOAL}}     → "Build a video clip management app"
{{SOURCE_DIR}}       → "../src"
{{SPECS_DIR}}        → "specs"
{{SHARED_LIB_DIR}}   → "../src/lib"
```

**C. PROMPT_build.md** - Configure same paths as planning prompt.

**D. AGENTS.md** - Add your actual commands:
```markdown
## Build & Run
npm install
npm run build
npm run dev

## Validation Commands
npm test                    # Run all tests
npm run test:watch          # Watch mode
npm run typecheck           # Type checking
npm run lint                # Linting
```

**E. specs/*.md** - Create one spec per feature/topic:
```bash
# Use the template
cp specs/_SPEC_TEMPLATE.md specs/your-feature.md
# Edit with your requirements
```

#### Step 4: Verify Setup

Before running, confirm:
- [ ] `loop.sh` is executable
- [ ] All `{{PLACEHOLDER}}` values are replaced
- [ ] AGENTS.md has working commands (test them manually!)
- [ ] At least one spec file exists
- [ ] Git is clean (no uncommitted changes)

---

## 6. Running Ralph

### Planning Mode

Generates or updates IMPLEMENTATION_PLAN.md based on gap analysis.

```bash
cd Ralph
./loop.sh plan        # Unlimited iterations
./loop.sh plan 3      # Max 3 iterations
```

**When to use Planning Mode:**
- Starting a new project
- After significant spec changes
- When the plan feels stale or wrong
- When Ralph has gone off track

**Expected Output:**
- Updated IMPLEMENTATION_PLAN.md with prioritized tasks
- NO code changes
- NO commits (planning only)

### Building Mode

Implements tasks from the plan, one per iteration.

```bash
cd Ralph
./loop.sh             # Unlimited iterations (stop with Ctrl+C)
./loop.sh 20          # Max 20 iterations
```

**What Happens Each Iteration:**
1. Agent reads plan, picks most important task
2. Searches codebase to verify current state
3. Implements the task
4. Runs tests (backpressure)
5. Updates plan, commits, pushes
6. Exits → Loop restarts with fresh context

**Stopping the Loop:**
- `Ctrl+C` - Graceful stop
- Max iterations reached
- All tasks completed (agent finds nothing to do)

### Recovery Commands

```bash
# Undo last commit if something went wrong
git reset --hard HEAD~1

# Regenerate plan from scratch
./loop.sh plan

# Check what Ralph did
git log --oneline -10
git diff HEAD~1
```

---

## 7. Writing Effective Specs

### The Topic of Concern Rule

Each spec should cover ONE topic of concern. Use the "One Sentence Without 'And'" test:

✅ **Good**: "The authentication system handles user login and session management"
❌ **Bad**: "The user system handles authentication, profiles, and billing" → Should be 3 specs

### Spec Structure

```markdown
# Spec: [Topic Name]

## Overview
Brief description of what this feature does.

## Requirements
1. The system shall [specific, testable requirement]
2. Users can [action] to [outcome]

## Acceptance Criteria
### AC1: [Name]
- Given: [precondition]
- When: [action]
- Then: [expected result]

## Edge Cases
| Scenario | Expected Behavior |
|----------|-------------------|
| Empty input | Show validation error |

## Dependencies
- Requires: [other spec]
```

### Key Points

1. **Be specific and testable** - Vague specs lead to vague implementations
2. **Include acceptance criteria** - These define "done"
3. **Document edge cases** - Ralph will implement them if you specify them
4. **Note dependencies** - Helps Ralph prioritize correctly

---

## 8. Writing Effective Prompts

### Prompt Structure

Both PROMPT_plan.md and PROMPT_build.md follow this structure:

```
Phase 0: Orientation (0a, 0b, 0c...)
  - Study specs
  - Study current plan
  - Study source code patterns

Phase 1-4: Main Instructions
  - What to do
  - How to validate
  - When/how to commit

Guardrails (99999... numbering)
  - Critical invariants
  - Higher number = more critical
```

### Key Language Patterns

Use these exact phrases (tested and proven effective):

| Phrase | Purpose |
|--------|---------|
| "study" | Better than "read" or "look at" |
| "don't assume not implemented" | **CRITICAL** - prevents duplicate work |
| "using parallel subagents" | Enables parallelization |
| "up to N subagents" | Controls resource usage |
| "only 1 subagent for build/tests" | Controls backpressure |
| "Ultrathink" | Triggers deep reasoning |
| "capture the why" | Ensures documentation |
| "keep it up to date" | Maintains plan currency |
| "resolve them or document them" | Handles discovered issues |

### The Guardrail Numbering System

Guardrails are numbered with increasing 9s to indicate criticality:

```markdown
99999. Important: [less critical]
999999. Important: [more critical]
9999999. IMPORTANT: [very critical]
99999999999. CRITICAL: [most critical]
```

This ensures the most critical rules have the most visual weight and are harder to miss.

---

## 9. The AGENTS.md File

### Purpose

AGENTS.md is the "heart of the loop" - loaded every single iteration. It tells Ralph HOW to operate on this specific project.

### What Belongs in AGENTS.md

✅ **Include:**
- Build commands
- Test commands (targeted + full suite)
- Type check commands
- Lint commands
- Environment setup notes
- Codebase patterns and conventions
- Operational learnings (discovered during loops)

❌ **Do NOT Include:**
- Progress updates
- Status notes
- Completed task lists
- Changelogs
- Detailed documentation

### Why Brevity Matters

AGENTS.md loads every iteration. Every line consumes context tokens. A bloated AGENTS.md:
- Wastes context space
- Dilutes important information
- Degrades performance

**Target: ~60 lines maximum**

### Example Structure

```markdown
## Project: MyApp
Stack: TypeScript / Next.js

## Build
npm install && npm run build

## Validation
npm test              # All tests
npm run typecheck     # Types
npm run lint          # Linting

## Patterns
- Components: src/components/[Name]/index.tsx
- API routes: src/app/api/[route]/route.ts
- Use Zod for validation

## Notes
- Tests need DATABASE_URL env var
- Use port 3001 if 3000 is busy
```

---

## 10. Backpressure: The Key to Success

### What is Backpressure?

Backpressure consists of automated checks that reject invalid work, forcing Ralph to fix issues before committing.

### Types of Backpressure

| Type | Purpose | Command Example |
|------|---------|-----------------|
| Unit Tests | Verify functionality | `npm test` |
| Type Checking | Catch type errors | `npm run typecheck` |
| Linting | Enforce code style | `npm run lint` |
| Build | Verify compilation | `npm run build` |
| Integration Tests | Verify system behavior | `npm run test:e2e` |

### How Backpressure Works in Ralph

1. PROMPT_build.md says "run tests"
2. AGENTS.md specifies the actual commands
3. If tests fail, Ralph must fix before committing
4. This creates an inner loop of implement → test → fix → test → ...
5. Only when tests pass does Ralph commit and exit

### The Backpressure Rule

**Weak backpressure = weak results**

If your tests are:
- Missing → Ralph can "complete" broken code
- Flaky → Ralph wastes iterations on false failures
- Too slow → Iterations take forever
- Not comprehensive → Bugs slip through

### Setting Up Effective Backpressure

1. **Have tests before running Ralph** - At minimum, tests for existing functionality
2. **Tests should be fast** - Each iteration runs them
3. **Tests should be deterministic** - No flaky tests
4. **Tests should cover acceptance criteria** - From your specs
5. **Type checking catches many issues** - Enable strict mode

---

## 11. Common Failures and How to Avoid Them

### Failure 1: Ralph Implements Things That Already Exist

**Cause**: Ralph doesn't search before implementing.

**Solution**: Ensure prompt includes:
```markdown
Before making changes, search the codebase first (don't assume not implemented)
```

### Failure 2: Ralph Goes in Circles

**Cause**: Plan is wrong or stale, or specs are inconsistent.

**Solution**:
1. Stop the loop (`Ctrl+C`)
2. Check the plan for issues
3. Check specs for inconsistencies
4. Regenerate: `./loop.sh plan`

### Failure 3: Ralph Creates Duplicate Code

**Cause**: Not aware of shared utilities.

**Solution**: Add to prompt:
```markdown
Treat `src/lib` as the project's standard library. Add shared utilities there.
```

### Failure 4: Context Gets Polluted

**Cause**: AGENTS.md is bloated with non-operational content.

**Solution**:
- Keep AGENTS.md under 60 lines
- Move progress/status to IMPLEMENTATION_PLAN.md
- Remove outdated operational notes

### Failure 5: Tests Keep Failing

**Cause**: Environment issues, flaky tests, or missing dependencies.

**Solution**:
1. Run tests manually to verify they work
2. Ensure AGENTS.md has correct commands
3. Check environment variables are set
4. Fix flaky tests before running Ralph

### Failure 6: Ralph Makes Tiny Commits

**Cause**: Tasks in plan are too granular.

**Solution**: During planning, ensure tasks are appropriately scoped:
- Too small: "Add import statement" ❌
- Just right: "Implement user authentication with JWT" ✅
- Too large: "Build the entire frontend" ❌

---

## 12. The Complete Workflow

### Initial Setup (One Time)

```
1. Create Ralph folder structure
2. Configure loop.sh
3. Write PROMPT_plan.md
4. Write PROMPT_build.md
5. Write AGENTS.md with your commands
6. Write initial specs in specs/
7. Verify all files are correct
8. Make loop.sh executable
```

### Running a Feature (Repeatable)

```
1. Write/update specs for the feature
2. Run planning mode: ./loop.sh plan
3. Review generated plan
4. If plan looks wrong → adjust specs → re-run planning
5. Run building mode: ./loop.sh [N]
6. Monitor initial iterations for issues
7. If Ralph goes wrong:
   - Stop with Ctrl+C
   - Fix the issue (specs, prompt, or plan)
   - Resume or regenerate plan
8. When complete, verify functionality manually
```

### Maintenance

```
- Periodically clean completed items from IMPLEMENTATION_PLAN.md
- Update AGENTS.md only with operational learnings
- Update specs if requirements change
- Regenerate plan if it becomes stale
```

---

## 13. Checklist for AI Agents

Use this checklist when setting up or running Ralph:

### Pre-Setup Verification

- [ ] Claude Code CLI is installed and authenticated
- [ ] Git repository exists with remote configured
- [ ] Test suite exists and passes when run manually
- [ ] Type checking passes when run manually
- [ ] Linting passes when run manually

### File Setup Verification

- [ ] `Ralph/` folder exists
- [ ] `loop.sh` exists and is executable (`chmod +x`)
- [ ] `PROMPT_plan.md` exists with all placeholders replaced
- [ ] `PROMPT_build.md` exists with all placeholders replaced
- [ ] `AGENTS.md` exists with working commands
- [ ] `specs/` folder exists with at least one spec file
- [ ] All `{{PLACEHOLDER}}` values have been replaced with real values

### Before Running Planning Mode

- [ ] Specs are complete and consistent
- [ ] Git working directory is clean
- [ ] No uncommitted changes

### Before Running Building Mode

- [ ] IMPLEMENTATION_PLAN.md exists (from planning mode)
- [ ] Plan has been reviewed and looks reasonable
- [ ] Tests pass locally before starting
- [ ] Git working directory is clean

### During Execution Monitoring

- [ ] Watch first few iterations for issues
- [ ] Verify commits make sense
- [ ] Check that tests are actually running
- [ ] Watch for circular behavior (same task repeated)

### Recovery Actions

- [ ] If stuck: `Ctrl+C` to stop
- [ ] If wrong commit: `git reset --hard HEAD~1`
- [ ] If plan is wrong: `./loop.sh plan` to regenerate
- [ ] If specs are wrong: fix specs, then regenerate plan

---

## Summary

Ralph is powerful because it's simple:

1. **A dumb loop** that keeps restarting the agent
2. **Files on disk** that persist state between iterations
3. **Backpressure** that rejects invalid work
4. **Fresh context** each iteration that prevents pollution

The human's job is to:
1. Write good specs (WHAT to build)
2. Configure good prompts (HOW to approach it)
3. Set up good backpressure (HOW to validate)
4. Observe and tune (WHEN things go wrong)

Then get out of the way and let Ralph Ralph.

---

## Quick Reference

```bash
# Planning (generate task list)
./loop.sh plan

# Building (implement tasks)
./loop.sh              # Unlimited
./loop.sh 20           # Max 20 tasks

# Stop
Ctrl+C

# Recover from bad commit
git reset --hard HEAD~1

# Regenerate plan
./loop.sh plan
```

**Remember**: The plan is disposable. Regeneration cost is one planning loop - cheap compared to Ralph going in circles.
