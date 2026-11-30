import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import en, { type Translation } from "./en";
import vi from "./vi";
import ja from "./ja";

/** In the order the language switch cycles through them */
export const translations = { en, vi, ja } satisfies Record<string, Translation>;
export type Language = keyof typeof translations;

const STORAGE_KEY = "language";

/** Saved choice, else the browser's language, else English. */
function initialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && saved in translations) return saved as Language;
  } catch {
    // storage blocked (private mode etc.): fall through
  }
  const browser = navigator.language?.toLowerCase().slice(0, 2);
  return browser && browser in translations ? (browser as Language) : "en";
}

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  /** the text in the current language */
  t: Translation;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(initialLanguage);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // not saved; the choice still applies until the page is reloaded
    }
  }, []);

  // screen readers and the browser's own features (hyphenation, translate) read <html lang>
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return value;
}

/** Shortcut for the text in the current language. */
export const useT = () => useLanguage().t;
