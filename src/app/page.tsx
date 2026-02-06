"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import NavBar from "@/components/NavBar";
import type { Database } from "@/lib/database.types";

type Worry = Database["public"]["Tables"]["worries"]["Row"];

const MAX_BULK_LINES = 100;

export default function HomePage() {
  const [worries, setWorries] = useState<Worry[]>([]);
  const [singleInput, setSingleInput] = useState("");
  const [bulkInput, setBulkInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showBulk, setShowBulk] = useState(false);

  const supabase = createClient();

  const loadWorries = useCallback(async () => {
    const { data, error } = await supabase
      .from("worries")
      .select("*")
      .eq("status", "PENDING")
      .order("created_at", { ascending: false });

    if (error) {
      setError("Failed to load worries.");
      return;
    }
    setWorries((data as Worry[]) || []);
  }, [supabase]);

  useEffect(() => {
    loadWorries();
  }, [loadWorries]);

  async function handleSingleCapture(e: React.FormEvent) {
    e.preventDefault();
    const text = singleInput.trim();
    if (!text) return;

    setError(null);
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setError("You must be logged in.");
      setLoading(false);
      return;
    }

    const { error } = await supabase
      .from("worries")
      .insert({ user_id: user.id, text, status: "PENDING" });

    if (error) {
      setError("Failed to save worry. Please try again.");
      setLoading(false);
      return;
    }

    setSingleInput("");
    setLoading(false);
    await loadWorries();
  }

  async function handleBulkImport() {
    const lines = bulkInput
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    if (lines.length === 0) {
      setError("No worries to import. Enter one worry per line.");
      return;
    }

    if (lines.length > MAX_BULK_LINES) {
      setError(`Too many lines (${lines.length}). Maximum is ${MAX_BULK_LINES}.`);
      return;
    }

    setError(null);
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setError("You must be logged in.");
      setLoading(false);
      return;
    }

    const rows = lines.map((text) => ({
      user_id: user.id,
      text,
      status: "PENDING" as const,
    }));

    const { error } = await supabase.from("worries").insert(rows);

    if (error) {
      setError("Failed to import worries. No partial records were created.");
      setLoading(false);
      return;
    }

    setBulkInput("");
    setLoading(false);
    await loadWorries();
  }

  return (
    <>
      <NavBar />
      <div className="page" style={{ alignItems: "start", paddingTop: "1rem" }}>
        <div className="card">
          <h1>Inbox</h1>
          <p style={{ marginBottom: "1.25rem" }}>
            Capture your worries quickly. Get them out of your head.
          </p>

          {error && <div className="form-error" style={{ marginBottom: "1rem" }}>{error}</div>}

          {/* Single capture */}
          <form onSubmit={handleSingleCapture} className="auth-form" style={{ marginBottom: "1.5rem" }}>
            <label htmlFor="single-worry">Quick capture</label>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <input
                id="single-worry"
                type="text"
                value={singleInput}
                onChange={(e) => setSingleInput(e.target.value)}
                placeholder="What's on your mind?"
                style={{ flex: 1 }}
                disabled={loading}
              />
              <button type="submit" disabled={loading || !singleInput.trim()}>
                Add
              </button>
            </div>
          </form>

          {/* Bulk paste toggle */}
          <div style={{ marginBottom: "1.5rem" }}>
            <button
              type="button"
              onClick={() => setShowBulk(!showBulk)}
              className="btn-secondary"
              style={{ fontSize: "0.85rem" }}
            >
              {showBulk ? "Hide bulk paste" : "Paste multiple worries"}
            </button>

            {showBulk && (
              <div style={{ marginTop: "0.75rem" }}>
                <p style={{ fontSize: "0.85rem", marginBottom: "0.5rem" }}>
                  Paste one worry per line. Blank lines will be ignored. Maximum {MAX_BULK_LINES} lines.
                </p>
                <textarea
                  value={bulkInput}
                  onChange={(e) => setBulkInput(e.target.value)}
                  rows={6}
                  placeholder={"Worry one\nWorry two\nWorry three"}
                  style={{
                    width: "100%",
                    padding: "0.65rem 0.75rem",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    fontFamily: "inherit",
                    fontSize: "1rem",
                    resize: "vertical",
                  }}
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={handleBulkImport}
                  disabled={loading || !bulkInput.trim()}
                  style={{ marginTop: "0.5rem" }}
                  className="btn-primary"
                >
                  {loading ? "Importing..." : "Import worries"}
                </button>
              </div>
            )}
          </div>

          {/* Pending worries list */}
          <h2 style={{ fontSize: "1.1rem", marginBottom: "0.75rem" }}>
            Pending worries ({worries.length})
          </h2>

          {worries.length === 0 ? (
            <p style={{ fontSize: "0.9rem" }}>
              No pending worries. Capture one above or enjoy the calm.
            </p>
          ) : (
            <ul className="worry-list">
              {worries.map((w) => (
                <li key={w.id} className="worry-item">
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
