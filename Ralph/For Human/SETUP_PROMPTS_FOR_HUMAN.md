# Ralph Setup Prompts Guide

> **For**: You (the human)
> **Purpose**: Step-by-step prompts to give an AI to set up Ralph for any new project
> **Usage**: Copy the prompts, paste them to Claude Code or your AI assistant

---

## Overview

This guide walks you through setting up Ralph for a new project using AI assistance. Each step includes:
- **What happens**: Brief explanation
- **Prompt to use**: Copy-paste prompt for the AI
- **What to check**: How to verify the step worked

---

## Prerequisites

Before starting, ensure you have:
- [ ] A project folder
- [ ] The Ralph template folder (copy it into your project)
- [ ] Claude Code or an AI coding assistant ready
- [ ] Git initialized in your project (or the AI can do it)
- [ ] **Project documentation (PRD)** - If you don't have one, see **Step 0** below!

### Folder Structure to Start With

```
your-project/
├── Ralph/                    # Copy the template folder here
│   ├── loop.sh
│   ├── loop.config
│   ├── PROMPT_plan.md
│   ├── PROMPT_build.md
│   ├── AGENTS.md
│   ├── IMPLEMENTATION_PLAN.md
│   ├── For AI/
│   │   ├── RALPH_GUIDE.md
│   │   └── SETUP_VERIFICATION_CHECKLIST.md
│   ├── For Human/
│   │   ├── PRD_INTERVIEW_GUIDE.md
│   │   ├── PRD_TEMPLATE.md
│   │   └── SETUP_PROMPTS_FOR_HUMAN.md
│   ├── README.md
│   └── specs/
│       └── _SPEC_TEMPLATE.md
├── PRD.md                    # Your project documentation (create via Step 0 if needed)
├── codebase/                 # Your existing code (if any)
└── ...
```

---

## Step 0: Create a PRD (If You Don't Have One)

> **Skip this step if you already have project documentation (PRD, requirements, etc.)**

**What happens**: The AI interviews you about your project and generates a complete PRD.

### Option A: Full Interview Process

Open `Ralph/For Human/PRD_INTERVIEW_GUIDE.md` and follow the instructions there. It includes:
- A master prompt to start the interview
- What questions to expect
- How to review and adjust the output
- Tips for better results

### Option B: Quick Start Prompt

If you want to jump right in, use this prompt:

```
I need you to help me create a PRD for a new project through a quick interview.

Your approach:
1. Ask me 10-12 focused questions (one at a time)
2. Fill gaps with sensible defaults - confirm major assumptions
3. Propose alternatives when you see potential issues
4. Generate a complete PRD at the end

The PRD should include:
- Project overview and problem statement
- Target users and value proposition
- Jobs to Be Done (JTBD)
- Features organized by Topic of Concern (for Ralph specs)
- Requirements and acceptance criteria for each feature
- Technical considerations (stack, integrations)
- MVP scope (what's in v1 vs later)
- Success metrics

Project type: [web app / SaaS / automation - pick one]

Start the interview. Ask your first question.
```

### Option C: Expand Existing Notes

If you have rough notes, ideas, or a partial document:

```
I have some rough notes about a project I want to build. Help me expand these into a complete PRD.

Here are my notes:
[PASTE YOUR NOTES HERE]

Based on these notes:
1. Ask me 5-8 clarifying questions about gaps you see
2. Then generate a complete PRD following the template at Ralph/For Human/PRD_TEMPLATE.md
3. Organize features into Topics of Concern (for Ralph specs)
4. Include acceptance criteria for each feature

Start with your clarifying questions.
```

### After Creating the PRD

1. Review the generated PRD
2. Ask for adjustments if needed
3. Save it: `Save the PRD to PRD.md in the project root`
4. Continue to **Step 1** below

---

## Step 1: AI Reads and Understands Ralph

**What happens**: The AI reads the Ralph guide to understand the methodology before doing anything.

### Prompt

```
Read the file Ralph/For AI/RALPH_GUIDE.md completely. This explains the Ralph Wiggum methodology for autonomous AI coding loops.

After reading, confirm you understand:
1. What Ralph is and how the loop works
2. The three phases (Requirements, Planning, Building)
3. What each file does (loop.sh, PROMPT files, AGENTS.md, specs)
4. The concept of backpressure
5. Common failures to avoid

Do not proceed to any setup until you've read and understood this guide.
```

