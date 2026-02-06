"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useLocale } from "@/components/LocaleProvider";
import NavBar from "@/components/NavBar";
import type { Locale } from "@/lib/i18n";

export default function SettingsPage() {
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { locale, setLocale, t } = useLocale();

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
        throw new Error(data.error || t("common.error.save"));
      }

      const supabase = createClient();
      await supabase.auth.signOut();
      router.push("/login");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("common.error.save"));
      setLoading(false);
    }
  }

  return (
    <>
      <NavBar />
      <div className="page" style={{ alignItems: "start", paddingTop: "1rem" }}>
        <div className="card">
          <h1>{t("settings.title")}</h1>

          <section style={{ marginBottom: "2rem" }}>
            <h2 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>{t("settings.language")}</h2>
            <select
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              style={{
                padding: "0.5rem 0.75rem",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                fontSize: "0.95rem",
                fontFamily: "inherit",
                background: "var(--surface)",
              }}
            >
              <option value="pt-BR">Português (BR)</option>
              <option value="en">English</option>
            </select>
          </section>

          <section style={{ marginBottom: "2rem" }}>
            <h2 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>{t("settings.account")}</h2>
            <button onClick={handleSignOut} className="btn-secondary">
              {t("settings.signout")}
            </button>
          </section>

          <section>
            <h2 style={{ fontSize: "1.1rem", marginBottom: "0.5rem", color: "#c0392b" }}>
              {t("settings.danger")}
            </h2>

            {!showConfirm ? (
              <button
                onClick={() => setShowConfirm(true)}
                className="btn-danger"
              >
                {t("settings.delete")}
              </button>
            ) : (
              <div className="confirm-box">
                <p style={{ marginBottom: "0.75rem" }}>
                  {t("settings.delete.confirm")}
                </p>
                {error && <div className="form-error">{error}</div>}
                <div style={{ display: "flex", gap: "0.75rem" }}>
                  <button
                    onClick={handleDeleteAccount}
                    disabled={loading}
                    className="btn-danger"
                  >
                    {loading ? t("settings.delete.deleting") : t("settings.delete.yes")}
                  </button>
                  <button
                    onClick={() => setShowConfirm(false)}
                    disabled={loading}
                    className="btn-secondary"
                  >
                    {t("settings.delete.cancel")}
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
