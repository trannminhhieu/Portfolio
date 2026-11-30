import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import "../../styles/Lightbox.css";

/** How a photo zooms between its spot on the page and the Lightbox */
export const zoomTransition = (still: boolean) =>
  still ? { duration: 0 } : { duration: 0.5, ease: [0.76, 0, 0.24, 1] as const };

export type LightboxProps = {
  /** the photo to show; null (or no src) = closed */
  image: { src?: string; alt?: string } | null;
  /**
   * same layoutId as the photo on the page (see ZoomableImage): motion then
   * animates the photo between its spot and here
   */
  layoutId?: string;
  /** line under the photo */
  caption?: ReactNode;
  /** dialog's name for screen readers */
  label: string;
  /** no animations (reduced motion) */
  still?: boolean;
  onClose: () => void;
};

/**
 * A photo, enlarged in the middle of the screen over a dark backdrop, with a
 * caption under it. Closes on a click anywhere or Escape; the page can't
 * scroll while it's open. Rendered into <body>, so no parent clips it.
 */
export default function Lightbox({
  image,
  layoutId,
  caption,
  label,
  still = false,
  onClose,
}: LightboxProps) {
  const open = !!image?.src;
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
          className="lightbox__backdrop"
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
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={label}
          tabIndex={-1}
          onClick={onClose}
        >
          <motion.img
            layoutId={layoutId}
            transition={zoomTransition(still)}
            className="lightbox__img"
            src={image.src}
            alt={image.alt ?? ""}
          />
          {caption && (
            <motion.p
              className="lightbox__caption"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={still ? { duration: 0 } : { delay: 0.3, duration: 0.3 }}
            >
              {caption}
            </motion.p>
          )}
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
