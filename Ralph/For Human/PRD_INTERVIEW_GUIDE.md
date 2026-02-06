# PRD Interview Guide

> **For**: You (the human)
> **Purpose**: Prompts to have an AI interview you and generate a complete PRD
> **Output**: A PRD ready to be converted into Ralph specs
> **Time**: ~15-20 minutes for interview + AI generation

---

## Overview

This guide helps you create a Product Requirements Document (PRD) through an AI-assisted interview process. The AI will:

1. Ask you focused questions about your project
2. Fill in gaps with sensible defaults based on context
3. Propose alternatives and flag potential issues
4. Generate a complete PRD ready for Ralph

---

## How to Use This Guide

1. **Start a conversation** with Claude Code or your AI assistant
2. **Copy the Master Prompt** below and paste it
3. **Answer the questions** the AI asks (short answers are fine)
4. **Review the generated PRD** and request adjustments
5. **Save the PRD** to your project folder

---

## The Master Prompt

Copy and paste this entire prompt to start the interview:

```
I need you to help me create a PRD (Product Requirements Document) for a new project through a quick interview process.

## Your Role

You are a senior product manager helping me define my project. You will:
1. Ask me focused questions (one at a time, keep it conversational)
2. Fill in gaps with sensible defaults when I don't have answers
3. Propose alternatives and flag potential issues you see
4. Generate a complete PRD at the end

## Interview Style

- Keep questions SHORT and FOCUSED
- Ask ONE question at a time
- If my answer is vague, make a reasonable assumption and confirm it
- If you see potential issues or better alternatives, propose them
- Don't ask about things you can reasonably infer

## Project Types I Work On

- Web applications
- SaaS products
- Automations (Zapier, n8n, MCP integrations)

## What I Usually Have

- A concept/idea
- Some features in mind (not fully structured)
- A problem I want to solve
- Usually a solution approach

## PRD Output Requirements

The final PRD must include:
1. Project Overview (name, one-liner, problem statement)
2. Target Users (who and why)
3. Core Value Proposition
4. Jobs to Be Done (JTBD) - high-level user needs
5. Features broken into Topics of Concern (for Ralph specs)
6. For each feature: requirements + acceptance criteria
7. Technical Considerations (stack, integrations, constraints)
8. MVP Scope (what's in v1 vs later)
9. Success Metrics (how we know it works)

## Interview Flow

1. **The Big Picture** (3-4 questions)
   - What is this? What problem does it solve?

2. **Users & Value** (2-3 questions)
   - Who uses it? Why do they care?

3. **Core Features** (3-4 questions)
   - What can users do? What's most important?

4. **Technical Context** (2-3 questions)
   - Stack preferences, integrations, constraints

5. **Scope & Priority** (2-3 questions)
   - What's MVP? What's later?

After the interview, generate the complete PRD in markdown format.

## Start Now

Begin the interview. Ask me your first question about the project.
```

---

## What to Expect

### The Interview (~10-15 questions)

The AI will ask questions like:

**Big Picture:**
- "What's the one-sentence description of what you're building?"
- "What problem does this solve, and for whom?"

**Users & Value:**
- "Who's the primary user? What's their current pain?"
- "What's the 'aha moment' - when do users get value?"

**Core Features:**
- "What are the 3-5 core things a user can DO in this product?"
- "Which feature is the absolute must-have for launch?"

**Technical:**
- "Any tech stack preferences or constraints?"
- "What external services/APIs does this integrate with?"

**Scope:**
- "What's the smallest version that would be useful?"
- "What features are you tempted to include but should wait?"

### AI Behavior

The AI will:
- **Fill gaps**: If you say "I'm not sure about the database", it might suggest "I'd recommend PostgreSQL for this use case because [reason]. Sound good?"
- **Propose alternatives**: If you describe a complex feature, it might say "That's ambitious for v1. Would you consider [simpler alternative] first, then expanding later?"
- **Flag issues**: If it sees a potential problem, it'll mention it: "One thing to consider - if users can [X], you'll need to handle [Y]. Want me to include that?"

---

## After the Interview

### Reviewing the PRD

Once generated, review for:
- [ ] Accuracy - Does it capture your vision?
- [ ] Completeness - Any missing features?
- [ ] Scope - Is MVP realistic?
- [ ] Topics - Are features properly separated for specs?

### Requesting Adjustments

Use prompts like:
- "Add [feature] to the core features"
- "Move [feature] from MVP to v2"
- "The acceptance criteria for [feature] should include [detail]"
- "Expand on the [section] - I want more detail about [aspect]"

### Saving the PRD

Ask the AI:
```
Save the PRD to [YOUR_PROJECT_PATH]/PRD.md
```

Or copy it manually to your project folder.

---

## Quick Interview Option

If you're in a hurry, use this condensed prompt:

