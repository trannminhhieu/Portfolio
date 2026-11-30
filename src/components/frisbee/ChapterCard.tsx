import { motion, type MotionValue } from "motion/react";
import ZoomableImage from "../ui/ZoomableImage";
import { useScrollFade } from "../../hooks/useScrollFade";
import { useT } from "../../i18n";
import type { Chapter } from "./types";

/**
 * One chapter of the Frisbee story: photo on one side of the line, text on
 * the other. It owns one slice of the scroll: fades in over the first 30%,
 * holds, fades out over the last 30% (same timing as AboutMe's facts).
 * The last chapter fades in and stays.
 */
export default function ChapterCard({
  chapter,
  index,
  slot,
  slots,
  progress,
  still,
  layoutId,
  enlarged,
  onEnlarge,
}: {
  chapter: Chapter;
  /** position in the story; every other chapter swaps sides */
  index: number;
  /** which scroll slice it owns (the intro has the first ones) */
  slot: number;
  slots: number;
  progress: MotionValue<number>;
  still: boolean;
  /** shared with the Lightbox, so the photo zooms between the two */
  layoutId: string;
  /** the photo is shown in the Lightbox right now */
  enlarged: boolean;
  /** clicking the photo enlarges it */
  onEnlarge: () => void;
}) {
  const { frisbee: text } = useT();
  const len = 1 / slots;
  const fade = useScrollFade(progress, slot * len, (slot + 1) * len, {
    stay: slot === slots - 1,
  });

  return (
    <motion.li
      // first, third, … chapter: photo on the left, text on the right
      className={`frisbee__chapter${index % 2 === 0 ? " frisbee__chapter--flip" : ""}`}
      style={still ? undefined : fade}
    >
      {chapter.image ? (
        <ZoomableImage
          className="frisbee__img"
          src={chapter.image}
          alt={chapter.imageAlt}
          layoutId={layoutId}
          label={text.enlargePhoto(chapter.imageAlt ?? chapter.title)}
          away={enlarged}
          still={still}
          onOpen={onEnlarge}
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
