import { ptBR } from "./pt-BR";
import { en } from "./en";

export type Locale = "pt-BR" | "en";
export type DictionaryKey = keyof typeof en;

const dictionaries: Record<Locale, Record<string, string>> = {
  "pt-BR": ptBR,
  en,
};

const DEFAULT_LOCALE: Locale = "pt-BR";

let currentLocale: Locale = DEFAULT_LOCALE;

export function setLocale(locale: Locale) {
  currentLocale = locale;
  if (typeof window !== "undefined") {
    localStorage.setItem("preocupation_locale", locale);
    document.documentElement.lang = locale;
  }
}

export function getLocale(): Locale {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("preocupation_locale");
    if (stored === "pt-BR" || stored === "en") {
      currentLocale = stored;
      return stored;
    }

    // Detect from browser
    const browserLang = navigator.language;
    if (browserLang.startsWith("pt")) {
      currentLocale = "pt-BR";
    } else {
      currentLocale = "en";
    }
    return currentLocale;
  }
  return currentLocale;
}

export function t(key: string): string {
  const dict = dictionaries[currentLocale];
  if (dict[key]) return dict[key];

  // Fallback to default locale
  const fallback = dictionaries[DEFAULT_LOCALE];
  if (fallback[key]) {
    if (typeof window !== "undefined") {
      console.warn(`[i18n] Missing key "${key}" for locale "${currentLocale}", using fallback.`);
    }
    return fallback[key];
  }

  // Key not found in any locale
  if (typeof window !== "undefined") {
    console.warn(`[i18n] Missing key "${key}" in all locales.`);
  }
  return key;
}

export function initLocale(): Locale {
  const locale = getLocale();
  setLocale(locale);
  return locale;
}