### What to Check
- AI should summarize the key concepts back to you
- AI should understand the file structure and purposes

---

## Step 2: AI Analyzes Your Project

**What happens**: The AI reads your project documentation to understand what needs to be built.

### Prompt

```
Now read my project documentation:
- [LIST YOUR FILES HERE, e.g., "PRD.md", "tasks.md", "requirements.md"]

After reading, provide me with:
1. A summary of the project (what it is, what it does)
2. The main Jobs to Be Done (JTBD) - high-level user needs
3. Suggested "Topics of Concern" for each JTBD (these will become spec files)
4. The tech stack (language, framework, etc.)
5. Any existing code structure you see

Remember: One spec per topic of concern. Use the "One Sentence Without 'And'" test.
```

### What to Check
- Topics of concern should be focused (not combining unrelated things)
- Tech stack identification is correct
- JTBDs align with your actual project goals

---

## Step 3: Confirm Topics and Structure

**What happens**: You review and approve the proposed structure before the AI creates anything.

### Prompt (after reviewing Step 2 output)

```
Based on your analysis, I want to confirm the following structure:

Topics of Concern (each becomes a spec file):
1. [CONFIRM OR MODIFY THE LIST]
2. ...

Tech Stack:
- Language: [CONFIRM]
- Framework: [CONFIRM]
- Test framework: [CONFIRM]

Source directories:
- Main source: [e.g., src/, app/, lib/]
- Shared utilities: [e.g., src/lib/, src/shared/]
- Tests: [e.g., tests/, __tests__/]

Do you agree with this structure? If you have suggestions for changes, tell me now before we proceed.
```

### What to Check
- You're happy with the topics breakdown
- Paths are correct for your project

---

## Step 4: AI Creates Spec Files

**What happens**: The AI creates detailed specification files for each topic of concern.

### Prompt

```
Now create the spec files in Ralph/specs/ for each topic of concern we agreed on.

For each spec:
1. Use the template at Ralph/specs/_SPEC_TEMPLATE.md as a starting point
2. Fill in all sections based on my project documentation
3. Include specific, testable acceptance criteria
4. Document edge cases
5. Note any dependencies between specs

Create these spec files:
- specs/[topic-1].md
- specs/[topic-2].md
- [etc.]

Reference my project documentation for requirements. Be thorough - these specs are the source of truth for what Ralph will build.
```

### What to Check
- All topics have spec files created
- Acceptance criteria are specific and testable
- Edge cases are documented
- Specs don't overlap (each topic is distinct)

---

## Step 5: Configure AGENTS.md

**What happens**: The AI fills in the operational guide with your project's actual commands.

### Prompt

```
Now configure Ralph/AGENTS.md with my project's actual commands.

My project uses:
- Package manager: [npm/yarn/pnpm/pip/poetry/etc.]
- Build command: [or "figure it out from package.json/pyproject.toml"]
- Test command: [or "figure it out"]
- Type check command: [or "N/A" if not using types]
- Lint command: [or "figure it out"]

Also identify:
- Key codebase patterns (component structure, API patterns, etc.)
- Any environment variables needed
- Any special setup notes

Keep AGENTS.md under 60 lines. Only operational information - no progress tracking.
```

### What to Check
- Commands are correct (test one manually if unsure)
- File is concise (~60 lines)
- Patterns match your actual codebase

---

## Step 6: Configure the Prompts

**What happens**: The AI customizes PROMPT_plan.md and PROMPT_build.md for your project.

### Prompt

```
Now configure the Ralph prompts for my project:

1. In PROMPT_plan.md:
   - Set a project-specific ULTIMATE GOAL from my PRD
   - Set source/spec/shared-lib paths to my real folders (relative to Ralph/)
   - Keep explicit planning guardrails: "plan only", "don't assume not implemented"

2. In PROMPT_build.md:
   - Use the same resolved paths as PROMPT_plan.md
   - Ensure backpressure commands and validation references match AGENTS.md
   - Keep implementation incremental and test-first

Verify there is no unresolved placeholder text in active prompt files.
```

### What to Check
- No unresolved placeholder text remains in either file
- Paths are correct relative to the Ralph folder
- Project goal is clear and specific

---

## Step 7: Configure loop settings

**What happens**: The AI configures `loop.config` for your project (preferred), then ensures `loop.sh` is executable.

