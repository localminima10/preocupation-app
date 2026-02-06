"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  async function handleDeleteAccount() {
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/account", { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to delete account. Please try again.");
      }

      const supabase = createClient();
      await supabase.auth.signOut();
      router.push("/login");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Deletion failed. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <div className="card">
        <h1>Settings</h1>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>Account</h2>
          <button onClick={handleSignOut} className="btn-secondary">
            Sign out
          </button>
        </section>

        <section>
          <h2 style={{ fontSize: "1.1rem", marginBottom: "0.5rem", color: "#c0392b" }}>
            Danger Zone
          </h2>

          {!showConfirm ? (
            <button
              onClick={() => setShowConfirm(true)}
              className="btn-danger"
            >
              Delete account
            </button>
          ) : (
            <div className="confirm-box">
              <p style={{ marginBottom: "0.75rem" }}>
                This will permanently delete your account and all your data. This cannot be undone.
              </p>
              {error && <div className="form-error">{error}</div>}
              <div style={{ display: "flex", gap: "0.75rem" }}>
                <button
                  onClick={handleDeleteAccount}
                  disabled={loading}
                  className="btn-danger"
                >
                  {loading ? "Deleting..." : "Yes, delete my account"}
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  disabled={loading}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
