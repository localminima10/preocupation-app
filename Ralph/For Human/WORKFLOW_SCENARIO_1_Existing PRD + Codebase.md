# Workflow: Scenario 1
## Existing PRD + Codebase

> **You have**: A PRD or detailed requirements document + a GitHub repo with code
> **Time estimate**: ~30-45 minutes to setup, then Ralph runs

---

## Workflow Overview

```
┌─────────────────────────────────────────────────────────────┐
│ 1. PREPARE (5 min)                                          │
│    Clone repo → Copy Ralph folder → Organize docs           │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. SETUP RALPH (20-30 min)                                  │
│    AI reads Ralph → Analyzes project → Creates specs        │
│    → Configures files → Verifies setup                      │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. RUN RALPH (ongoing)                                      │
│    Planning mode → Review plan → Building mode              │
└─────────────────────────────────────────────────────────────┘
```

---

## Step-by-Step Instructions

### Step 1.1: Prepare Your Project Folder

```bash
# Clone your repo (if not already local)
git clone https://github.com/your-username/your-project.git
cd your-project

# Copy the Ralph template folder into your project
cp -r /path/to/Ralph ./Ralph

# Your structure should look like:
# your-project/
# ├── Ralph/           ← Just copied
# ├── src/             ← Your existing code
# ├── PRD.md           ← Your existing PRD (or wherever it is)
# └── ...
```

### Step 1.2: Organize Your Documentation

Make sure your PRD is accessible. If it's in Notion, Google Docs, etc., export it to markdown and save it in your project:

```
your-project/
├── Ralph/
├── docs/
│   └── PRD.md          ← Your PRD here
├── src/
└── ...
```

### Step 1.3: Start AI Session

Open Claude Code or your AI assistant in your project folder.

**Prompt:**
```
I have an existing project with a PRD and codebase. I want to set up Ralph for autonomous development.

Project structure:
- PRD location: [docs/PRD.md or wherever yours is]
- Codebase location: [src/ or wherever yours is]
- Tech stack: [briefly describe - e.g., "Next.js, TypeScript, PostgreSQL"]

First, read Ralph/For AI/RALPH_GUIDE.md to understand the methodology completely.
Then confirm you're ready to proceed with setup.
```

### Step 1.4: Run Through Setup

**Prompt:**
```
Now follow the setup process in Ralph/For Human/SETUP_PROMPTS_FOR_HUMAN.md.

Since I already have a PRD, skip Step 0 and start from Step 1.

Go through each step, asking me for confirmation at key decision points:
- After analyzing my project (Step 2)
- After proposing topics/specs structure (Step 3)
- After creating specs (Step 4)
- After configuring all files (Steps 5-7)

Proceed with Step 1 now.
```

### Step 1.5: Review and Verify

After setup completes:

**Prompt:**
```
Run through the verification checklist at Ralph/For AI/SETUP_VERIFICATION_CHECKLIST.md.
Report any issues found.
```

### Step 1.6: Run Planning Mode

**Prompt:**
```
Everything looks good. Run Ralph in planning mode to generate the implementation plan:

cd Ralph && ./loop.sh plan

Let it complete, then show me the generated IMPLEMENTATION_PLAN.md
```

### Step 1.7: Review Plan and Start Building

Review the plan. If it looks good:

**Prompt:**
```
The plan looks good. Start Ralph in building mode with 5 iterations first:

cd Ralph && ./loop.sh 5

I'll monitor the output.
```

After 5 iterations, check the results. If all good, continue with more iterations.

---

## Checklist

- [ ] Repo cloned locally
- [ ] Ralph folder copied into project
- [ ] PRD accessible (markdown in project)
- [ ] AI read RALPH_GUIDE.md
- [ ] AI analyzed project and PRD
- [ ] Specs created from PRD
- [ ] AGENTS.md configured with real commands
- [ ] PROMPT files configured with correct paths
- [ ] loop.sh configured and executable
- [ ] Verification checklist passed
- [ ] Planning mode completed
- [ ] Plan reviewed and approved
- [ ] Building mode started

---

## Troubleshooting

### "Specs don't match my existing code"
→ AI needs to analyze codebase more thoroughly before creating specs

**Prompt:**
```
Analyze the existing codebase at [path] and update specs to reflect what's already implemented.
```

### "Ralph is reimplementing existing features"
→ The "don't assume not implemented" guardrail isn't working

**Fix:**
1. Check PROMPT_build.md has the phrase "don't assume not implemented"
2. Run planning mode to regenerate plan with awareness of existing code

**Prompt:**
```
Ralph is implementing things that already exist.
1. Check if "don't assume not implemented" is in PROMPT_build.md
2. Regenerate the plan with better awareness of existing code:
   cd Ralph && ./loop.sh plan
```

### "Tests fail because of existing issues"
→ Fix existing tests before running Ralph, or Ralph will struggle

**Prompt:**
```
There are failing tests in the existing codebase.
List the failing tests and help me fix them before we run Ralph.
```

---

## Quick Commands

```bash
# Run planning mode
cd Ralph && ./loop.sh plan

# Run building mode
cd Ralph && ./loop.sh      # unlimited
cd Ralph && ./loop.sh 10   # max 10 iterations

# Stop Ralph
Ctrl+C

# Reset if things go wrong
git revert HEAD            # safely revert last commit
cd Ralph && ./loop.sh plan # regenerate plan
```

---

## Next Steps

Once Ralph is running successfully:
- Monitor the first few iterations
- Check commits make sense
- Verify tests are passing
- Continue with more iterations as needed

If issues arise, see the troubleshooting section above or check `RALPH_GUIDE.md` for the complete methodology reference.
