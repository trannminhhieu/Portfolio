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
 * My frisbee journey.
 *
 * It opens with two pinned screens (see FrisbeeIntro): a big heading whose
 * last word flies up and becomes the "Frisbee" label, then a smaller line
 * introducing the story. The label then stays at the top of the screen until
 * the second-to-last chapter goes out past it, and fades out together with
 * that chapter, before the last one.
 *
 * After that the chapters scroll by as a timeline: a line down the middle,
 * each chapter with its photo on one side and its text on the other, switching
 * sides every chapter (on phones the line moves to the left and the text goes
 * under the photo). Each chapter fades in from below once it's mostly on
 * screen, and fades out again as it leaves (see ChapterCard).
 *
 * Visitors who prefer reduced motion get everything stacked, nothing moves.
 */
export default function Frisbee({ chapters = CHAPTERS }: { chapters?: Chapter[] }) {
  const introRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  // 0 when the intro's pin starts (its top at the top of the screen),
  // 1 when it ends (its bottom at the bottom of the screen)
  const { scrollYProgress: introProgress } = useScroll({
    target: introRef,
    offset: ["start start", "end end"],
  });
  const slot = 1 / INTRO_SLOTS; // one intro slice, as a part of the intro's scroll (0–1)
  // label: takes over from the heading's "frisbee" once that word has flown
  // into its spot (see FrisbeeIntro)
  const kickerOpacity = useTransform(
    introProgress,
    [slot * HANDOVER[0], slot * HANDOVER[1]],
    [0, 1],
  );
  const pinRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const kickerRef = useRef<HTMLParagraphElement>(null);
  // the chapter whose photo is enlarged (see Lightbox), if any
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closePhoto = useCallback(() => setOpenIndex(null), []);
  // the second-to-last chapter has gone out past the top: the label goes with
  // it, so it's gone while the last chapter is still on screen
  const [pastEnd, setPastEnd] = useState(false);
  const labelLeavesWith = Math.max(chapters.length - 2, 0);
  const open = openIndex === null ? null : chapters[openIndex];

  return (
    <section id="frisbee" className={reduceMotion ? "frisbee frisbee--static" : "frisbee"}>
      {/* sticks to the top of the screen for the whole section, holding the label */}
      <motion.div
        className="frisbee__rail"
        ref={railRef}
        initial={false}
        animate={{ opacity: pastEnd && !reduceMotion ? 0 : 1 }}
        // same fade as the chapters' (see ChapterCard)
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <motion.p
          className="frisbee__kicker"
          ref={kickerRef}
          style={reduceMotion ? undefined : { opacity: kickerOpacity }}
        >
          Frisbee
        </motion.p>
      </motion.div>

      <div
        className="frisbee__intro-track"
        ref={introRef}
        // the pinned screen, plus the scroll distance for the intro's slices
        style={reduceMotion ? undefined : { height: `${100 + INTRO_SLOTS * SCROLL_PER_SLOT}svh` }}
      >
        <div className="frisbee__pin" ref={pinRef}>
          <FrisbeeIntro
            progress={introProgress}
            slot={slot}
            still={!!reduceMotion}
            pinRef={pinRef}
            railRef={railRef}
            kickerRef={kickerRef}
          />
        </div>
      </div>

      <ol className="frisbee__chapters">
        {chapters.map((chapter, i) => (
          <ChapterCard
            key={i}
            chapter={chapter}
            index={i}
            still={!!reduceMotion}
            layoutId={photoId(i)}
            enlarged={openIndex === i}
            onEnlarge={() => setOpenIndex(i)}
            onPassedChange={i === labelLeavesWith ? setPastEnd : undefined}
          />
        ))}
      </ol>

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
