import "../../styles/StripedText.css";

export type Stripe = {
  color: string;
  /** where this band ends, measured from the top of the text (e.g. "34%") */
  height: string;
};

/** Default bands, top to bottom: pink, red, orange, green (blue shows below). */
export const RAINBOW_STRIPES: Stripe[] = [
  { color: "#d61c5b", height: "34%" }, // pink
  { color: "#f1573f", height: "50%" }, // red
  { color: "#feb213", height: "66%" }, // orange
  { color: "#6abc4e", height: "80%" }, // green
];

export type StripedTextProps = {
  children: string;
  /** color bands, top to bottom; each one ends lower than the previous one */
  stripes?: Stripe[];
  /** color of the text below the last band */
  color?: string;
  className?: string;
};

/**
 * Text drawn in horizontal color bands: colored copies of the text, each cut
 * off at a different height, stacked on top of it. Copies higher up sit on
 * top, so each shows as one band. Font and size come from the parent or
 * `className`.
 */
export default function StripedText({
  children,
  stripes = RAINBOW_STRIPES,
  color = "#2599d8", // blue
  className = "",
}: StripedTextProps) {
  return (
    <span className={`striped-text ${className}`.trim()} style={{ color }}>
      {children}
      {stripes.map((stripe, i) => (
        <span
          key={`${stripe.color}-${stripe.height}`}
          className="striped-text__stripe"
          aria-hidden="true"
          style={{ color: stripe.color, height: stripe.height, zIndex: stripes.length - i }}
        >
          {children}
        </span>
      ))}
    </span>
  );
}
