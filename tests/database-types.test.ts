import { describe, it, expect } from "vitest";
import type { Database } from "@/lib/database.types";

// Type-level tests to verify database types are correctly defined
describe("Database types", () => {
  it("worries table has correct status values", () => {
    type WorryStatus = Database["public"]["Tables"]["worries"]["Row"]["status"];
    const pending: WorryStatus = "PENDING";
    const analyzed: WorryStatus = "ANALYZED";
    expect(pending).toBe("PENDING");
    expect(analyzed).toBe("ANALYZED");
  });

  it("analyses table has correct excess_category values", () => {
    type Category = Database["public"]["Tables"]["analyses"]["Row"]["excess_category"];
    const emotion: Category = "emotion";
    const belief: Category = "belief";
    const imagined: Category = "imagined_scenario";
    expect(emotion).toBe("emotion");
    expect(belief).toBe("belief");
    expect(imagined).toBe("imagined_scenario");
  });

  it("analyses table has correct branch values", () => {
    type Branch = Database["public"]["Tables"]["analyses"]["Row"]["branch"];
    const action: Branch = "requires_action";
    const noAction: Branch = "no_action";
    expect(action).toBe("requires_action");
    expect(noAction).toBe("no_action");
  });

  it("action_items has nullable worry_id for detach on delete", () => {
    type WorryId = Database["public"]["Tables"]["action_items"]["Row"]["worry_id"];
    const attached: WorryId = "some-uuid";
    const detached: WorryId = null;
    expect(attached).toBe("some-uuid");
    expect(detached).toBeNull();
  });

  it("ai_reflections has array fields for emotions and beliefs", () => {
    type Emotions = Database["public"]["Tables"]["ai_reflections"]["Row"]["emotions"];
    type Beliefs = Database["public"]["Tables"]["ai_reflections"]["Row"]["beliefs"];
    const emotions: Emotions = ["sadness", "anxiety", "fear"];
    const beliefs: Beliefs = ["I am not enough", "It will fail", "I cannot cope"];
    expect(emotions).toHaveLength(3);
    expect(beliefs).toHaveLength(3);
  });

  it("action_items has correct status values", () => {
    type ItemStatus = Database["public"]["Tables"]["action_items"]["Row"]["status"];
    const pending: ItemStatus = "PENDING";
    const completed: ItemStatus = "COMPLETED";
    expect(pending).toBe("PENDING");
    expect(completed).toBe("COMPLETED");
  });
});

// RLS policy documentation tests (verify policy expectations)
describe("RLS policy expectations", () => {
  it("all user-owned tables require auth.uid() = user_id", () => {
    // This test documents our RLS expectations.
    // Actual enforcement is in the SQL migration.
    const tablesWithUserIdColumn = [
      "worries",
      "analyses",
      "action_items",
    ] as const;

    tablesWithUserIdColumn.forEach((table) => {
      type Row = Database["public"]["Tables"][typeof table]["Row"];
      // TypeScript will error if user_id doesn't exist on any of these
      const hasUserId: "user_id" extends keyof Row ? true : false = true;
      expect(hasUserId).toBe(true);
    });
  });

  it("ai_reflections access is controlled via analysis_id join", () => {
    type Row = Database["public"]["Tables"]["ai_reflections"]["Row"];
    const hasAnalysisId: "analysis_id" extends keyof Row ? true : false = true;
    expect(hasAnalysisId).toBe(true);
    // ai_reflections does NOT have user_id — access is via analysis ownership
    const hasNoDirectUserId: "user_id" extends keyof Row ? true : false = false;
    expect(hasNoDirectUserId).toBe(false);
  });
});
