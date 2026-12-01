import type { CSSProperties } from "react";
import "../../styles/Floppy.css";

type FloppyProps = {
  /** handwritten on the label */
  label: string;
  /** underlined second line on the label (a year, …) */
  note?: string;
  /** label paper colour; the stripes are this and a lighter shade of it */
  color?: string;
  /** colour of the page behind it, shown through the two corner holes */
  holeColor?: string;
  /** hide from screen readers when the surrounding element already says what it is */
  decorative?: boolean;
  className?: string;
};

/**
 * Pure-CSS floppy disk with a handwritten label. Its metal shutter slides open
 * when it (or a parent .tape) is hovered. 290px square by default; set --u on
 * it to draw it at another size (see Floppy.css).
 */
export default function Floppy({
  label,
  note,
  color,
  holeColor,
  decorative = false,
  className = "",
}: FloppyProps) {
  const style = {
    ...(color && { "--label-color": color }),
    ...(holeColor && { "--hole-color": holeColor }),
  } as CSSProperties;

  const a11y = decorative
    ? { "aria-hidden": true }
    : { role: "img", "aria-label": `A floppy disk labelled '${label}${note ? `, ${note}` : ""}'` };

  return (
    <span className={`floppy ${className}`.trim()} style={style} {...a11y}>
      <span className="floppy__top">
        <span className="floppy__shutter" />
        <span className="floppy__window" />
      </span>
      <span className="floppy__label">
        <span className="floppy__notes">
          {label}
          {note && (
            <>
              <br />
              <span className="floppy__underline">{note}</span>
            </>
          )}
        </span>
      </span>
    </span>
  );
}