```
Quick PRD interview for my project. Ask me 8-10 essential questions, then generate a complete PRD. Be efficient - infer what you can, confirm assumptions briefly.

Project type: [web app / SaaS / automation]
I have: [idea / rough features / problem to solve]

Start the interview.
```

---

## PRD to Ralph Specs

After you have your PRD, the next step is converting it to Ralph specs. The PRD is structured to make this easy:

| PRD Section | Becomes |
|-------------|---------|
| Jobs to Be Done | High-level organization |
| Topics of Concern | Individual spec files (`specs/*.md`) |
| Requirements | Spec requirements section |
| Acceptance Criteria | Spec acceptance criteria |
| Technical Considerations | AGENTS.md + constraints in specs |

Use this prompt to convert:

```
Read the PRD at [PATH]/PRD.md and the Ralph guide at Ralph/For AI/RALPH_GUIDE.md.

Convert the PRD into Ralph spec files:
1. Create one spec file per Topic of Concern
2. Use the template at Ralph/specs/_SPEC_TEMPLATE.md
3. Include all requirements and acceptance criteria from the PRD
4. Add edge cases based on your understanding

Create the spec files in Ralph/specs/
```

---

## Example Interview Flow

Here's what a real interview might look like:

---

**AI**: What's the one-sentence description of what you're building?

**You**: A tool that helps content creators repurpose their long videos into short clips for social media.

**AI**: Got it - a video repurposing tool for creators. What's the main pain point this solves? Is it the time spent manually finding good clips, the editing work, or something else?

**You**: Mainly finding the good moments in long videos. It takes forever to watch through and find the highlights.

**AI**: Makes sense. So the core value is automatically identifying highlight-worthy moments in long-form video. Is the user uploading videos directly, or connecting their YouTube/podcast accounts?

**You**: YouTube connection would be ideal, but upload works too for MVP.

**AI**: I'd suggest starting with direct upload for MVP - YouTube API integration adds complexity and auth flows. You can add YouTube import in v2. Sound reasonable?

**You**: Yeah that makes sense.

**AI**: Who's the primary user - individual creators, agencies managing multiple creators, or both?

**You**: Individual creators first, maybe agencies later.

**AI**: Perfect. For identifying highlights, are you thinking AI-based detection (finds engaging moments automatically) or manual marking with AI assistance?

**You**: AI-based would be amazing but might be hard. Maybe start with detecting applause, laughter, or key phrases?

**AI**: That's a smart MVP approach. Audio-based detection for engagement signals (laughter, applause, emphasis) plus keyword spotting. The AI can suggest clips, user approves/rejects. Now, once clips are identified, what happens next - does the user export them, or do you also handle posting to social platforms?

...

---

## Tips for Better PRDs

1. **Be honest about uncertainty** - Say "I'm not sure" and let AI suggest
2. **Think in user actions** - "Users can..." is clearer than "The system will..."
3. **Start smaller than you think** - AI will help you cut scope
4. **Name your MVP** - What's the smallest useful version?
5. **Accept AI suggestions** - They're usually good defaults

---

## Troubleshooting

### AI asks too many questions
Say: "Let's speed up. Assume reasonable defaults and just confirm major decisions."

### PRD is too vague
Say: "Expand the acceptance criteria for each feature. Be more specific about what 'done' looks like."

### PRD is too ambitious
Say: "This scope is too big. Help me cut it to a realistic 4-week MVP."

### Features aren't well separated
Say: "Reorganize the Topics of Concern. Each should pass the 'one sentence without and' test."

### Missing something important
Say: "Add a section about [authentication / payments / integrations / etc.]"

---

## Next Steps

After you have your PRD:

1. **Save it** to your project folder as `PRD.md`
2. **Proceed to Ralph setup** using `SETUP_PROMPTS_FOR_HUMAN.md`
3. **Step 2 of setup** will have the AI convert your PRD to specs

The flow is:
```
PRD Interview → PRD.md → Ralph Setup → specs/*.md → Planning → Building
```

---

## Appendix: Specialized Interview Variants

### For Automation Projects (Zapier/n8n)

Add this context to the master prompt:

```
Additional context for this automation project:
- This is an automation/integration project using [Zapier/n8n/MCP]
- Focus questions on: triggers, actions, data flow, error handling
- Consider: rate limits, authentication, webhook reliability
- MVP might be a single workflow before expanding
```

### For SaaS Products

Add this context:

```
Additional context for this SaaS:
- Include questions about: pricing model, multi-tenancy, user roles
- Consider: onboarding flow, billing integration, usage limits
- Think about: free tier vs paid, trial periods
```

### For Internal Tools

Add this context:

```
Additional context for this internal tool:
- Users are [team/role] at [company context]
- No need for: public marketing, complex auth, billing
- Focus on: solving the specific workflow problem efficiently
```
