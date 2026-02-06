# Quickstart: PRD to Ralph Loop

> Use this when you already have `PRD.md` and want the fastest setup to autonomous development.

---

## Preconditions

- Project root exists
- `Ralph/` copied into project
- `PRD.md` exists in project root (or known path)
- Claude Code CLI authenticated

---

## 1) One-Shot Setup Prompt

Paste this to your AI coding assistant:

```text
Set up Ralph for this project using PRD-first workflow.

Context:
- Project root: [CURRENT WORKDIR]
- PRD: [PRD PATH]
- Ralph folder: Ralph/

Do this in order:
1. Read Ralph/For AI/RALPH_GUIDE.md.
2. Read PRD and derive focused Topics of Concern.
3. Create/update specs in Ralph/specs/ (one spec per topic).
4. Configure Ralph core files for this project:
   - Ralph/AGENTS.md
   - Ralph/PROMPT_plan.md
   - Ralph/PROMPT_build.md
   - Ralph/loop.config
   - Ralph/IMPLEMENTATION_PLAN.md
5. Run verification checklist in Ralph/For AI/SETUP_VERIFICATION_CHECKLIST.md.
6. Run baseline commands from AGENTS.md and fix breakages.
7. Run planning iteration:
   cd Ralph && ./loop.sh plan 1
8. Show updated IMPLEMENTATION_PLAN.md summary.

Rules:
- Planning mode must not implement app features.
- Keep AGENTS.md operational only.
- If blocked, fix and document in Ralph/ERROR_LOG.md.
```

---

## 2) Manual Commands (If Needed)

```bash
cd Ralph
chmod +x loop.sh
./loop.sh plan 1
./loop.sh 5
./loop.sh 10
```

---

## 3) Recommended Operating Pattern

1. Run `plan 1`
2. Review plan
3. Run build in small batches (`5` or `10`)
4. Re-run `plan 1` whenever the plan drifts

