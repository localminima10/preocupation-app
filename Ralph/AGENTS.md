# AGENTS.md - Operational Guide

## Project: Preocupation App

**Stack**: TypeScript / Next.js / Supabase

---

## Build & Run

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build production bundle
npm run build

# Start production server
npm run start
```

---

## Validation Commands

```bash
# Run all tests
npm test

# Type checking
npm run typecheck

# Lint
npm run lint

# Optional formatting
npm run format
```

---

## Codebase Patterns

- App Router pages: `src/app/**`
- Reusable UI components: `src/components/**`
- Server-side API routes: `src/app/api/**`
- Shared utilities: `src/lib/**`
- Data access and policies: `supabase/**`

---

## Operational Notes

- Always keep OpenAI key and Supabase service credentials server-side only.
- Enforce row-level security for all user-owned tables.
- AI reflection failure must not block analysis completion.
- If a linked analyzed worry is deleted, keep action item and detach relation.

---

## Key Directories

| Path | Purpose |
|------|---------|
| `../` | Project root and source tree |
| `../src/lib` | Shared utilities |
| `specs` | Requirement specifications |
