/** How much scrolling (in % of the screen's height) the intro and each chapter get */
export const SCROLL_PER_SLOT = 125;

/** Scroll slices the intro takes: the heading, then the subline */
export const INTRO_SLOTS = 2;

/** Part of the intro's scroll (0–1) where the flying word crossfades into the label */
export const HANDOVER = [0.88, 0.96] as const;
