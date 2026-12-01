/** How much scrolling (in % of the screen's height) each slice of the intro gets */
export const SCROLL_PER_SLOT = 125;

/** Slices of the pinned intro: the heading, then the subline */
export const INTRO_SLOTS = 2;

/** Part of the intro's first slice (0–1) where the flying word crossfades into the label */
export const HANDOVER = [0.88, 0.96] as const;
