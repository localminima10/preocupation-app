-- Migration: Create core tables for Preocupation App
-- Tables: worries, analyses, action_items, ai_reflections

-- ============================================================
-- WORRIES
-- ============================================================
CREATE TABLE worries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'PENDING'
    CHECK (status IN ('PENDING', 'ANALYZED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_worries_user_id ON worries(user_id);
CREATE INDEX idx_worries_status ON worries(user_id, status);

-- ============================================================
-- ANALYSES
-- ============================================================
CREATE TABLE analyses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  worry_id UUID NOT NULL REFERENCES worries(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  fact_text TEXT NOT NULL,
  excess_category TEXT NOT NULL
    CHECK (excess_category IN ('emotion', 'belief', 'imagined_scenario')),
  branch TEXT NOT NULL
    CHECK (branch IN ('requires_action', 'no_action')),
  action_text TEXT,
  action_datetime TIMESTAMPTZ,
  recognized_outcome TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_analyses_user_id ON analyses(user_id);
CREATE INDEX idx_analyses_worry_id ON analyses(worry_id);

-- ============================================================
-- ACTION ITEMS
-- ============================================================
CREATE TABLE action_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  worry_id UUID REFERENCES worries(id) ON DELETE SET NULL,
  fact_context TEXT NOT NULL,
  action_text TEXT NOT NULL,
  scheduled_at TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL DEFAULT 'PENDING'
    CHECK (status IN ('PENDING', 'COMPLETED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_action_items_user_id ON action_items(user_id);
CREATE INDEX idx_action_items_status ON action_items(user_id, status);

-- ============================================================
-- AI REFLECTIONS
-- ============================================================
CREATE TABLE ai_reflections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  analysis_id UUID NOT NULL REFERENCES analyses(id) ON DELETE CASCADE,
  emotions TEXT[] NOT NULL,
  beliefs TEXT[] NOT NULL,
  insight TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_ai_reflections_analysis_id ON ai_reflections(analysis_id);
