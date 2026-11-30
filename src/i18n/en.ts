/**
 * English text for the site. vi.ts and ja.ts must have the same shape (see Translation).
 * Chapters are in the same order as PHOTOS in components/Frisbee.tsx.
 */
const en = {
  /** the language switch: says what clicking it does, by the language it switches to */
  languageSwitch: {
    en: "Switch to English",
    vi: "Switch to Vietnamese",
    ja: "Switch to Japanese",
  },
  hero: {
    tagline: "Hi there, let me tell you a bit about myself.",
    scroll: "Scroll",
  },
  about: {
    kicker: "About me",
    nameLabel: "Hi, my name is",
    birthplaceLabel: "I was born in a lovely place called",
    birthplace: "EARTH",
    schoolLabel: "I've done my Bachelor in",
    school: "Vietnamese-German University",
  },
  frisbee: {
    headingLead: "I REALLY LOVE",
    headingWord: "FRISBEE",
    subline: "Let me tell you about my journey",
    label: "Frisbee",
    photoPlaceholder: "photo",
    enlargePhoto: (what: string) => `Enlarge photo: ${what}`,
    chapters: [
      {
        year: "2020",
        title: "The first throw",
        text: "My first ever Ultimate game, didn't do much, but was very fun.",
        imageAlt: "Short description of the photo",
      },
      {
        year: "2022",
        title: "Learning to flick",
        text: "The pickup games, the backhands that wobbled, the moment the forehand finally clicked, weird pose though.",
        imageAlt: "Short description of the photo",
      },
      {
        year: "2023",
        title: "First International tournament",
        text: "The first tournament: Going to big Leagues. The nerves, a score, for team Vietnam.",
        imageAlt: "Short description of the photo",
      },
      {
        year: "2023",
        title: "The MeKong Cup",
        text: "The dream team I joined, the people on it, and what Spirit of the Game started to mean to me.",
        imageAlt: "Short description of the photo",
      },
      {
        year: "2023",
        title: "Rsuit",
        text: "Captain of the Offense Line. Hot headed, no time to chill.",
        imageAlt: "Short description of the photo",
      },
      {
        year: "2024",
        title: "Friendly match",
        text: "Play with some amzing peoples. Learn to control myself.",
        imageAlt: "Short description of the photo",
      },
      {
        year: "2025",
        title: "Rsuit, two years on",
        text: "Clutching, although we lose that game, but we showed what we can do.",
        imageAlt: "Short description of the photo",
      },
      {
        year: "2025",
        title: "Banana Pick up",
        text: "Winner Winner Banana Dinner.",
        imageAlt: "Short description of the photo",
      },
      {
        year: "2026",
        title: "Third place in RSUIT",
        text: "Yeah...ah..., first half was good, but second half was sh*t. Third time the charms, manage to win.",
        imageAlt: "Short description of the photo",
      },
      {
        year: "Now",
        title: "Still throwing",
        text: "Where frisbee is in your life today, and what's next.",
        imageAlt: "Short description of the photo",
      },
    ],
  },
  quotes: {
    quote: "I love what I'm doing, hope you like it too.",
    author: "Someone wise",
  },
  /** screen-reader descriptions of the drawings */
  a11y: {
    cassette: "A cartoon of a cassette tape with the text 'Summer 95 Radio Mix!'",
    person: "Illustration of a smiling person with brown hair and blue glasses",
  },
};

export type Translation = typeof en;
export default en;