### Prompt

```
Configure Ralph/loop.config for my project:

- PROJECT_NAME="[YOUR PROJECT NAME]"
- SOURCE_DIR="[PATH TO SOURCE FROM RALPH FOLDER]"
- PRIMARY_MODEL="opus" (or "sonnet" for faster, cheaper runs)
- AUTO_PUSH="true" (or "false" if you don't want auto-push)
- VERBOSE="true"
- OUTPUT_FORMAT="text"
- CLAUDE_EXTRA_ARGS="" (optional)

Also ensure the loop script is executable:
- chmod +x Ralph/loop.sh
```

### What to Check
- `loop.config` values are set correctly
- Script is executable (`ls -la Ralph/loop.sh` should show `-rwx...`)

---

## Step 8: Verify Test Infrastructure

**What happens**: The AI verifies that backpressure (tests, types, lint) actually works.

### Prompt

```
Before we can run Ralph, verify that all backpressure mechanisms work:

1. Run the test command from AGENTS.md - does it work?
2. Run the type check command - does it work?
3. Run the lint command - does it work?
4. Run the build command - does it work?

If any command fails or doesn't exist:
- For missing tests: Create at least a basic test setup
- For missing type checking: Set it up or remove from prompts
- For missing linting: Set it up or remove from prompts

Report what works and what needs fixing.
```

