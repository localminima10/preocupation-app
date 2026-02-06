"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import NavBar from "@/components/NavBar";
import type { Database } from "@/lib/database.types";

type Worry = Database["public"]["Tables"]["worries"]["Row"];
type ExcessCategory = "emotion" | "belief" | "imagined_scenario";
type Branch = "requires_action" | "no_action";

const HYPOTHETICAL_PATTERNS = /\b(what if|might|could|maybe|perhaps|possibly|probably)\b/i;

const DRAFT_KEY_PREFIX = "preocupation_draft_";

interface AnalysisDraft {
  step: number;
  factText: string;
  excessCategory: ExcessCategory | null;
  branch: Branch | null;
  actionText: string;
  actionDatetime: string;
  recognizedOutcome: string;
}

function saveDraft(worryId: string, draft: AnalysisDraft) {
  try {
    localStorage.setItem(DRAFT_KEY_PREFIX + worryId, JSON.stringify(draft));
  } catch {
    // localStorage unavailable
  }
}

function loadDraft(worryId: string): AnalysisDraft | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY_PREFIX + worryId);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function clearDraft(worryId: string) {
  try {
    localStorage.removeItem(DRAFT_KEY_PREFIX + worryId);
  } catch {
    // ignore
  }
}

interface ReflectionData {
  emotions: string[];
  beliefs: string[];
  insight: string;
}

