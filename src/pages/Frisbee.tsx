import { useCallback, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import FrisbeeIntro from "../components/frisbee/FrisbeeIntro";
import ChapterCard from "../components/frisbee/ChapterCard";
import { HANDOVER, INTRO_SLOTS, SCROLL_PER_SLOT } from "../components/frisbee/timing";
import type { Chapter } from "../components/frisbee/types";
import Lightbox from "../components/ui/Lightbox";
import "../styles/Frisbee.css";

export type { Chapter };

/** The story, oldest first. */
const CHAPTERS: Chapter[] = [
  {
    year: "2020",
    title: "The first throw",
    text: "My first ever Ultimate game, didn't do much, but was very fun.",
    image: `${import.meta.env.BASE_URL}frisbee/first-time-throwing.jpg`,
    imageAlt: "Short description of the photo",
  },
  {
    year: "2022",
    title: "Learning to flick",
    text: "The pickup games, the backhands that wobbled, the moment the forehand finally clicked, weird pose though.",
    image: `${import.meta.env.BASE_URL}frisbee/learning-to-flick.jpg`,
    imageAlt: "Short description of the photo",
  },
  {
    year: "2023",
    title: "First International tournament",
    text: "The first tournament: Going to big Leagues. The nerves, a score, for team Vietnam.",
    image: `${import.meta.env.BASE_URL}frisbee/first-international-tournament.jpg`,
    imageAlt: "Short description of the photo",
  },
  {
    year: "2023",
    title: "The MeKong Cup",
    text: "The dream team I joined, the people on it, and what Spirit of the Game started to mean to me.",
    image: `${import.meta.env.BASE_URL}frisbee/the-mekong-cup.jpg`,
    imageAlt: "Short description of the photo",
  },
  {
    year: "2023",
    title: "Rsuit",
    text: "Captain of the Offense Line. Hot headed, no time to chill.",
    image: `${import.meta.env.BASE_URL}frisbee/Rsuit-2023.jpg`,
    imageAlt: "Short description of the photo",
  },
  {
    year: "2024",
    title: "Friendly match",
    text: "Play with some amzing peoples. Learn to control myself.",
    image: `${import.meta.env.BASE_URL}frisbee/pretty-cool.jpg`,
    imageAlt: "Short description of the photo",
  },
  {
    year: "2025",
    title: "Rsuit, two years on",
    text: "Clutching, although we lose that game, but we showed what we can do.",
    image: `${import.meta.env.BASE_URL}frisbee/Rsuit-2025.jpg`,
    imageAlt: "Short description of the photo",
  },
  {
    year: "2025",
    title: "Banana Pick up",
    text: "Winner Winner Banana Dinner.",
    image: `${import.meta.env.BASE_URL}frisbee/banana-pickup.jpg`,
    imageAlt: "Short description of the photo",
  },
  {
    year: "2026",
    title: "Third place in RSUIT",
    text: "Yeah...ah..., first half was good, but second half was sh*t. Third time the charms, manage to win.",
    image: `${import.meta.env.BASE_URL}frisbee/third-time-the-charm.jpg`,
    imageAlt: "Short description of the photo",
  },
  {
    year: "Now",
    title: "Still throwing",
    text: "Where frisbee is in your life today, and what's next.",
    image: `${import.meta.env.BASE_URL}frisbee/still-throwing.jpg`,
    imageAlt: "Short description of the photo",
  },
];

/**
 * My frisbee journey, told like the About section: the section is pinned
 * while you scroll and the chapters take turns in the middle of the screen.
 * A line runs down the middle; each chapter has its photo on one side of it
 * and its text on the other, switching sides every chapter (on phones the
 * line moves to the left and the text goes under the photo).
 * Each one fades in, holds, then fades out (upwards) before the next fades in;
 * the last one stays. SCROLL_PER_SLOT of scrolling per chapter.
 *
 * Before the first chapter there are two more screens (see FrisbeeIntro): a big
 * heading whose last word becomes the "Frisbee" label, then a smaller line
 * introducing the story. The line down the middle fades in as the intro leaves.
 *
 * Visitors who prefer reduced motion get the chapters stacked, nothing moves.
 */
export default function Frisbee({ chapters = CHAPTERS }: { chapters?: Chapter[] }) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  // 0 when the pin starts (section top at the top of the screen),
  // 1 when it ends (section bottom at the bottom of the screen)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const n = chapters.length;
  // scroll slices: the intro's, then one per chapter
  const slots = INTRO_SLOTS + n;
  const slot = 1 / slots; // one slice, as a part of the whole scroll (0–1)
  const introEnd = INTRO_SLOTS * slot;
  // line: hidden during the intro, fades in as it leaves
  const lineOpacity = useTransform(scrollYProgress, [introEnd - 0.2 * slot, introEnd], [0, 1]);
  // label: takes over from the heading's "frisbee" once that word has flown
  // into its spot (see FrisbeeIntro)
  const kickerOpacity = useTransform(
    scrollYProgress,
    [slot * HANDOVER[0], slot * HANDOVER[1]],
    [0, 1],
  );
  const pinRef = useRef<HTMLDivElement>(null);
  const kickerRef = useRef<HTMLParagraphElement>(null);
  // the chapter whose photo is enlarged (see Lightbox), if any
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closePhoto = useCallback(() => setOpenIndex(null), []);
  const open = openIndex === null ? null : chapters[openIndex];

  return (
    <section
      id="frisbee"
      ref={ref}
      className={reduceMotion ? "frisbee frisbee--static" : "frisbee"}
      // the pinned screen, plus the scroll distance for the intro and each chapter
      style={reduceMotion ? undefined : { height: `${100 + slots * SCROLL_PER_SLOT}svh` }}
    >
      <div className="frisbee__pin" ref={pinRef}>
        <FrisbeeIntro
          progress={scrollYProgress}
          slot={slot}
          still={!!reduceMotion}
          pinRef={pinRef}
          kickerRef={kickerRef}
        />
        <motion.div
          className="frisbee__line"
          style={reduceMotion ? undefined : { opacity: lineOpacity }}
          aria-hidden="true"
        />
        <motion.p
          className="frisbee__kicker"
          ref={kickerRef}
          style={reduceMotion ? undefined : { opacity: kickerOpacity }}
        >
          Frisbee
        </motion.p>
        <ol className="frisbee__chapters">
          {chapters.map((chapter, i) => (
            <ChapterCard
              key={i}
              chapter={chapter}
              index={i}
              slot={INTRO_SLOTS + i}
              slots={slots}
              progress={scrollYProgress}
              still={!!reduceMotion}
              layoutId={photoId(i)}
              enlarged={openIndex === i}
              onEnlarge={() => setOpenIndex(i)}
            />
          ))}
        </ol>
      </div>
      <Lightbox
        image={open ? { src: open.image, alt: open.imageAlt } : null}
        layoutId={openIndex === null ? undefined : photoId(openIndex)}
        label={open ? `${open.year}: ${open.title}` : ""}
        caption={open && `${open.year} — ${open.title}`}
        still={!!reduceMotion}
        onClose={closePhoto}
      />
    </section>
  );
}

/** Shared id of a chapter's photo in the timeline and in the Lightbox */
const photoId = (index: number) => `frisbee-photo-${index}`;
