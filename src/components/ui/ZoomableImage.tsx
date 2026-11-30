import { motion } from "motion/react";
import { zoomTransition } from "./Lightbox";
import "../../styles/ZoomableImage.css";

export type ZoomableImageProps = {
  src: string;
  alt?: string;
  /** shared with the Lightbox, so the photo zooms between the two */
  layoutId: string;
  /** what clicking does, for screen readers (e.g. "Enlarge photo: …") */
  label: string;
  /** the photo is in the Lightbox right now: keep its space, empty */
  away?: boolean;
  /** no animations (reduced motion) */
  still?: boolean;
  onOpen: () => void;
  className?: string;
};

/**
 * Photo that opens in a <Lightbox> on click, Enter or Space. While it's open,
 * an empty box of the same size keeps its place on the page.
 */
export default function ZoomableImage({
  src,
  alt = "",
  layoutId,
  label,
  away = false,
  still = false,
  onOpen,
  className = "",
}: ZoomableImageProps) {
  if (away) {
    return <div className={`${className} zoomable-image--away`.trim()} aria-hidden="true" />;
  }

  return (
    <motion.img
      layoutId={layoutId}
      transition={zoomTransition(still)}
      className={`${className} zoomable-image`.trim()}
      src={src}
      alt={alt}
      loading="lazy"
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
    />
  );
}
