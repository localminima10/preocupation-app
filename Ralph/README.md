# Ralph Loop Template

Autonomous AI coding loops using the Ralph Wiggum methodology.

---

## Start Here

1. If you only have an idea: use `For Human/WORKFLOW_SCENARIO_3_Idea Only (Fresh Start).md`.
2. If you already have PRD + code: use `For Human/WORKFLOW_SCENARIO_1_Existing PRD + Codebase.md`.
3. If you want the fastest PRD->loop path: use `For Human/PRD_TO_LOOP_QUICKSTART.md`.

---

## Core Files

- `loop.sh` - loop orchestrator
- `loop.config` - project-specific loop config (safe to edit)
- `loop.config.example` - reusable config template
- `PROMPT_plan.md` - planning loop instructions
- `PROMPT_build.md` - building loop instructions
- `AGENTS.md` - operational commands/patterns
- `IMPLEMENTATION_PLAN.md` - prioritized work queue
- `specs/*.md` - requirements source of truth

---

## Quick Commands

```bash
# from Ralph/
chmod +x loop.sh

# planning (1 iteration)
./loop.sh plan 1

# planning (continuous)
./loop.sh plan

# build (10 iterations)
./loop.sh 10

# build (continuous)
./loop.sh
```

---

## Recommended First Run

```bash
cd Ralph
./loop.sh plan 1
# review IMPLEMENTATION_PLAN.md
./loop.sh 5
```

Then continue with `./loop.sh 10` batches.

---

## Reuse In Other Projects

1. Copy `Ralph/` into the new project.
2. Edit `loop.config` (or copy from `loop.config.example`).
3. Update `PRD.md`, `specs/*.md`, `AGENTS.md`, prompts.
4. Run setup verification checklist: `For AI/SETUP_VERIFICATION_CHECKLIST.md`.
5. Start with `./loop.sh plan 1`.

