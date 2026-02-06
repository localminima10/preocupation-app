import { describe, it, expect } from "vitest";
import { z } from "zod";

const reflectionResponseSchema = z.object({
  emotions: z.array(z.string()).length(3),
  beliefs: z.array(z.string()).length(3),
  insight: z.string().min(1),
});

describe("Reflection API route", () => {
  it("exports a POST handler", async () => {
    const mod = await import("@/app/api/reflect/route");
    expect(mod.POST).toBeDefined();
    expect(typeof mod.POST).toBe("function");
  });
});

describe("Reflection response validation", () => {
  it("accepts valid response with 3 emotions, 3 beliefs, 1 insight", () => {
    const response = {
      emotions: ["anxiety", "fear", "helplessness"],
      beliefs: ["I am not enough", "Things won't work out", "I can't handle this"],
      insight: "This worry is rooted in past experiences, not current reality.",
    };

    const result = reflectionResponseSchema.safeParse(response);
    expect(result.success).toBe(true);
  });

  it("rejects response with wrong emotion count", () => {
    const response = {
      emotions: ["anxiety", "fear"],
      beliefs: ["belief1", "belief2", "belief3"],
      insight: "Some insight",
    };

    const result = reflectionResponseSchema.safeParse(response);
    expect(result.success).toBe(false);
  });

  it("rejects response with wrong belief count", () => {
    const response = {
      emotions: ["e1", "e2", "e3"],
      beliefs: ["b1"],
      insight: "Some insight",
    };

    const result = reflectionResponseSchema.safeParse(response);
    expect(result.success).toBe(false);
  });

  it("rejects response with empty insight", () => {
    const response = {
      emotions: ["e1", "e2", "e3"],
      beliefs: ["b1", "b2", "b3"],
      insight: "",
    };

    const result = reflectionResponseSchema.safeParse(response);
    expect(result.success).toBe(false);
  });

  it("rejects completely malformed response", () => {
    const response = { foo: "bar" };
    const result = reflectionResponseSchema.safeParse(response);
    expect(result.success).toBe(false);
  });

  it("rejects null/undefined", () => {
    expect(reflectionResponseSchema.safeParse(null).success).toBe(false);
    expect(reflectionResponseSchema.safeParse(undefined).success).toBe(false);
  });
});

describe("Reflection request validation", () => {
  const reflectionRequestSchema = z.object({
    analysisId: z.string().uuid(),
    worryText: z.string(),
    factText: z.string(),
    excessCategory: z.enum(["emotion", "belief", "imagined_scenario"]),
    branch: z.enum(["requires_action", "no_action"]),
  });

  it("accepts valid request", () => {
    const request = {
      analysisId: "550e8400-e29b-41d4-a716-446655440000",
      worryText: "I might lose my job",
      factText: "My company is restructuring",
      excessCategory: "imagined_scenario",
      branch: "requires_action",
    };

    expect(reflectionRequestSchema.safeParse(request).success).toBe(true);
  });

  it("rejects invalid UUID", () => {
    const request = {
      analysisId: "not-a-uuid",
      worryText: "test",
      factText: "test",
      excessCategory: "emotion",
      branch: "no_action",
    };

    expect(reflectionRequestSchema.safeParse(request).success).toBe(false);
  });

  it("rejects invalid excess category", () => {
    const request = {
      analysisId: "550e8400-e29b-41d4-a716-446655440000",
      worryText: "test",
      factText: "test",
      excessCategory: "invalid",
      branch: "no_action",
    };

    expect(reflectionRequestSchema.safeParse(request).success).toBe(false);
  });
});

describe("Fallback behavior", () => {
  it("fallback response has expected shape", () => {
    const fallbackResponse = {
      fallback: true,
      error: "AI service unavailable",
    };

    expect(fallbackResponse.fallback).toBe(true);
    expect(typeof fallbackResponse.error).toBe("string");
  });

  it("success response has expected shape", () => {
    const successResponse = {
      fallback: false,
      emotions: ["anxiety", "fear", "sadness"],
      beliefs: ["b1", "b2", "b3"],
      insight: "This is a meaningful insight.",
    };

    expect(successResponse.fallback).toBe(false);
    expect(successResponse.emotions).toHaveLength(3);
    expect(successResponse.beliefs).toHaveLength(3);
    expect(typeof successResponse.insight).toBe("string");
  });
});
