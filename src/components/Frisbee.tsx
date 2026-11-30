import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useT } from "../i18n";
import "./Frisbee.css";

export type Chapter = {
  year: string;
  title: string;
  text: string;
  /**
   * Photo URL. Put photos in public/frisbee/ and use
   * `${import.meta.env.BASE_URL}frisbee/your-photo.jpg` (the site lives under
   * /Portfolio/ on GitHub Pages). Leave it out to show an empty photo frame.
   */
  image?: string;
  /** describes the photo for screen readers */
  imageAlt?: string;
};

/**
 * Photo of each chapter, oldest first, in the same order as the chapters'
 * texts in src/i18n (en.ts, vi.ts). Leave an entry undefined for an empty frame.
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
 * Before the first chapter there are two more screens (see Intro): a big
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
  // into its spot (see Intro)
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

  return (
    <section
      id="frisbee"
      ref={ref}
      className={reduceMotion ? "frisbee frisbee--static" : "frisbee"}
      // the pinned screen, plus the scroll distance for the intro and each chapter
      style={reduceMotion ? undefined : { height: `${100 + slots * SCROLL_PER_SLOT}svh` }}
    >
      <div className="frisbee__pin" ref={pinRef}>
        <Intro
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
              enlarged={openIndex === i}
              onEnlarge={() => setOpenIndex(i)}
            />
          ))}
        </ol>
      </div>
      <Lightbox
        chapter={openIndex === null ? null : chapters[openIndex]}
        index={openIndex}
        still={!!reduceMotion}
        onClose={closePhoto}
      />
    </section>
  );
}

/** How much scrolling (in % of the screen's height) the intro and each chapter get */
const SCROLL_PER_SLOT = 125;

/** Scroll slices the intro takes: the heading, then the subline */
const INTRO_SLOTS = 2;

/** Part of the intro's scroll (0–1) where the flying word crossfades into the label */
const HANDOVER = [0.88, 0.96] as const;

/**
 * The opening, over the first two slices of the scroll:
 * 1. The big heading fades in from below and holds, like AboutMe's facts.
 * 2. "I really love" fades out upwards while "frisbee" shrinks and flies up
 *    into the "Frisbee" label's spot, and crossfades into the label.
 * 3. Meanwhile the smaller subline fades in from below where the heading
 *    was, holds, then fades out upwards before the first chapter.
 */
