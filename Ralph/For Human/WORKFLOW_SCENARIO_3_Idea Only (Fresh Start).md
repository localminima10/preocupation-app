# Workflow: Scenario 3
## Idea Only (Fresh Start)

> **You have**: An idea, maybe some feature concepts, a problem to solve, a proposed solution
> **Time estimate**: ~60-90 minutes (includes full PRD creation + project bootstrap)

---

## Workflow Overview

```
┌─────────────────────────────────────────────────────────────┐
│ 1. PREPARE (5 min)                                          │
│    Create project folder → Copy Ralph folder                │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. PRD INTERVIEW (20-30 min)                                │
│    AI interviews you → Fills gaps → Proposes alternatives   │
│    → Generates complete PRD                                 │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. BOOTSTRAP PROJECT (10 min)                               │
│    AI creates initial project structure                     │
│    → Sets up tech stack → Initializes git                   │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│ 4. SETUP RALPH (20-30 min)                                  │
│    AI creates specs → Configures files → Verifies setup     │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│ 5. RUN RALPH (ongoing)                                      │
│    Planning mode → Review plan → Building mode              │
└─────────────────────────────────────────────────────────────┘
```

---

## Step-by-Step Instructions

### Step 3.1: Create Project Folder

```bash
# Create your project folder
mkdir my-new-project
cd my-new-project

# Copy the Ralph template folder
cp -r /path/to/Ralph ./Ralph

# Initialize git
git init

# Your structure:
# my-new-project/
# ├── Ralph/
# └── .git/
```

### Step 3.2: Start PRD Interview

**Prompt:**
```
I'm starting a new project from scratch. I have an idea but no documentation or code yet.

First, read these files to understand the process:
1. Ralph/For AI/RALPH_GUIDE.md - The autonomous development methodology
2. Ralph/For Human/PRD_INTERVIEW_GUIDE.md - How to create a PRD through interview
3. Ralph/For Human/PRD_TEMPLATE.md - The expected PRD structure

Then start the PRD interview. Here's what I know so far:

Project type: [web app / SaaS / automation]

My idea in brief:
[Describe your idea in 2-3 sentences]

Problem I'm solving:
[What pain point does this address?]

Features I'm thinking about:
[List any features you have in mind, even if rough]

Start the interview. Ask your first question.
```

### Step 3.3: Complete the Interview

The AI will ask you ~10-12 questions. Answer them conversationally:
- Short answers are fine
- Say "I'm not sure" if you don't know - AI will suggest
- AI will propose alternatives if it sees issues

**Example questions you might get:**
- "What's the one-sentence description?"
- "Who's the primary user?"
- "What's the core action a user takes?"
- "Any tech stack preferences?"
- "What's the smallest useful version (MVP)?"

### Step 3.4: Review and Refine PRD

**Prompt:**
```
Generate the complete PRD based on our interview.

Use the template at Ralph/For Human/PRD_TEMPLATE.md.
Make sure to include:
- Clear MVP scope (what's in v1)
- Acceptance criteria for each feature
- Technical recommendations based on what we discussed

Generate the PRD now.
```

Review it, then request any adjustments:

**Prompt:**
```
Make these adjustments to the PRD:
[List any changes]

Then save it to PRD.md in the project root.
```

### Step 3.5: Bootstrap the Project

Now you need a basic project structure:

**Prompt:**
```
Based on the PRD, bootstrap the initial project structure.

Tech stack from PRD: [the stack decided in PRD]

Create:
1. Basic folder structure (src/, tests/, etc.)
2. Package.json / pyproject.toml / etc. with dependencies
3. Basic configuration files (tsconfig, eslint, prettier, etc.)
4. A minimal "hello world" that builds and runs
5. At least one passing test
6. .gitignore with appropriate ignores

The goal is a working skeleton that Ralph can build upon.
Make sure all commands work: install, build, test, lint.
```

### Step 3.6: Verify Bootstrap Works

**Prompt:**
```
Verify the bootstrapped project works:
1. Run the install command
2. Run the build command
3. Run the test command
4. Run the lint command (if applicable)

Report any issues and fix them.
```

### Step 3.7: Set Up Git Remote

```bash
# Option A: Using GitHub CLI
gh repo create my-new-project --private --source=. --push

# Option B: Manual
# 1. Create repo on GitHub website
# 2. Run:
git remote add origin https://github.com/your-username/my-new-project.git
git add -A
git commit -m "Initial project setup"
git push -u origin main
```

### Step 3.8: Setup Ralph

**Prompt:**
```
Now set up Ralph for autonomous development.

Follow Ralph/For Human/SETUP_PROMPTS_FOR_HUMAN.md starting from Step 1.

We already have:
- PRD at PRD.md
- Bootstrapped project structure
- Working build/test commands

Proceed with Step 1: Read and understand Ralph guide.
```

### Step 3.9: Verify Setup

**Prompt:**
```
Run through Ralph/For AI/SETUP_VERIFICATION_CHECKLIST.md and report any issues.
```

### Step 3.10: Run Planning Mode

