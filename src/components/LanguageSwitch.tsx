import { translations, useLanguage, type Language } from "../i18n";
import "../styles/LanguageSwitch.css";

/**
 * Button in the top-right corner showing the flag of the language the
 * page is in right now; clicking it switches to the next language, in the
 * order of `translations` (English, Vietnamese, Japanese, then back).
 */
const LANGUAGES = Object.keys(translations) as Language[];

const FLAGS: Record<Language, () => JSX.Element> = {
  en: UKFlag,
  vi: VietnamFlag,
  ja: JapanFlag,
};

export default function LanguageSwitch() {
  const { language, setLanguage, t } = useLanguage();
  const next = LANGUAGES[(LANGUAGES.indexOf(language) + 1) % LANGUAGES.length];
  const Flag = FLAGS[language];

  return (
    <button
      type="button"
      className="lang-switch"
      onClick={() => setLanguage(next)}
      aria-label={t.languageSwitch[next]}
      title={t.languageSwitch[next]}
    >
      <span className="lang-switch__flag" aria-hidden="true">
        <Flag />
      </span>
    </button>
  );
}

/** Union Jack, for English */
function UKFlag() {
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice">
      <clipPath id="uk-flag-diagonals">
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path
        d="M0,0 L60,30 M60,0 L0,30"
        clipPath="url(#uk-flag-diagonals)"
        stroke="#C8102E"
        strokeWidth="4"
      />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

/** Red flag with a yellow star, for Vietnamese */
function VietnamFlag() {
  return (
    <svg viewBox="0 0 30 20" preserveAspectRatio="xMidYMid slice">
      <rect width="30" height="20" fill="#DA251D" />
      <polygon
        fill="#FFFF00"
        points="15,4 16.347,8.146 20.706,8.146 17.180,10.708 18.527,14.854 15,12.292 11.473,14.854 12.820,10.708 9.294,8.146 13.653,8.146"
      />
    </svg>
  );
}

/** White flag with a red disc, for Japanese */
function JapanFlag() {
  return (
    <svg viewBox="0 0 30 20" preserveAspectRatio="xMidYMid slice">
      <rect width="30" height="20" fill="#ffffff" />
      <circle cx="15" cy="10" r="6" fill="#BC002D" />
    </svg>
  );
}
