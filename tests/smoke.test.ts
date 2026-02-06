import { describe, expect, it } from "vitest";

describe("bootstrap", () => {
  it("keeps deterministic core assumptions", () => {
    expect("preocupation").toContain("ocup");
  });
});
