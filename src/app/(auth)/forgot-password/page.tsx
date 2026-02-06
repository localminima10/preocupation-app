"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setSent(true);
    setLoading(false);
  }

  return (
    <div className="page">
      <div className="card">
        <h1>Forgot Password</h1>

        {sent ? (
          <>
            <p style={{ marginBottom: "1rem" }}>
              Check your email for a password reset link.
            </p>
            <div className="auth-links">
              <Link href="/login">Back to login</Link>
            </div>
          </>
        ) : (
          <>
            <p style={{ marginBottom: "1.5rem" }}>
              Enter your email and we&apos;ll send you a reset link.
            </p>

            <form onSubmit={handleSubmit} className="auth-form">
              {error && <div className="form-error">{error}</div>}

              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                placeholder="you@example.com"
              />

              <button type="submit" disabled={loading}>
                {loading ? "Sending..." : "Send reset link"}
              </button>
            </form>

            <div className="auth-links">
              <Link href="/login">Back to login</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
