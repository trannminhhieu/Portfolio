import { useEffect, useRef } from "react";
import { motion, useInView, type Variants } from "motion/react";
import ZoomableImage from "../ui/ZoomableImage";
import type { Chapter } from "./types";

/** Shown: in place. Not shown: faded out, a little lower. */
const fade: Variants = {
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: 24 },
};

/**
 * One chapter of the Frisbee timeline: photo on one side of the line, text on
 * the other. It fades in from below once at least 60% of it is on screen,
 * and fades out again when less than that is (scrolling it off either end).
 */
export default function ChapterCard({
  chapter,
  index,
  still,
  layoutId,
  enlarged,
  onEnlarge,
  onPassedChange,
}: {
  chapter: Chapter;
  /** position in the story; every other chapter swaps sides */
  index: number;
  /** no animations (reduced motion): always shown */
  still: boolean;
  /** shared with the Lightbox, so the photo zooms between the two */
  layoutId: string;
  /** the photo is shown in the Lightbox right now */
  enlarged: boolean;
  /** clicking the photo enlarges it */
  onEnlarge: () => void;
  /**
   * told whether the chapter has gone out past the top of the screen
   * (true) or not (false: still on screen, or not reached yet)
   */
  onPassedChange?: (passed: boolean) => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  // 60%, not all of it: a tall chapter on a short phone may never fit whole
  const inView = useInView(ref, { amount: 0.6 });
  const shown = still || inView;

  useEffect(() => {
    const el = ref.current;
    if (!onPassedChange || !el) return;
    // out of view and above the screen = scrolled past
    onPassedChange(!inView && el.getBoundingClientRect().top < 0);
  }, [inView, onPassedChange]);

  return (
    <motion.li
      ref={ref}
      // first, third, … chapter: photo on the left, text on the right
      className={`frisbee__chapter${index % 2 === 0 ? " frisbee__chapter--flip" : ""}`}
      variants={fade}
      initial={still ? "in" : "out"}
      animate={shown ? "in" : "out"}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {chapter.image ? (
        <ZoomableImage
          className="frisbee__img"
          src={chapter.image}
          alt={chapter.imageAlt}
          layoutId={layoutId}
          label={`Enlarge photo: ${chapter.imageAlt ?? chapter.title}`}
          away={enlarged}
          still={still}
          onOpen={onEnlarge}
        />
      ) : (
        <div className="frisbee__img frisbee__img--empty" aria-hidden="true">
          photo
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
