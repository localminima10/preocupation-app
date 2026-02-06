"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import NavBar from "@/components/NavBar";
import type { Database } from "@/lib/database.types";

type ActionItem = Database["public"]["Tables"]["action_items"]["Row"];

export default function ActionsPage() {
  const [items, setItems] = useState<ActionItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const supabase = createClient();

  const loadItems = useCallback(async () => {
    const { data, error } = await supabase
      .from("action_items")
      .select("*")
      .order("scheduled_at", { ascending: true });

    if (error) {
      setError("Failed to load action items.");
      setLoading(false);
      return;
    }
    setItems((data as ActionItem[]) || []);
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  async function toggleStatus(item: ActionItem) {
    const newStatus = item.status === "PENDING" ? "COMPLETED" : "PENDING";

    const { error } = await supabase
      .from("action_items")
      .update({ status: newStatus })
      .eq("id", item.id);

    if (error) {
      setError("Failed to update status.");
      return;
    }

    setItems((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, status: newStatus } : i))
    );
  }

  function isOverdue(item: ActionItem): boolean {
    return item.status === "PENDING" && new Date(item.scheduled_at) < new Date();
  }

  const pending = items.filter((i) => i.status === "PENDING");
  const completed = items.filter((i) => i.status === "COMPLETED");

  return (
    <>
      <NavBar />
      <div className="page" style={{ alignItems: "start", paddingTop: "1rem" }}>
        <div className="card">
          <h1>Action Items</h1>
          <p style={{ marginBottom: "1.25rem" }}>
            Track your commitments. These were created from your worry analyses.
          </p>

          {error && <div className="form-error" style={{ marginBottom: "1rem" }}>{error}</div>}

          {loading ? (
            <p style={{ fontSize: "0.9rem" }}>Loading...</p>
          ) : items.length === 0 ? (
            <p style={{ fontSize: "0.9rem" }}>
              No action items yet. Complete a worry analysis with &quot;requires action&quot; to create one.
            </p>
          ) : (
            <>
              {pending.length > 0 && (
                <>
                  <h2 style={{ fontSize: "1rem", marginBottom: "0.75rem" }}>
                    Pending ({pending.length})
                  </h2>
                  <ul className="worry-list" style={{ marginBottom: "1.5rem" }}>
                    {pending.map((item) => (
                      <li key={item.id} className="action-item">
                        <div className="action-item-header">
                          <span style={{ fontWeight: 600 }}>{item.action_text}</span>
                          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                            {isOverdue(item) && (
                              <span className="badge badge-overdue">Overdue</span>
                            )}
                            <span className="badge badge-pending">Pending</span>
                            <button
                              onClick={() => toggleStatus(item)}
                              className="btn-secondary"
                              style={{ fontSize: "0.8rem", padding: "0.3rem 0.6rem" }}
                            >
                              Complete
                            </button>
                          </div>
                        </div>
                        <div className="fact-context">{item.fact_context}</div>
                        <div className="scheduled">
                          Scheduled: {new Date(item.scheduled_at).toLocaleString()}
                          {!item.worry_id && (
                            <span style={{ marginLeft: "0.5rem", fontStyle: "italic" }}>
                              (original worry deleted)
                            </span>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {completed.length > 0 && (
                <>
                  <h2 style={{ fontSize: "1rem", marginBottom: "0.75rem" }}>
                    Completed ({completed.length})
                  </h2>
                  <ul className="worry-list">
                    {completed.map((item) => (
                      <li key={item.id} className="action-item" style={{ opacity: 0.7 }}>
                        <div className="action-item-header">
                          <span style={{ fontWeight: 600, textDecoration: "line-through" }}>
                            {item.action_text}
                          </span>
                          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                            <span className="badge badge-completed">Done</span>
                            <button
                              onClick={() => toggleStatus(item)}
                              className="btn-secondary"
                              style={{ fontSize: "0.8rem", padding: "0.3rem 0.6rem" }}
                            >
                              Undo
                            </button>
                          </div>
                        </div>
                        <div className="fact-context">{item.fact_context}</div>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
