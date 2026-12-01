import { useTransform, type MotionValue } from "motion/react";

/**
 * "hidden" once `opacity` is (almost) 0, so faded-out elements can't catch
 * clicks or text selection. Use as the element's `visibility` style.
 */
export function useHiddenWhenFaded(opacity: MotionValue<number>) {
  return useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"));
}
