import en, { type Translation } from "./languages/en";
import vi from "./languages/vi";
import ja from "./languages/ja";

/** In the order the language switch cycles through them */
export const translations = { en, vi, ja } satisfies Record<string, Translation>;
export type Language = keyof typeof translations;