export default function ReviewPage() {
  const [worries, setWorries] = useState<Worry[]>([]);
  const [selectedWorry, setSelectedWorry] = useState<Worry | null>(null);
  const [step, setStep] = useState(1);
  const [factText, setFactText] = useState("");
  const [excessCategory, setExcessCategory] = useState<ExcessCategory | null>(null);
  const [branch, setBranch] = useState<Branch | null>(null);
  const [actionText, setActionText] = useState("");
  const [actionDatetime, setActionDatetime] = useState("");
  const [recognizedOutcome, setRecognizedOutcome] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [hypotheticalWarning, setHypotheticalWarning] = useState(false);

  // AI reflection state
  const [analysisId, setAnalysisId] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [reflection, setReflection] = useState<ReflectionData | null>(null);

  const supabase = createClient();

  const loadWorries = useCallback(async () => {
    const { data } = await supabase
      .from("worries")
      .select("*")
      .eq("status", "PENDING")
      .order("created_at", { ascending: false });

    setWorries((data as Worry[]) || []);
  }, [supabase]);

  useEffect(() => {
    loadWorries();
  }, [loadWorries]);

  // Save draft on state changes
  useEffect(() => {
    if (selectedWorry) {
      saveDraft(selectedWorry.id, {
        step,
        factText,
        excessCategory,
        branch,
        actionText,
        actionDatetime,
        recognizedOutcome,
      });
    }
  }, [selectedWorry, step, factText, excessCategory, branch, actionText, actionDatetime, recognizedOutcome]);

  function selectWorry(worry: Worry) {
    const draft = loadDraft(worry.id);
    if (draft) {
      setStep(draft.step);
      setFactText(draft.factText);
      setExcessCategory(draft.excessCategory);
      setBranch(draft.branch);
      setActionText(draft.actionText);
      setActionDatetime(draft.actionDatetime);
      setRecognizedOutcome(draft.recognizedOutcome);
    } else {
      resetForm();
    }
    setSelectedWorry(worry);
    setError(null);
  }

  function resetForm() {
    setStep(1);
    setFactText("");
    setExcessCategory(null);
    setBranch(null);
    setActionText("");
    setActionDatetime("");
    setRecognizedOutcome("");
    setHypotheticalWarning(false);
    setAnalysisId(null);
    setAiLoading(false);
    setAiError(null);
    setReflection(null);
  }

  function handleSkip() {
    if (selectedWorry) clearDraft(selectedWorry.id);
    setSelectedWorry(null);
    resetForm();
  }

  async function handleDelete() {
    if (!selectedWorry) return;
    setLoading(true);

    await supabase.from("worries").delete().eq("id", selectedWorry.id);
    clearDraft(selectedWorry.id);
    setSelectedWorry(null);
    resetForm();
    setLoading(false);
    await loadWorries();
  }

  function handleFactNext() {
    if (!factText.trim()) {
      setError("Please describe the factual core of this worry.");
      return;
    }
    setHypotheticalWarning(HYPOTHETICAL_PATTERNS.test(factText));
    setError(null);
    setStep(2);
  }

  function handleCategoryNext(cat: ExcessCategory) {
    setExcessCategory(cat);
    setError(null);
    setStep(3);
  }

  function handleBranchNext(b: Branch) {
    setBranch(b);
    setError(null);
    setStep(4);
  }

  async function fetchReflection(aId: string) {
    if (!selectedWorry || !excessCategory || !branch) return;
    setAiLoading(true);
    setAiError(null);

    try {
      const res = await fetch("/api/reflect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          analysisId: aId,
          worryText: selectedWorry.text,
          factText: factText.trim(),
          excessCategory,
          branch,
        }),
      });

      const data = await res.json();

      if (data.fallback) {
        setAiError(data.error || "insight indisponível, tente novamente");
      } else {
        setReflection({
          emotions: data.emotions,
          beliefs: data.beliefs,
          insight: data.insight,
        });
      }
    } catch {
      setAiError("insight indisponível, tente novamente");
    } finally {
      setAiLoading(false);
    }
  }

  async function handleComplete() {
    if (!selectedWorry || !excessCategory || !branch) return;
    setError(null);

    if (branch === "requires_action") {
      if (!actionText.trim()) {
        setError("Please specify what action you will take.");
        return;
      }
      if (!actionDatetime) {
        setError("Please choose when you will do this.");
        return;
      }
    }

    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setError("You must be logged in.");
      setLoading(false);
      return;
    }

    // Create analysis record
    const { data: analysisData, error: analysisError } = await supabase.from("analyses").insert({
      worry_id: selectedWorry.id,
      user_id: user.id,
      fact_text: factText.trim(),
      excess_category: excessCategory,
      branch,
      action_text: branch === "requires_action" ? actionText.trim() : null,
      action_datetime: branch === "requires_action" ? actionDatetime : null,
      recognized_outcome: branch === "no_action" ? (recognizedOutcome.trim() || "released") : null,
    }).select("id").single();

    if (analysisError || !analysisData) {
      setError("Failed to save analysis. Please try again.");
      setLoading(false);
      return;
    }

    const newAnalysisId = analysisData.id;
    setAnalysisId(newAnalysisId);

    // If requires_action, create action item
    if (branch === "requires_action") {
      await supabase.from("action_items").insert({
        user_id: user.id,
        worry_id: selectedWorry.id,
        fact_context: factText.trim(),
        action_text: actionText.trim(),
        scheduled_at: actionDatetime,
        status: "PENDING",
      });
    }

    // Mark worry as analyzed
    await supabase
      .from("worries")
      .update({ status: "ANALYZED" })
      .eq("id", selectedWorry.id);

    clearDraft(selectedWorry.id);
    setLoading(false);

    // Move to AI reflection step
    setStep(5);
    fetchReflection(newAnalysisId);
  }

  async function handleSaveReflection() {
    if (!analysisId || !reflection) return;
    setLoading(true);

    await supabase.from("ai_reflections").insert({
      analysis_id: analysisId,
      emotions: reflection.emotions,
      beliefs: reflection.beliefs,
      insight: reflection.insight,
    });

    setSelectedWorry(null);
    resetForm();
    setLoading(false);
    await loadWorries();
  }

  function handleDismissReflection() {
    setSelectedWorry(null);
    resetForm();
    loadWorries();
  }

  const totalSteps = 5;

  // Render the guided flow if a worry is selected
  if (selectedWorry) {
    return (
      <>
        <NavBar />
        <div className="page" style={{ alignItems: "start", paddingTop: "1rem" }}>
          <div className="card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <h1 style={{ fontSize: "1.2rem", margin: 0 }}>Analyzing worry</h1>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <button onClick={handleSkip} className="btn-secondary" disabled={loading}>
                  Skip
                </button>
                <button onClick={handleDelete} className="btn-danger" disabled={loading}>
                  Delete
                </button>
              </div>
            </div>

            <div className="worry-item" style={{ marginBottom: "1rem", background: "#f9faf9" }}>
              <span>{selectedWorry.text}</span>
            </div>

            {/* Step indicator */}
            <div className="step-indicator">
              {Array.from({ length: totalSteps }, (_, i) => (
                <div
                  key={i}
                  className={`step-dot ${i + 1 === step ? "active" : ""} ${i + 1 < step ? "done" : ""}`}
                />
              ))}
            </div>

            {error && <div className="form-error" style={{ marginBottom: "1rem" }}>{error}</div>}

            {/* Step 1: Fact Extraction */}
            {step === 1 && (
              <div>
                <h2 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>
                  Step 1: Extract the facts
                </h2>
                <p style={{ fontSize: "0.85rem", marginBottom: "0.75rem" }}>
                  Rewrite this worry as a factual statement. Strip away assumptions, emotions, and hypotheticals.
                </p>
                <textarea
                  value={factText}
                  onChange={(e) => setFactText(e.target.value)}
                  rows={4}
                  placeholder="What is the factual core of this worry?"
                  style={{
                    width: "100%",
                    padding: "0.65rem 0.75rem",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    fontFamily: "inherit",
                    fontSize: "1rem",
                    resize: "vertical",
                  }}
                />
                {hypotheticalWarning && (
                  <p style={{ fontSize: "0.85rem", color: "#856404", marginTop: "0.5rem" }}>
                    Heads up: your text contains hypothetical language. Try to focus on what is actually true right now.
                  </p>
                )}
                <button onClick={handleFactNext} className="btn-primary" style={{ marginTop: "0.75rem" }}>
                  Next
                </button>
              </div>
            )}

            {/* Step 2: Excess Classification */}
            {step === 2 && (
              <div>
                <h2 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>
                  Step 2: What is the excess?
                </h2>
                <p style={{ fontSize: "0.85rem", marginBottom: "0.75rem" }}>
                  Beyond the facts, what is the worry amplified by?
                </p>
                {hypotheticalWarning && (
                  <p style={{ fontSize: "0.85rem", color: "#856404", marginBottom: "0.75rem" }}>
                    Your fact text contained hypothetical language — consider if this is an imagined scenario.
                  </p>
                )}
                <div className="option-group">
                  <button
                    className={`option-btn ${excessCategory === "emotion" ? "selected" : ""}`}
                    onClick={() => handleCategoryNext("emotion")}
                  >
                    Emotion — feelings amplifying the worry (anxiety, fear, anger)
                  </button>
                  <button
                    className={`option-btn ${excessCategory === "belief" ? "selected" : ""}`}
                    onClick={() => handleCategoryNext("belief")}
                  >
                    Belief — an assumption or rule I hold as true
                  </button>
                  <button
                    className={`option-btn ${excessCategory === "imagined_scenario" ? "selected" : ""}`}
                    onClick={() => handleCategoryNext("imagined_scenario")}
                  >
                    Imagined scenario — a &quot;what if&quot; story about the future
                  </button>
                </div>
                <button onClick={() => setStep(1)} className="btn-secondary" style={{ marginTop: "0.5rem" }}>
                  Back
                </button>
              </div>
            )}

            {/* Step 3: Decision Branch */}
            {step === 3 && (
              <div>
                <h2 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>
                  Step 3: Does this require action?
                </h2>
                <p style={{ fontSize: "0.85rem", marginBottom: "0.75rem" }}>
                  Based on the facts, do you need to do something about this?
                </p>
                <div className="option-group">
                  <button
                    className={`option-btn ${branch === "requires_action" ? "selected" : ""}`}
                    onClick={() => handleBranchNext("requires_action")}
                  >
                    Yes, I need to take action
                  </button>
                  <button
                    className={`option-btn ${branch === "no_action" ? "selected" : ""}`}
                    onClick={() => handleBranchNext("no_action")}
                  >
                    No action needed — I can let this go
                  </button>
                </div>
                <button onClick={() => setStep(2)} className="btn-secondary" style={{ marginTop: "0.5rem" }}>
                  Back
                </button>
              </div>
            )}

            {/* Step 4: Completion */}
            {step === 4 && branch === "requires_action" && (
              <div>
                <h2 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>
                  Step 4: Define your action
                </h2>
                <p style={{ fontSize: "0.85rem", marginBottom: "0.75rem" }}>
                  What specifically will you do, and when?
                </p>
                <div className="auth-form">
                  <label htmlFor="action-text">Action</label>
                  <input
                    id="action-text"
                    type="text"
                    value={actionText}
                    onChange={(e) => setActionText(e.target.value)}
                    placeholder="e.g., Call the doctor to schedule appointment"
                    required
                  />

                  <label htmlFor="action-datetime">When</label>
                  <input
                    id="action-datetime"
                    type="datetime-local"
                    value={actionDatetime}
                    onChange={(e) => setActionDatetime(e.target.value)}
                    required
                  />
                </div>
                <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
                  <button onClick={() => setStep(3)} className="btn-secondary">
                    Back
                  </button>
                  <button onClick={handleComplete} className="btn-primary" disabled={loading}>
                    {loading ? "Saving..." : "Complete analysis"}
                  </button>
                </div>
              </div>
            )}

            {step === 4 && branch === "no_action" && (
              <div>
                <h2 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>
                  Step 4: Release this worry
                </h2>
                <p style={{ fontSize: "0.85rem", marginBottom: "0.75rem" }}>
                  How would you describe recognizing this? (optional)
                </p>
                <div className="auth-form">
                  <input
                    type="text"
                    value={recognizedOutcome}
                    onChange={(e) => setRecognizedOutcome(e.target.value)}
                    placeholder="e.g., I recognize this is just anxiety"
                  />
                </div>
                <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
                  <button onClick={() => setStep(3)} className="btn-secondary">
                    Back
                  </button>
                  <button onClick={handleComplete} className="btn-primary" disabled={loading}>
                    {loading ? "Saving..." : "Complete analysis"}
                  </button>
                </div>
              </div>
            )}

            {/* Step 5: AI Reflection */}
            {step === 5 && (
              <div>
                <h2 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>
                  AI Reflection
                </h2>

                {aiLoading && (
                  <p style={{ fontSize: "0.9rem", color: "var(--muted)" }}>
                    Generating reflection suggestions...
                  </p>
                )}

                {aiError && !reflection && (
                  <div>
                    <p style={{ fontSize: "0.9rem", color: "#856404", marginBottom: "0.75rem" }}>
                      {aiError}
                    </p>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button
                        onClick={() => analysisId && fetchReflection(analysisId)}
                        className="btn-secondary"
                        disabled={aiLoading}
                      >
                        Retry
                      </button>
                      <button onClick={handleDismissReflection} className="btn-primary">
                        Done
                      </button>
                    </div>
                  </div>
                )}

                {reflection && (
                  <div>
                    <p style={{ fontSize: "0.85rem", marginBottom: "1rem" }}>
                      Review and edit these suggestions before saving.
                    </p>

                    <div style={{ marginBottom: "1rem" }}>
                      <label style={{ fontWeight: 600, fontSize: "0.9rem" }}>Emotions</label>
                      {reflection.emotions.map((em, i) => (
                        <input
                          key={i}
                          type="text"
                          value={em}
                          onChange={(e) => {
                            const updated = [...reflection.emotions];
                            updated[i] = e.target.value;
                            setReflection({ ...reflection, emotions: updated });
                          }}
                          style={{
                            display: "block",
                            width: "100%",
                            marginTop: "0.35rem",
                            padding: "0.5rem 0.75rem",
                            border: "1px solid var(--border)",
                            borderRadius: "8px",
                            fontFamily: "inherit",
                            fontSize: "0.95rem",
                          }}
                        />
                      ))}
                    </div>

                    <div style={{ marginBottom: "1rem" }}>
                      <label style={{ fontWeight: 600, fontSize: "0.9rem" }}>Beliefs</label>
                      {reflection.beliefs.map((b, i) => (
                        <input
                          key={i}
                          type="text"
                          value={b}
                          onChange={(e) => {
                            const updated = [...reflection.beliefs];
                            updated[i] = e.target.value;
                            setReflection({ ...reflection, beliefs: updated });
                          }}
                          style={{
                            display: "block",
                            width: "100%",
                            marginTop: "0.35rem",
                            padding: "0.5rem 0.75rem",
                            border: "1px solid var(--border)",
                            borderRadius: "8px",
                            fontFamily: "inherit",
                            fontSize: "0.95rem",
                          }}
                        />
                      ))}
                    </div>

                    <div style={{ marginBottom: "1rem" }}>
                      <label style={{ fontWeight: 600, fontSize: "0.9rem" }}>Insight</label>
                      <textarea
                        value={reflection.insight}
                        onChange={(e) => setReflection({ ...reflection, insight: e.target.value })}
                        rows={3}
                        style={{
                          display: "block",
                          width: "100%",
                          marginTop: "0.35rem",
                          padding: "0.5rem 0.75rem",
                          border: "1px solid var(--border)",
                          borderRadius: "8px",
                          fontFamily: "inherit",
                          fontSize: "0.95rem",
                          resize: "vertical",
                        }}
                      />
                    </div>

                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button onClick={handleSaveReflection} className="btn-primary" disabled={loading}>
                        {loading ? "Saving..." : "Save reflection"}
                      </button>
                      <button onClick={handleDismissReflection} className="btn-secondary">
                        Skip
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </>
    );
  }

  // Worry selection list
  return (
    <>
      <NavBar />
      <div className="page" style={{ alignItems: "start", paddingTop: "1rem" }}>
        <div className="card">
          <h1>Review</h1>
          <p style={{ marginBottom: "1.25rem" }}>
            Select a pending worry to analyze. Work through each step to separate facts from fiction.
          </p>

          {worries.length === 0 ? (
            <p style={{ fontSize: "0.9rem" }}>
              No pending worries to review. Capture some in the Inbox first.
            </p>
          ) : (
            <ul className="worry-list">
              {worries.map((w) => (
                <li key={w.id} className="worry-item" style={{ cursor: "pointer" }} onClick={() => selectWorry(w)}>
                  <span>{w.text}</span>
                  <small>{new Date(w.created_at).toLocaleDateString()}</small>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
