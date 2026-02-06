# Ralph Loop Template

Autonomous AI coding loops using the Ralph Wiggum methodology.

---

## Quick Start

1. **Copy this folder** to your project
2. **Open** `For Human/WORKFLOW_GUIDE.md`
3. **Pick your scenario** and follow the steps

---

## Folder Structure

```
Ralph/
│
├── For Human/                     # Your guides (start here!)
│   ├── WORKFLOW_GUIDE.md          # ⭐ START HERE - pick your scenario
│   ├── WORKFLOW_SCENARIO_1.md     # PRD + Codebase workflow
│   ├── WORKFLOW_SCENARIO_2.md     # Partial docs + Codebase workflow
│   ├── WORKFLOW_SCENARIO_3.md     # Idea only workflow
│   ├── SETUP_PROMPTS_FOR_HUMAN.md # Detailed setup prompts
│   ├── PRD_INTERVIEW_GUIDE.md     # Create a PRD through interview
│   └── PRD_TEMPLATE.md            # PRD output format
│
├── For AI/                        # AI reads these during setup
│   ├── RALPH_GUIDE.md             # Complete methodology reference
│   └── SETUP_VERIFICATION_CHECKLIST.md # Post-setup verification
│
├── Core Files (used by Ralph loop):
│   ├── loop.sh                    # Loop orchestrator (executable)
│   ├── PROMPT_plan.md             # Planning mode instructions
│   ├── PROMPT_build.md            # Building mode instructions
│   ├── AGENTS.md                  # Operational guide
│   ├── IMPLEMENTATION_PLAN.md     # Task list
│   └── specs/
│       └── _SPEC_TEMPLATE.md      # Spec file template
│
└── README.md                      # This file
```

---

## Scenarios

| You Have | Time | Guide |
|----------|------|-------|
| PRD + Codebase | ~30-45 min | `For Human/WORKFLOW_SCENARIO_1.md` |
| Some docs + Codebase | ~45-60 min | `For Human/WORKFLOW_SCENARIO_2.md` |
| Just an idea | ~60-90 min | `For Human/WORKFLOW_SCENARIO_3.md` |

---

## Quick Commands

```bash
# Make loop executable
chmod +x loop.sh

# Run planning mode
./loop.sh plan

# Run building mode
./loop.sh        # unlimited
./loop.sh 10     # max 10 iterations

# Stop
Ctrl+C
```

---

## What is Ralph?

Ralph is an autonomous AI coding methodology that runs AI agents in loops until specs are fulfilled. The core mechanism is simple:

```bash
while :; do cat PROMPT.md | claude ; done
```

Each iteration:
1. Starts with fresh context
2. Reads the plan from disk
3. Picks the most important task
4. Implements, tests, commits
5. Exits → loop restarts

For the complete methodology, see `For AI/RALPH_GUIDE.md`.