### What to Check
- All commands in AGENTS.md actually run
- Tests pass (or you know why they don't)
- No broken commands that will cause Ralph to fail

---

## Step 9: Git Setup

**What happens**: Ensure git is properly configured for Ralph.

### Prompt

```
Verify git is set up correctly for Ralph:

1. Is git initialized? If not, initialize it.
2. Is there a .gitignore? Ensure node_modules, .env, etc. are ignored.
3. Is there a remote configured? (Required only if AUTO_PUSH=true in loop config.)
4. Is the working directory clean? Commit or stash any changes.
5. What branch are we on? Should we create a feature branch for Ralph?

Set up whatever is missing.
```

### What to Check
- `git status` shows clean working directory
- `git remote -v` shows a remote
- You're on the right branch

---

## Step 10: Final Verification

**What happens**: Complete check before running Ralph.

### Prompt

```
Do a final verification before we run Ralph. Check:

1. All files exist:
   - [ ] Ralph/loop.sh (executable)
   - [ ] Ralph/PROMPT_plan.md (no placeholders)
   - [ ] Ralph/PROMPT_build.md (no placeholders)
   - [ ] Ralph/AGENTS.md (with working commands)
   - [ ] Ralph/specs/*.md (at least one spec)

2. All placeholders replaced:
   - Search for "{{" in Ralph/*.md and Ralph/specs/*.md
   - Ignore `_SPEC_TEMPLATE.md` in placeholder checks
   - There should be ZERO matches in active files

3. Commands work:
   - Test command runs
   - Build command runs

4. Git is ready:
   - Working directory is clean
   - Remote is configured (required only if AUTO_PUSH=true)

Report any issues found. If everything passes, we're ready to run Ralph.
```

### What to Check
- AI reports all checks pass
- No placeholders remain
- Git is clean

---

## Step 11: Run Planning Mode

**What happens**: Generate the initial implementation plan.

### Prompt

```
Everything is set up. Now run Ralph in planning mode to generate the implementation plan:

cd Ralph && ./loop.sh plan 1

This will:
1. Read all specs
2. Analyze existing code (if any)
3. Generate IMPLEMENTATION_PLAN.md with prioritized tasks

Let it run. When it completes, show me the generated plan.
```

### What to Check
- IMPLEMENTATION_PLAN.md is created/updated
- Tasks are reasonable and properly prioritized
- No obvious missing items

---

## Step 12: Review and Adjust Plan

**What happens**: You review the plan and make adjustments if needed.

### Prompt (if plan needs changes)

```
The plan needs adjustment:

[DESCRIBE WHAT'S WRONG OR MISSING]

Either:
1. Manually update IMPLEMENTATION_PLAN.md with the changes, OR
2. Update the relevant spec files and re-run planning mode

After changes, show me the updated plan.
```

### What to Check
- Plan now reflects what you want built
- Priority order makes sense
- Dependencies are respected

---

## Step 13: Run Building Mode

**What happens**: Ralph starts implementing!

### Prompt

```
The plan looks good. Start Ralph in building mode:

cd Ralph && ./loop.sh [NUMBER]

Replace [NUMBER] with how many tasks to run (e.g., 10), or omit for unlimited.

Monitor the first few iterations to make sure:
1. Ralph picks appropriate tasks
2. Tests are running
3. Commits are being made
4. No circular behavior

I'll watch and let you know if I see issues.
```

### What to Check
- Tasks are being completed
- Commits make sense
- Tests are passing before commits
- No repeated/circular behavior

---

## Troubleshooting Prompts

### If Ralph Goes in Circles

```
Ralph seems to be going in circles (repeating the same task or similar tasks).

Stop the loop (Ctrl+C) and:
1. Check IMPLEMENTATION_PLAN.md - is the task being marked complete?
2. Check if the task is actually being implemented
3. Check if there's a spec inconsistency

Diagnose the issue and suggest a fix.
```

### If Tests Keep Failing

```
Ralph keeps failing tests and can't complete tasks.

1. What tests are failing?
2. Are they legitimate failures or environment issues?
3. Should we fix the tests, fix the code, or adjust the approach?

Diagnose and fix the issue.
```

### If Ralph Implements Wrong Things

```
Ralph is implementing things that don't match the specs.

1. Check if the spec is clear enough
2. Check if "don't assume not implemented" is in the prompt
3. Check if Ralph is reading the right spec

Identify the issue and fix it.
```

### If You Need to Reset

```
Things have gone wrong and I want to reset:

1. Stop the loop (Ctrl+C)
2. Create a recovery branch and inspect recent commits
3. Revert problematic commits safely with `git revert`
4. Regenerate the plan: ./loop.sh plan

Help me reset to a good state.
```

---

## Quick Reference Card

### Setup Commands

```bash
# Copy Ralph template to your project
cp -r Ralph/ your-project/Ralph/

# Make loop executable
chmod +x Ralph/loop.sh

# Verify no placeholders remain
grep -r "{{" Ralph/*.md Ralph/specs/*.md | grep -v "_SPEC_TEMPLATE.md"
```

### Running Commands

```bash
# Planning mode
cd Ralph && ./loop.sh plan 1

# Building mode (unlimited)
cd Ralph && ./loop.sh

# Building mode (limited iterations)
cd Ralph && ./loop.sh 20

# Stop
Ctrl+C
```

### Recovery Commands

```bash
# Inspect recent commits
git log --oneline -10

# Revert last commit safely
git revert HEAD

# Regenerate plan
cd Ralph && ./loop.sh plan 1

# Optional: create a recovery branch
git switch -c recovery/ralph-loop
```

---

## Checklist Summary

### Before Setup
- [ ] Project documentation ready (PRD, requirements, etc.)
- [ ] Ralph template folder copied to project
- [ ] AI assistant ready

### During Setup
- [ ] Step 1: AI read RALPH_GUIDE.md
- [ ] Step 2: AI analyzed project docs
- [ ] Step 3: Confirmed topics and structure
- [ ] Step 4: Created spec files
- [ ] Step 5: Configured AGENTS.md
- [ ] Step 6: Configured prompts
- [ ] Step 7: Configured loop settings
- [ ] Step 8: Verified test infrastructure
- [ ] Step 9: Git setup complete
- [ ] Step 10: Final verification passed

### Running Ralph
- [ ] Step 11: Planning mode completed
- [ ] Step 12: Plan reviewed and approved
- [ ] Step 13: Building mode started and monitored

---

## Tips for Success

1. **Be specific in your project docs** - The better your PRD/requirements, the better the specs Ralph creates.

2. **Review specs before running** - 10 minutes reviewing specs saves hours of wrong implementation.

3. **Start with small iteration counts** - Run `./loop.sh 5` first, check results, then continue.

4. **Watch the first few iterations** - Problems show up early. Catch them before Ralph goes in circles.

5. **The plan is disposable** - Don't be afraid to regenerate it if things go wrong.

6. **Keep AGENTS.md lean** - Every line loads every iteration. Bloat kills performance.

7. **Good tests = good Ralph** - Weak backpressure = weak results. Invest in tests.

---

## Notes

- Save this file for future projects
- Adjust prompts based on your experience
- Add your own troubleshooting prompts as you discover issues
- The goal is to minimize your effort while maximizing AI effectiveness