**Prompt:**
```
Run Ralph in planning mode:

cd Ralph && ./loop.sh plan

Show me the generated IMPLEMENTATION_PLAN.md when complete.
```

### Step 3.11: Review Plan Carefully

**⚠️ Important for fresh projects**: Review the plan thoroughly before building.

**Prompt:**
```
Let me review this plan. For each major item, explain:
1. What it will implement
2. What files it will create/modify
3. Any dependencies on other items

I want to make sure the architecture makes sense before we start building.
```

### Step 3.12: Start Building (Small First!)

**Prompt:**
```
The plan looks good. Start Ralph in building mode with just 3 iterations first:

cd Ralph && ./loop.sh 3

I'll carefully monitor these first iterations.
```

### Step 3.13: Monitor and Continue

After 3 iterations:
- Check the commits make sense
- Verify the code structure is correct
- Make sure tests are passing

If all looks good:
```bash
cd Ralph && ./loop.sh 10  # Continue with more iterations
```

---

## Checklist

- [ ] Project folder created
- [ ] Ralph folder copied in
- [ ] Git initialized
- [ ] AI read RALPH_GUIDE.md and PRD_INTERVIEW_GUIDE.md
- [ ] **PRD interview completed**
- [ ] **PRD reviewed and saved**
- [ ] **Project bootstrapped with working skeleton**
- [ ] Install command works
- [ ] Build command works
- [ ] Test command works (at least one passing test)
- [ ] Lint command works
- [ ] Git remote configured
- [ ] Initial commit pushed
- [ ] Specs created from PRD
- [ ] AGENTS.md configured with actual commands
- [ ] PROMPT files configured with correct paths
- [ ] loop.sh configured and executable
- [ ] Verification checklist passed
- [ ] Planning mode completed
- [ ] **Plan carefully reviewed** ⚠️
- [ ] Building mode started (small iterations first)
- [ ] First iterations monitored

---

## Troubleshooting

### "Bootstrap doesn't build/test properly"
→ Must fix before proceeding - Ralph needs working backpressure

**Prompt:**
```
The [command] is failing with [error]. Fix it before we proceed.
```

### "Ralph builds wrong architecture"
→ Plan wasn't detailed enough or specs are too vague

**Prompt:**
```
Ralph is building [wrong thing].
1. Stop the loop (Ctrl+C)
2. Update the relevant spec to be more specific about the architecture
3. Regenerate the plan: cd Ralph && ./loop.sh plan
```

### "Everything is placeholder/stub code"
→ Need stronger implementation requirements

**Prompt:**
```
Ralph is creating stubs instead of real implementations.
1. Verify PROMPT_build.md says "Implement functionality completely. Placeholders and stubs waste efforts."
2. Update specs to have more specific acceptance criteria
3. Regenerate plan and try again
```

### "Code structure doesn't match my expectations"
→ Add explicit patterns to specs and AGENTS.md

**Prompt:**
```
The code structure should follow [pattern].
1. Add this to AGENTS.md under "Codebase Patterns"
2. Update relevant specs to mention the expected structure
3. Regenerate plan
```

### "Ralph is confused about what to build first"
→ Dependencies aren't clear in the plan

**Prompt:**
```
Reorganize the implementation plan with clearer dependencies.
What must be built first before other things can work?
```

---

## Quick Commands

```bash
# Run planning mode
cd Ralph && ./loop.sh plan

# Run building mode (start small for new projects!)
cd Ralph && ./loop.sh 3    # first run: just 3 iterations
cd Ralph && ./loop.sh 10   # if going well: more iterations
cd Ralph && ./loop.sh      # unlimited (use carefully)

# Stop Ralph
Ctrl+C

# Reset if things go wrong
git revert HEAD            # safely revert last commit
cd Ralph && ./loop.sh plan # regenerate plan

# Recovery branch before major rollback
git switch -c recovery/ralph-loop
git log --oneline          # identify commits to revert
cd Ralph && ./loop.sh plan # start fresh planning
```

---

## Key Differences from Other Scenarios

| Aspect | Scenario 1 | Scenario 2 | Scenario 3 |
|--------|------------|------------|------------|
| PRD | Have it | Create from docs | Create from scratch |
| Codebase | Have it | Have it | Bootstrap it |
| AI Analysis | PRD + code | Docs + code | Just PRD |
| Extra Steps | None | PRD expansion | PRD + Bootstrap |
| Review Plan | Normal | Normal | **Extra careful** |
| First Build | 5 iterations | 5 iterations | **3 iterations** |
| Time | ~30-45 min | ~45-60 min | ~60-90 min |

### Why Extra Caution in Scenario 3?

- No existing code patterns to follow
- AI makes all architectural decisions
- Wrong early decisions compound quickly
- Easier to course-correct with fewer iterations

---

## Tips for Success

1. **Be specific in the PRD interview** - Vague answers = vague implementations
2. **Review the bootstrap carefully** - This is your foundation
3. **Check the plan before building** - Architecture decisions happen here
4. **Start with tiny iteration counts** - 3 is safer than 10 for new projects
5. **Monitor early iterations closely** - Catch issues before they multiply
6. **Don't hesitate to reset** - It's cheaper to restart than fix a mess
