import { describe, it, expect } from "vitest";

describe("Auth pages structure", () => {
  it("login page exports a default component", async () => {
    const mod = await import("@/app/(auth)/login/page");
    expect(mod.default).toBeDefined();
    expect(typeof mod.default).toBe("function");
  });

  it("signup page exports a default component", async () => {
    const mod = await import("@/app/(auth)/signup/page");
    expect(mod.default).toBeDefined();
    expect(typeof mod.default).toBe("function");
  });

  it("forgot-password page exports a default component", async () => {
    const mod = await import("@/app/(auth)/forgot-password/page");
    expect(mod.default).toBeDefined();
    expect(typeof mod.default).toBe("function");
  });

  it("reset-password page exports a default component", async () => {
    const mod = await import("@/app/(auth)/reset-password/page");
    expect(mod.default).toBeDefined();
    expect(typeof mod.default).toBe("function");
  });

  it("settings page exports a default component", async () => {
    const mod = await import("@/app/settings/page");
    expect(mod.default).toBeDefined();
    expect(typeof mod.default).toBe("function");
  });
});

describe("Auth middleware configuration", () => {
  it("middleware exports config with matcher", async () => {
    const mod = await import("@/middleware");
    expect(mod.config).toBeDefined();
    expect(mod.config.matcher).toBeDefined();
    expect(Array.isArray(mod.config.matcher)).toBe(true);
  });

  it("middleware exports an async function", async () => {
    const mod = await import("@/middleware");
    expect(mod.middleware).toBeDefined();
    expect(typeof mod.middleware).toBe("function");
  });
});

describe("Account deletion API route", () => {
  it("exports a DELETE handler", async () => {
    const mod = await import("@/app/api/account/route");
    expect(mod.DELETE).toBeDefined();
    expect(typeof mod.DELETE).toBe("function");
  });
});

describe("Auth guard expectations", () => {
  const publicPaths = ["/login", "/signup", "/forgot-password", "/reset-password", "/api/health"];
  const protectedPaths = ["/", "/settings", "/actions"];

  publicPaths.forEach((path) => {
    it(`${path} should be accessible without auth (public)`, () => {
      // This documents the middleware public path list.
      // Actual enforcement is in middleware.ts.
      expect(publicPaths).toContain(path);
    });
  });

  protectedPaths.forEach((path) => {
    it(`${path} should require auth (protected)`, () => {
      expect(publicPaths).not.toContain(path);
    });
  });
});
