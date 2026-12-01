import { useEffect, useState } from "react";
import "../../styles/ShapesArt.css";

/** layout + corner style pairs that look good together; one is picked at random every few seconds */
const COMBINATIONS = [
  { configuration: 1, roundness: 1 },
  { configuration: 1, roundness: 2 },
  { configuration: 1, roundness: 4 },
  { configuration: 2, roundness: 2 },
  { configuration: 2, roundness: 3 },
  { configuration: 3, roundness: 3 },
];

function nextIndex(prev: number) {
  let next = prev;
  while (next === prev) next = Math.floor(Math.random() * COMBINATIONS.length);
  return next;
}

/**
 * Seven coloured blocks that rearrange themselves and change corner shapes
 * every `interval` ms. Fills its parent; used as album art on the Vinyl.
 * Stays still for people who prefer reduced motion.
 */
export default function ShapesArt({ interval = 3000 }: { interval?: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex(nextIndex), interval);
    return () => window.clearInterval(id);
  }, [interval]);

  const { configuration, roundness } = COMBINATIONS[index];

  return (
    <span
      className="shapes"
      data-configuration={configuration}
      data-roundness={roundness}
      aria-hidden="true"
    >
      {Array.from({ length: 7 }, (_, i) => (
        <span key={i} className="shapes__shape" />
      ))}
    </span>
  );
}
