import { createContext, useContext } from "react";
import type { Translation } from "./languages/en";
import type { Language } from "./translations";

export type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  /** the text in the current language */
  t: Translation;
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return value;
}

/** Shortcut for the text in the current language. */
export const useT = () => useLanguage().t;
