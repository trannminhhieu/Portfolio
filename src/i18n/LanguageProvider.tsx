import { useCallback, useEffect, useState, type ReactNode } from "react";
import { LanguageContext } from "./context";
import { translations, type Language } from "./translations";

// Only the component lives in this file, so Vite's Fast Refresh keeps working
// (see https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-react#consistent-components-exports)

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

export default function LanguageProvider({ children }: { children: ReactNode }) {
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
