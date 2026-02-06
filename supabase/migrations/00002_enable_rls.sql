-- Migration: Enable RLS and create policies for all tables
-- Every table is filtered by auth.uid() = user_id

-- ============================================================
-- ENABLE RLS
-- ============================================================
ALTER TABLE worries ENABLE ROW LEVEL SECURITY;
ALTER TABLE analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE action_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_reflections ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- WORRIES POLICIES
-- ============================================================
CREATE POLICY "Users can view own worries"
  ON worries FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own worries"
  ON worries FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own worries"
  ON worries FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own worries"
  ON worries FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================
-- ANALYSES POLICIES
-- ============================================================
CREATE POLICY "Users can view own analyses"
  ON analyses FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own analyses"
  ON analyses FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own analyses"
  ON analyses FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own analyses"
  ON analyses FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================
-- ACTION ITEMS POLICIES
-- ============================================================
CREATE POLICY "Users can view own action items"
  ON action_items FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own action items"
  ON action_items FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own action items"
  ON action_items FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own action items"
  ON action_items FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================================
-- AI REFLECTIONS POLICIES
-- ai_reflections doesn't have user_id directly; access is
-- controlled via the analysis_id join. We create policies
-- that check ownership through the analyses table.
-- ============================================================
CREATE POLICY "Users can view own reflections"
  ON ai_reflections FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM analyses
      WHERE analyses.id = ai_reflections.analysis_id
        AND analyses.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert own reflections"
  ON ai_reflections FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM analyses
      WHERE analyses.id = ai_reflections.analysis_id
        AND analyses.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own reflections"
  ON ai_reflections FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM analyses
      WHERE analyses.id = ai_reflections.analysis_id
        AND analyses.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own reflections"
  ON ai_reflections FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM analyses
      WHERE analyses.id = ai_reflections.analysis_id
        AND analyses.user_id = auth.uid()
    )
  );
