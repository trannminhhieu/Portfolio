import { useLayoutEffect, useRef, type RefObject } from "react";
import { motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { useHiddenWhenFaded } from "../../hooks/useScrollFade";
import { offsetIn } from "../../utils/offsetIn";
import { HANDOVER } from "./timing";

/** The heading; its last word flies up and becomes the "Frisbee" label. */
const HEADING_LEAD = "I REALLY LOVE";
const HEADING_WORD = "FRISBEE";
/** Smaller line that takes the heading's place once the word has flown up */
const SUBLINE = "Let me tell you about my journey";

/**
 * The opening of the Frisbee section, pinned over two slices of scrolling:
 * 1. The big heading fades in from below and holds, like AboutMe's facts.
 * 2. "I really love" fades out upwards while "frisbee" shrinks and flies up
 *    into the "Frisbee" label's spot, and crossfades into the label.
 * 3. Meanwhile the smaller subline fades in from below where the heading
 *    was, holds, then fades out upwards before the first chapter.
 */
export default function FrisbeeIntro({
  progress,
  slot,
  still,
  pinRef,
  railRef,
  kickerRef,
}: {
  /** the intro's scroll, 0–1 */
  progress: MotionValue<number>;
  /** length of one slice of it (0–1) */
  slot: number;
  still: boolean;
  /** the pinned screen the heading is in */
  pinRef: RefObject<HTMLElement | null>;
  /**
   * the sticky strip holding the label; it sticks to the top of the screen
   * just like the pinned screen, so positions in the two line up
   */
  railRef: RefObject<HTMLElement | null>;
  /** the label the word flies into */
  kickerRef: RefObject<HTMLElement | null>;
}) {
  // point f of the intro, in slices: 0–1 is the first slice, 1–2 the second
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
  // hidden once the word has handed over
  const visibility = useHiddenWhenFaded(wordOpacity);

  // subline: in from below as the word flies up, out upwards at the end of the intro
  const sublineRange = [at(0.75), at(1.05), at(1.6), at(1.9)];
  const sublineOpacity = useTransform(progress, sublineRange, [0, 1, 1, 0]);
  const sublineY = useTransform(progress, sublineRange, [24, 0, 0, -24]);
  const sublineVisibility = useHiddenWhenFaded(sublineOpacity);

  const wordRef = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const word = wordRef.current;
    const kicker = kickerRef.current;
    const pin = pinRef.current;
    const rail = railRef.current;
    if (!word || !kicker || !pin || !rail) return;
    // where the word must go and how much it must shrink so that it lands
    // exactly on the label's text; re-measured when anything changes size
    // (screen size, fonts loading). The pin and the rail both stick to the
    // top-left of the screen, so the word's spot in the pin and the label's
    // spot in the rail are in the same coordinates.
    const measure = () => {
      const w = offsetIn(word, pin);
      const k = offsetIn(kicker, rail);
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
  }, [still, pinRef, railRef, kickerRef, dx, dy, ds]);

  if (still) {
    return (
      <>
        <h2 className="frisbee__heading">{`${HEADING_LEAD} ${HEADING_WORD}`}</h2>
        <p className="frisbee__subline">{SUBLINE}</p>
      </>
    );
  }

  return (
    <div className="frisbee__intro">
      <motion.h2 className="frisbee__heading" style={{ opacity, y, visibility }}>
        <motion.span className="frisbee__heading-part" style={{ opacity: leadOpacity, y: leadY }}>
          {HEADING_LEAD}
        </motion.span>{" "}
        <motion.span
          ref={wordRef}
          className="frisbee__heading-part"
          style={{ x: wordX, y: wordY, scale: wordScale, opacity: wordOpacity }}
        >
          {HEADING_WORD}
        </motion.span>
      </motion.h2>
      <motion.p
        className="frisbee__subline"
        style={{ opacity: sublineOpacity, y: sublineY, visibility: sublineVisibility }}
      >
        {SUBLINE}
      </motion.p>
    </div>
  );
}
