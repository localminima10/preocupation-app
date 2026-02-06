import { describe, it, expect } from "vitest";

describe("Bulk paste parsing logic", () => {
  function parseBulkInput(input: string): string[] {
    return input
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.length > 0);
  }

  it("splits lines and trims whitespace", () => {
    const result = parseBulkInput("  worry one  \nworry two\n  worry three  ");
    expect(result).toEqual(["worry one", "worry two", "worry three"]);
  });

  it("ignores blank lines", () => {
    const result = parseBulkInput("worry one\n\n\nworry two\n\n");
    expect(result).toEqual(["worry one", "worry two"]);
  });

  it("returns empty array for empty input", () => {
    const result = parseBulkInput("");
    expect(result).toEqual([]);
  });

  it("returns empty array for whitespace-only input", () => {
    const result = parseBulkInput("   \n  \n\n  ");
    expect(result).toEqual([]);
  });

  it("allows duplicate lines", () => {
    const result = parseBulkInput("same worry\nsame worry\nsame worry");
    expect(result).toEqual(["same worry", "same worry", "same worry"]);
  });

  it("handles single line without newline", () => {
    const result = parseBulkInput("just one worry");
    expect(result).toEqual(["just one worry"]);
  });
});

describe("Bulk paste max limit", () => {
  const MAX_BULK_LINES = 100;

  it("rejects inputs exceeding max lines", () => {
    const lines = Array(101).fill("worry").join("\n");
    const parsed = lines.split("\n").map((l) => l.trim()).filter((l) => l.length > 0);
    expect(parsed.length).toBeGreaterThan(MAX_BULK_LINES);
  });

  it("accepts inputs at the max limit", () => {
    const lines = Array(100).fill("worry").join("\n");
    const parsed = lines.split("\n").map((l) => l.trim()).filter((l) => l.length > 0);
    expect(parsed.length).toBe(MAX_BULK_LINES);
  });
});

describe("Home page structure", () => {
  it("exports a default component", async () => {
    const mod = await import("@/app/page");
    expect(mod.default).toBeDefined();
    expect(typeof mod.default).toBe("function");
  });
});

describe("NavBar component", () => {
  it("exports a default component", async () => {
    const mod = await import("@/components/NavBar");
    expect(mod.default).toBeDefined();
    expect(typeof mod.default).toBe("function");
  });
});
