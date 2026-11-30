import { useCallback, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import FrisbeeIntro from "../components/frisbee/FrisbeeIntro";
import ChapterCard from "../components/frisbee/ChapterCard";
import { HANDOVER, INTRO_SLOTS, SCROLL_PER_SLOT } from "../components/frisbee/timing";
import type { Chapter } from "../components/frisbee/types";
import Lightbox from "../components/ui/Lightbox";
import { useT } from "../i18n";
import "../styles/Frisbee.css";

export type { Chapter };

/**
 * Photo of each chapter, oldest first, in the same order as the chapters'
 * texts in src/i18n/languages (en.ts, vi.ts, ja.ts). Leave an entry undefined for an empty frame.
 */
const PHOTOS: (string | undefined)[] = [
  `${import.meta.env.BASE_URL}frisbee/first-time-throwing.jpg`,
  `${import.meta.env.BASE_URL}frisbee/learning-to-flick.jpg`,
  `${import.meta.env.BASE_URL}frisbee/first-international-tournament.jpg`,
  `${import.meta.env.BASE_URL}frisbee/the-mekong-cup.jpg`,
  `${import.meta.env.BASE_URL}frisbee/Rsuit-2023.jpg`,
  `${import.meta.env.BASE_URL}frisbee/pretty-cool.jpg`,
  `${import.meta.env.BASE_URL}frisbee/Rsuit-2025.jpg`,
  `${import.meta.env.BASE_URL}frisbee/banana-pickup.jpg`,
  `${import.meta.env.BASE_URL}frisbee/third-time-the-charm.jpg`,
  `${import.meta.env.BASE_URL}frisbee/still-throwing.jpg`,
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
export default function Frisbee({ chapters: chaptersProp }: { chapters?: Chapter[] }) {
  const { frisbee: text } = useT();
  const chapters: Chapter[] =
    chaptersProp ?? text.chapters.map((chapter, i) => ({ ...chapter, image: PHOTOS[i] }));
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
          {text.label}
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
