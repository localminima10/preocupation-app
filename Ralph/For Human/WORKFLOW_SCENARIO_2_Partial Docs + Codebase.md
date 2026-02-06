# Workflow: Scenario 2
## Partial Docs + Codebase

> **You have**: Some documentation (executive summary, notes, partial specs) + a GitHub repo with code
> **Time estimate**: ~45-60 minutes (includes PRD expansion)

---

## Workflow Overview

```
┌─────────────────────────────────────────────────────────────┐
│ 1. PREPARE (5 min)                                          │
│    Clone repo → Copy Ralph folder → Gather existing docs    │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. EXPAND TO PRD (15-20 min)                                │
│    AI analyzes existing docs + codebase                     │
│    → Asks clarifying questions → Generates full PRD         │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. SETUP RALPH (20-30 min)                                  │
│    AI creates specs → Configures files → Verifies setup     │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│ 4. RUN RALPH (ongoing)                                      │
│    Planning mode → Review plan → Building mode              │
└─────────────────────────────────────────────────────────────┘
```

---

## Step-by-Step Instructions

### Step 2.1: Prepare Your Project Folder

```bash
# Clone your repo (if not already local)
git clone https://github.com/your-username/your-project.git
cd your-project

# Copy the Ralph template folder into your project
cp -r /path/to/Ralph ./Ralph

# Gather any existing docs into one place
mkdir -p docs
# Move/copy your executive summary, notes, etc. to docs/
```

### Step 2.2: Start AI Session with Context

**Prompt:**
```
I have an existing project with some documentation (but not a full PRD) and a codebase.

Here's what I have:
- Executive summary / notes at: [docs/summary.md or describe location]
- Existing codebase at: [src/ or describe location]
- Tech stack: [briefly describe]

I need you to:
1. First, read Ralph/For AI/RALPH_GUIDE.md to understand the methodology
2. Then, read Ralph/For Human/PRD_INTERVIEW_GUIDE.md to understand the PRD process
3. Analyze my existing docs AND codebase to understand the project
4. Help me create a full PRD by asking clarifying questions

Start by reading the Ralph guide, then let me know when you're ready.
```

### Step 2.3: AI Analyzes Everything

**Prompt:**
```
Now analyze:
1. My existing documentation at [location]
2. My existing codebase at [location]

Based on what you find:
- Summarize what the project is and does
- Identify what's already implemented vs what's planned
- List the gaps in documentation that we need to fill
- Prepare clarifying questions for me

Go ahead and analyze.
```

### Step 2.4: Expand to Full PRD

**Prompt:**
```
Based on your analysis, help me create a complete PRD.

Use the template at Ralph/For Human/PRD_TEMPLATE.md as the structure.

Since you've already analyzed my docs and code:
1. Pre-fill what you can from existing information
2. Ask me only the questions where you need clarification
3. Make reasonable assumptions for minor details (confirm major ones)
4. Ensure the PRD accounts for both existing features AND planned features

Start asking your clarifying questions (keep it to 5-8 key questions).
```

### Step 2.5: Review and Save PRD

After AI generates the PRD:

**Prompt:**
```
Review the PRD and make these adjustments:
[List any changes you want]

Then save it to docs/PRD.md
```

### Step 2.6: Continue with Ralph Setup

Now you have a PRD. Continue with the standard setup:

**Prompt:**
```
Now that we have a complete PRD, proceed with Ralph setup.

Follow Ralph/For Human/SETUP_PROMPTS_FOR_HUMAN.md starting from Step 1 (skip Step 0 since we just created the PRD).

Key things to remember:
- The codebase already has some implementations
- Specs should account for both existing and new features
- AGENTS.md should use the existing project's commands

Proceed with Step 1.
```

### Step 2.7: Verify Setup

**Prompt:**
```
Run through Ralph/For AI/SETUP_VERIFICATION_CHECKLIST.md and report any issues.
```

### Step 2.8: Run Planning Mode

**Prompt:**
```
Run Ralph in planning mode:

cd Ralph && ./loop.sh plan

Show me the generated IMPLEMENTATION_PLAN.md when complete.
```

### Step 2.9: Review and Start Building

**Prompt:**
```
The plan looks good. Start Ralph in building mode:

cd Ralph && ./loop.sh 5

I'll monitor the first few iterations.
```

---

## Checklist

- [ ] Repo cloned locally
- [ ] Ralph folder copied into project
- [ ] Existing docs gathered in one place
- [ ] AI read RALPH_GUIDE.md
- [ ] AI analyzed existing docs AND codebase
- [ ] Clarifying questions answered
- [ ] **Full PRD generated and saved**
- [ ] Specs created (accounting for existing code)
- [ ] AGENTS.md configured with actual commands
- [ ] PROMPT files configured with correct paths
- [ ] loop.sh configured and executable
- [ ] Verification checklist passed
- [ ] Planning mode completed
- [ ] Plan reviewed and approved
- [ ] Building mode started

---

## Troubleshooting

### "PRD doesn't capture all existing functionality"
→ AI needs to analyze codebase more deeply

**Prompt:**
```
Analyze [path] more thoroughly and list all features already implemented.
Add any missing ones to the PRD.
```

### "Gap between docs and reality"
→ Prioritize codebase analysis over docs when they conflict

**Prompt:**
```
The code shows [X] but docs say [Y].
Update the PRD to reflect the actual implementation, and note any discrepancies as decisions to make.
```

### "Specs are inconsistent with existing code patterns"
→ AI should follow existing patterns, not invent new ones

**Prompt:**
```
Analyze the existing code patterns in [path] and update specs to follow them.
Document the patterns in AGENTS.md under "Codebase Patterns".
```

### "Existing tests are failing"
→ Fix before running Ralph

**Prompt:**
```
The existing tests are failing. List the failures and help me fix them before we proceed.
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

## Key Differences from Scenario 1

| Aspect | Scenario 1 | Scenario 2 |
|--------|------------|------------|
| PRD | Already have it | Need to create from partial docs |
| AI Analysis | PRD + code | Docs + code + questions to you |
| Extra Step | None | PRD expansion (Step 2.4) |
| Time | ~30-45 min | ~45-60 min |

The extra time in Scenario 2 is spent creating a proper PRD from your partial documentation. This is important because Ralph needs clear specs to work effectively.
