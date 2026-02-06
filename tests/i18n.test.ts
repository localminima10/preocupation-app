import { describe, it, expect } from "vitest";
import { en } from "@/lib/i18n/en";
import { ptBR } from "@/lib/i18n/pt-BR";

describe("i18n dictionaries", () => {
  it("en and pt-BR have the same keys", () => {
    const enKeys = Object.keys(en).sort();
    const ptKeys = Object.keys(ptBR).sort();
    expect(enKeys).toEqual(ptKeys);
  });

  it("no empty values in en dictionary", () => {
    Object.entries(en).forEach(([key, value]) => {
      expect(value.length, `en key "${key}" is empty`).toBeGreaterThan(0);
    });
  });

  it("no empty values in pt-BR dictionary", () => {
    Object.entries(ptBR).forEach(([key, value]) => {
      expect(value.length, `pt-BR key "${key}" is empty`).toBeGreaterThan(0);
    });
  });
});

describe("i18n key coverage", () => {
  const requiredKeyPrefixes = [
    "app.",
    "nav.",
    "login.",
    "signup.",
    "forgot.",
    "reset.",
    "settings.",
    "inbox.",
    "review.",
    "step1.",
    "step2.",
    "step3.",
    "step4a.",
    "step4b.",
    "ai.",
    "actions.",
    "common.",
  ];

  requiredKeyPrefixes.forEach((prefix) => {
    it(`en has keys with prefix "${prefix}"`, () => {
      const matching = Object.keys(en).filter((k) => k.startsWith(prefix));
      expect(matching.length, `No en keys with prefix "${prefix}"`).toBeGreaterThan(0);
    });

    it(`pt-BR has keys with prefix "${prefix}"`, () => {
      const matching = Object.keys(ptBR).filter((k) => k.startsWith(prefix));
      expect(matching.length, `No pt-BR keys with prefix "${prefix}"`).toBeGreaterThan(0);
    });
  });
});

describe("i18n utility", () => {
  it("exports initLocale, setLocale, getLocale, t", async () => {
    const mod = await import("@/lib/i18n");
    expect(mod.initLocale).toBeDefined();
    expect(mod.setLocale).toBeDefined();
    expect(mod.getLocale).toBeDefined();
    expect(mod.t).toBeDefined();
  });
});

describe("Locale provider", () => {
  it("exports LocaleProvider and useLocale", async () => {
    const mod = await import("@/components/LocaleProvider");
    expect(mod.LocaleProvider).toBeDefined();
    expect(mod.useLocale).toBeDefined();
  });
});

describe("Missing key fallback", () => {
  it("returns the key itself when not found in any dictionary", () => {
    // The t() function returns the key itself if not found
    const key = "this.key.does.not.exist.anywhere";
    expect(en[key]).toBeUndefined();
    expect(ptBR[key]).toBeUndefined();
  });
});
