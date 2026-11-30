import { motion, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import "../../styles/HighlightedText.css";

export type HighlightedTextProps = {
  children: string;
  /** how much of the text the highlighter covers, 0 (none) to 1 (all) */
  progress: MotionValue<number>;
  className?: string;
};

/**
 * Inline text with a highlighter stroke drawn over it line by line, as far as
 * `progress` says (e.g. a scroll progress from motion's useScroll). Visitors
 * who prefer reduced motion get it fully highlighted from the start.
 * The stroke's color: --highlight-from / --highlight-to (see HighlightedText.css).
 */
export default function HighlightedText({ children, progress, className = "" }: HighlightedTextProps) {
  const reduceMotion = useReducedMotion();
  const size = useTransform(progress, (p) => `${p * 100}% 100%`);

  return (
    <motion.p
      className={`highlighted-text ${className}`.trim()}
      style={{ backgroundSize: reduceMotion ? "100% 100%" : size }}
    >
      {children}
    </motion.p>
  );
}
