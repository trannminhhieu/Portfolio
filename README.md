# Portfolio

Single-page portfolio, componentized so it's easy to grow.

## Structure

```
src/
├── main.tsx / App.tsx      # React entry, renders Portfolio
├── Portfolio.tsx           # the page: lists the sections in order
├── theme.ts                # shared color tokens
├── styles/                 # all CSS, one file per component (Hero.css, Lightbox.css, …)
│   └── global.css          # fonts, scroll behavior, shared keyframes
├── i18n/                   # translations (en, vi, ja) and the language context
├── pages/                  # one file per section of the page
│   ├── Hero.tsx  AboutMe.tsx  FavThings.tsx  Frisbee.tsx  Quotes.tsx
├── components/
│   ├── NameTag.tsx  LanguageSwitch.tsx
│   ├── ui/                 # reusable pieces, no section-specific styling
│   │   ├── Person, SolarSystem, Cassette, HiCycle
│   │   ├── StripedText, EchoLink, HighlightedText, ScrollHint
│   │   └── Lightbox, ZoomableImage
│   └── frisbee/            # parts only the Frisbee section uses (intro, chapter card)
├── hooks/useScrollFade.ts  # scroll-driven fade in / hold / fade out
└── utils/offsetIn.ts       # element position inside an ancestor
```

## Run it

```
npm install
npm run dev
```

## Adding more sections

Open `src/Portfolio.jsx` and add an entry to the `options` array:

```js
const options = [
  { title: "About Me", href: "#about" },
  { title: "Gallery", href: "#gallery" },
  { title: "Contact", href: "#contact" },
  { title: "Resume", href: "#resume" }, // new row, no other changes needed
];
```

For a whole new section, add a file under `src/pages/` and drop it into
`Portfolio.tsx`. Put any piece of it that could be reused in `src/components/ui/`.
