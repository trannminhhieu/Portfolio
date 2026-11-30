import { useTransform, type MotionValue } from "motion/react";

/**
 * "hidden" once `opacity` is (almost) 0, so faded-out elements can't catch
 * clicks or text selection. Use as the element's `visibility` style.
 */
export function useHiddenWhenFaded(opacity: MotionValue<number>) {
  return useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"));
}

/**
 * Fade in from below, hold, fade out upwards, over the part of `progress`
 * from `start` to `end`: in over the first 30%, out over the last 30%.
 * With `stay`, it fades in and stays (for the last of a series).
 * Returns styles for a motion element: { opacity, y, visibility }.
 */
export function useScrollFade(
  progress: MotionValue<number>,
  start: number,
  end: number,
  { stay = false, distance = 24 }: { stay?: boolean; distance?: number } = {},
) {
  const at = (f: number) => start + f * (end - start); // point f (0–1) of the range
  const range = [start, at(0.3), at(0.7), end];
  const opacity = useTransform(progress, range, [0, 1, 1, stay ? 1 : 0]);
  const y = useTransform(progress, range, [distance, 0, 0, stay ? 0 : -distance]);
  const visibility = useHiddenWhenFaded(opacity);
  return { opacity, y, visibility };
}
