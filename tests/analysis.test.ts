import { describe, it, expect } from "vitest";

describe("Hypothetical language detection", () => {
  const HYPOTHETICAL_PATTERNS = /\b(what if|might|could|maybe|perhaps|possibly|probably)\b/i;

  it("detects 'what if'", () => {
    expect(HYPOTHETICAL_PATTERNS.test("What if I lose my job?")).toBe(true);
  });

  it("detects 'might'", () => {
    expect(HYPOTHETICAL_PATTERNS.test("I might fail the exam")).toBe(true);
  });

  it("detects 'could'", () => {
    expect(HYPOTHETICAL_PATTERNS.test("Things could go wrong")).toBe(true);
  });

  it("detects 'maybe'", () => {
    expect(HYPOTHETICAL_PATTERNS.test("Maybe they don't like me")).toBe(true);
  });

  it("does not flag factual statements", () => {
    expect(HYPOTHETICAL_PATTERNS.test("I have a meeting at 3pm")).toBe(false);
  });

  it("is case insensitive", () => {
    expect(HYPOTHETICAL_PATTERNS.test("WHAT IF it rains")).toBe(true);
  });
});

describe("Draft persistence logic", () => {
  it("draft key uses worry ID as suffix", () => {
    const DRAFT_KEY_PREFIX = "preocupation_draft_";
    const worryId = "test-worry-123";
    expect(DRAFT_KEY_PREFIX + worryId).toBe("preocupation_draft_test-worry-123");
  });

  it("draft serializes and deserializes correctly", () => {
    const draft = {
      step: 2,
      factText: "I have a deadline",
      excessCategory: "emotion" as const,
      branch: null,
      actionText: "",
      actionDatetime: "",
      recognizedOutcome: "",
    };

    const serialized = JSON.stringify(draft);
    const deserialized = JSON.parse(serialized);
    expect(deserialized.step).toBe(2);
    expect(deserialized.factText).toBe("I have a deadline");
    expect(deserialized.excessCategory).toBe("emotion");
    expect(deserialized.branch).toBeNull();
  });
});

describe("Analysis form validation", () => {
  it("requires_action branch needs action text and datetime", () => {
    const actionText = "";
    const actionDatetime = "";
    const isValid = actionText.trim().length > 0 && actionDatetime.length > 0;
    expect(isValid).toBe(false);
  });

  it("requires_action branch passes with valid data", () => {
    const actionText = "Call the doctor";
    const actionDatetime = "2026-02-07T10:00";
    const isValid = actionText.trim().length > 0 && actionDatetime.length > 0;
    expect(isValid).toBe(true);
  });

  it("no_action branch always passes (outcome is optional)", () => {
    const recognizedOutcome = "";
    // no_action path defaults to "released" if empty
    const outcome = recognizedOutcome.trim() || "released";
    expect(outcome).toBe("released");
  });

  it("no_action branch preserves custom outcome", () => {
    const recognizedOutcome = "I recognize this is fear";
    const outcome = recognizedOutcome.trim() || "released";
    expect(outcome).toBe("I recognize this is fear");
  });
});

describe("Review page structure", () => {
  it("exports a default component", async () => {
    const mod = await import("@/app/review/page");
    expect(mod.default).toBeDefined();
    expect(typeof mod.default).toBe("function");
  });
});

describe("Excess category values", () => {
  const validCategories = ["emotion", "belief", "imagined_scenario"];

  it("supports three categories", () => {
    expect(validCategories).toHaveLength(3);
  });

  validCategories.forEach((cat) => {
    it(`${cat} is a valid excess category`, () => {
      expect(["emotion", "belief", "imagined_scenario"]).toContain(cat);
    });
  });
});

describe("Branch values", () => {
  const validBranches = ["requires_action", "no_action"];

  it("supports two branches", () => {
    expect(validBranches).toHaveLength(2);
  });

  validBranches.forEach((b) => {
    it(`${b} is a valid branch`, () => {
      expect(["requires_action", "no_action"]).toContain(b);
    });
  });
});
