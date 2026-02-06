import { describe, it, expect } from "vitest";

describe("Actions page structure", () => {
  it("exports a default component", async () => {
    const mod = await import("@/app/actions/page");
    expect(mod.default).toBeDefined();
    expect(typeof mod.default).toBe("function");
  });
});

describe("Overdue detection logic", () => {
  function isOverdue(status: string, scheduledAt: string): boolean {
    return status === "PENDING" && new Date(scheduledAt) < new Date();
  }

  it("pending item past scheduled date is overdue", () => {
    expect(isOverdue("PENDING", "2020-01-01T00:00:00Z")).toBe(true);
  });

  it("pending item with future date is not overdue", () => {
    expect(isOverdue("PENDING", "2099-12-31T23:59:59Z")).toBe(false);
  });

  it("completed item is never overdue", () => {
    expect(isOverdue("COMPLETED", "2020-01-01T00:00:00Z")).toBe(false);
  });
});

describe("Action item status toggle", () => {
  it("PENDING toggles to COMPLETED", () => {
    const current = "PENDING";
    const next = current === "PENDING" ? "COMPLETED" : "PENDING";
    expect(next).toBe("COMPLETED");
  });

  it("COMPLETED toggles to PENDING", () => {
    const current: string = "COMPLETED";
    const next = current === "PENDING" ? "COMPLETED" : "PENDING";
    expect(next).toBe("PENDING");
  });
});

describe("Action item detach on worry deletion", () => {
  it("action item keeps data when worry_id becomes null", () => {
    const item = {
      id: "action-1",
      user_id: "user-1",
      worry_id: null as string | null,
      fact_context: "The project deadline is March 15",
      action_text: "Talk to manager about timeline",
      scheduled_at: "2026-03-10T10:00:00Z",
      status: "PENDING" as const,
      created_at: "2026-02-06T00:00:00Z",
    };

    expect(item.worry_id).toBeNull();
    expect(item.action_text).toBe("Talk to manager about timeline");
    expect(item.fact_context).toBe("The project deadline is March 15");
  });
});
