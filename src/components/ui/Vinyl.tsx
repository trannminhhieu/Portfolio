import { useState, type CSSProperties, type ReactNode } from "react";
import "../../styles/Vinyl.css";

type VinylProps = {
  /** album art URL; without one a gradient placeholder is drawn */
  cover?: string;
  /** read by screen readers */
  title?: string;
  /** small = 150px, normal = 300px, large = 520px sleeve (all shrink on phones) */
  size?: "small" | "normal" | "large";
  /** if set, clicking the record opens this link in a new tab */
  href?: string;
  /** custom sleeve art drawn inside the cover (e.g. <ShapesArt />), on top of `cover` */
  children?: ReactNode;
  /** CSS background for the record's centre label; defaults to the album art */
  labelArt?: string;
  className?: string;
};

/**
 * An album sleeve with a record that slides out and spins on hover.
 * With `href` it is a link; without, tapping/clicking toggles it open
 * (so it also works on touch screens).
 */
export default function Vinyl({
  cover,
  title = "Favourite album",
  size = "normal",
  href,
  children,
  labelArt,
  className = "",
}: VinylProps) {
  const [open, setOpen] = useState(false);

  const classes = ["album", size !== "normal" && size, open && "open", className]
    .filter(Boolean)
    .join(" ");

  const art = {
    ...(cover && { "--album-art": `url("${cover}")` }),
    ...(labelArt && { "--label-art": labelArt }),
  } as CSSProperties;

  const drawing = (
    <>
      <span className="cover">{children}</span>
      <span className="vinyl">
        <span className="vinyl-cover" />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        className={classes}
        style={art}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${title} (opens in a new tab)`}
      >
        {drawing}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      style={art}
      onClick={() => setOpen((o) => !o)}
      aria-pressed={open}
      aria-label={`${title} — ${open ? "put the record back" : "pull out the record"}`}
    >
      {drawing}
    </button>
  );
}