function Intro({
  progress,
  slot,
  still,
  pinRef,
  kickerRef,
}: {
  progress: MotionValue<number>;
  /** length of one scroll slice (0–1); the intro owns the first two */
  slot: number;
  still: boolean;
  /** the pinned screen: positions are measured inside it */
  pinRef: RefObject<HTMLElement | null>;
  /** the label the word flies into */
  kickerRef: RefObject<HTMLElement | null>;
}) {
  // point f of the intro, in slices: 0–1 is the first slice, 1–2 the second
  const { frisbee: text } = useT();
  // the heading's last word flies up and becomes the label; the subline takes
  // the heading's place once it has
  const at = (f: number) => f * slot;

  // the whole heading: in from below
  const opacity = useTransform(progress, [0, at(0.3)], [0, 1]);
  const y = useTransform(progress, [0, at(0.3)], [24, 0]);

  // "I really love": out upwards
  const leadOpacity = useTransform(progress, [at(0.45), at(0.65)], [1, 0]);
  const leadY = useTransform(progress, [at(0.45), at(0.65)], [0, -24]);

  // "frisbee": from its place in the heading to the label's (measured below)
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  const ds = useMotionValue(1);
  const t = useTransform(progress, [at(0.5), at(0.9)], [0, 1]); // 0 = in place, 1 = at the label
  const wordX = useTransform<number, number>([t, dx], ([t, dx]) => t * dx);
  const wordY = useTransform<number, number>([t, dy], ([t, dy]) => t * dy);
  const wordScale = useTransform<number, number>([t, ds], ([t, ds]) => 1 + t * (ds - 1));
  const wordOpacity = useTransform(progress, [at(HANDOVER[0]), at(HANDOVER[1])], [1, 0]);
  // hidden once the word has handed over, so it can't catch clicks or text selection
  const visibility = useTransform(wordOpacity, (o) => (o < 0.01 ? "hidden" : "visible"));

  // subline: in from below as the word flies up, out upwards at the end of the intro
  const sublineRange = [at(0.75), at(1.05), at(1.6), at(1.9)];
  const sublineOpacity = useTransform(progress, sublineRange, [0, 1, 1, 0]);
  const sublineY = useTransform(progress, sublineRange, [24, 0, 0, -24]);
  const sublineVisibility = useTransform(sublineOpacity, (o) =>
    o < 0.01 ? "hidden" : "visible",
  );

  const wordRef = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const word = wordRef.current;
    const kicker = kickerRef.current;
    const pin = pinRef.current;
    if (!word || !kicker || !pin) return;
    // where the word must go and how much it must shrink so that it lands
    // exactly on the label's text; re-measured when anything changes size
    // (screen size, fonts loading)
    const measure = () => {
      const w = offsetIn(word, pin);
      const k = offsetIn(kicker, pin);
      const cs = getComputedStyle(kicker);
      const padLeft = parseFloat(cs.paddingLeft);
      const textWidth = kicker.offsetWidth - padLeft - parseFloat(cs.paddingRight);
      dx.set(k.left + padLeft + textWidth / 2 - (w.left + word.offsetWidth / 2));
      dy.set(k.top + kicker.offsetHeight / 2 - (w.top + word.offsetHeight / 2));
      ds.set(textWidth / word.offsetWidth);
    };
    measure();
    const observer = new ResizeObserver(measure);
    [pin, word, kicker].forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [still, pinRef, kickerRef, dx, dy, ds]);

  if (still) {
    return (
      <>
        <h2 className="frisbee__heading">{`${text.headingLead} ${text.headingWord}`}</h2>
        <p className="frisbee__subline">{text.subline}</p>
      </>
    );
  }

  return (
    <div className="frisbee__intro">
      <motion.h2 className="frisbee__heading" style={{ opacity, y, visibility }}>
        <motion.span className="frisbee__heading-part" style={{ opacity: leadOpacity, y: leadY }}>
          {text.headingLead}
        </motion.span>{" "}
        <motion.span
          ref={wordRef}
          className="frisbee__heading-part"
          style={{ x: wordX, y: wordY, scale: wordScale, opacity: wordOpacity }}
        >
          {text.headingWord}
        </motion.span>
      </motion.h2>
      <motion.p
        className="frisbee__subline"
        style={{ opacity: sublineOpacity, y: sublineY, visibility: sublineVisibility }}
      >
        {text.subline}
      </motion.p>
    </div>
  );
}

/** Position of `el` inside `ancestor`, before any transforms (moves, scaling). */
function offsetIn(el: HTMLElement, ancestor: HTMLElement) {
  let left = 0;
  let top = 0;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    left += node.offsetLeft;
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { left, top };
}

/**
 * One chapter. It owns one slice of the scroll: fades in over the first 30%,
 * holds, fades out over the last 30% (same timing as AboutMe's facts).
 * The last chapter fades in and stays.
 */
function ChapterCard({
  chapter,
  index,
  slot,
  slots,
  progress,
  still,
  enlarged,
  onEnlarge,
}: {
  chapter: Chapter;
  index: number;
  /** which scroll slice it owns (the intro has slice 0) */
  slot: number;
  slots: number;
  progress: MotionValue<number>;
  still: boolean;
  /** the photo is shown in the Lightbox right now */
  enlarged: boolean;
  /** clicking the photo enlarges it */
  onEnlarge: () => void;
}) {
  const { frisbee: text } = useT();
  const enlargeLabel = text.enlargePhoto(chapter.imageAlt ?? chapter.title);
  const len = 1 / slots;
  const start = slot * len;
  const at = (f: number) => start + f * len; // point f (0–1) of this slice
  const last = slot === slots - 1;

  const opacity = useTransform(
    progress,
    [start, at(0.3), at(0.7), at(1)],
    [0, 1, 1, last ? 1 : 0],
  );
  const y = useTransform(
    progress,
    [start, at(0.3), at(0.7), at(1)],
    [24, 0, 0, last ? 0 : -24],
  );
  // hidden chapters must not catch clicks or text selection
  const visibility = useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"));

  return (
    <motion.li
      // first, third, … chapter: photo on the left, text on the right
      className={`frisbee__chapter${index % 2 === 0 ? " frisbee__chapter--flip" : ""}`}
      style={still ? undefined : { opacity, y, visibility }}
    >
      {chapter.image && enlarged ? (
        // keeps the photo's space while the photo itself is in the Lightbox
        <div className="frisbee__img frisbee__img--away" aria-hidden="true" />
      ) : chapter.image ? (
        <motion.img
          // same id as in the Lightbox: motion animates the photo between the two
          layoutId={photoId(index)}
          transition={zoomTransition(still)}
          className="frisbee__img frisbee__img--zoomable"
          src={chapter.image}
          alt={chapter.imageAlt ?? ""}
          loading="lazy"
          role="button"
          tabIndex={0}
          aria-label={enlargeLabel}
          onClick={onEnlarge}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onEnlarge();
            }
          }}
        />
      ) : (
        <div className="frisbee__img frisbee__img--empty" aria-hidden="true">
          {text.photoPlaceholder}
        </div>
      )}
      <div className="frisbee__body">
        <p className="frisbee__label">
          <time>{chapter.year}</time>
        </p>
        <h3 className="frisbee__title">{chapter.title}</h3>
        <p className="frisbee__text">{chapter.text}</p>
      </div>
    </motion.li>
  );
}

/** Shared id of a chapter's photo in the timeline and in the Lightbox */
const photoId = (index: number) => `frisbee-photo-${index}`;

/** How the photo zooms between its spot and the middle of the screen */
const zoomTransition = (still: boolean) =>
  still ? { duration: 0 } : { duration: 0.5, ease: [0.76, 0, 0.24, 1] as const };

/**
 * A chapter's photo, enlarged in the middle of the screen over a dark
 * backdrop, with the chapter's year and title under it. The photo zooms here
 * from its spot in the timeline and back again on close (shared layoutId).
 * Closes on a click anywhere or Escape; the page can't scroll while it's open.
 * Rendered into <body>, outside the pinned section, so nothing clips it.
 */
function Lightbox({
  chapter,
  index,
  still,
  onClose,
}: {
  chapter: Chapter | null;
  index: number | null;
  still: boolean;
  onClose: () => void;
}) {
  const open = chapter !== null && index !== null && !!chapter.image;
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    // Escape closes; no scrolling underneath; focus moves into the dialog
    // and back to what had it (the photo) on close
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const html = document.documentElement;
    const overflow = html.style.overflow;
    html.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    dialogRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      html.style.overflow = overflow;
      previous?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="backdrop"
          className="frisbee-lightbox__backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={zoomTransition(still)}
        />
      )}
      {open && (
        <div
          key="dialog"
          ref={dialogRef}
          className="frisbee-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${chapter.year}: ${chapter.title}`}
          tabIndex={-1}
          onClick={onClose}
        >
          <motion.img
            layoutId={photoId(index)}
            transition={zoomTransition(still)}
            className="frisbee-lightbox__img"
            src={chapter.image}
            alt={chapter.imageAlt ?? ""}
          />
          <motion.p
            className="frisbee-lightbox__caption"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={still ? { duration: 0 } : { delay: 0.3, duration: 0.3 }}
          >
            {chapter.year} — {chapter.title}
          </motion.p>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
