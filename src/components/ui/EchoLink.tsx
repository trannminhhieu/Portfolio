import type { CSSProperties, MouseEvent } from "react";
import "../../styles/EchoLink.css";

/** The German flag (black, red, gold), in the flag's top-to-bottom order. */
export const GERMAN_FLAG_COLORS = ["#000000", "#dd0000", "#ffce00"];

export type EchoLinkProps = {
  href: string;
  children: string;
  /** colors of the copies that fan out behind the text, front to back */
  colors?: string[];
  /** opens in a new tab (default) */
  external?: boolean;
  className?: string;
};

/**
 * Link whose text gets colored copies stacked behind it on hover. The copies
 * tilt and shift with the mouse, the ones further back more and more slowly
 * (see EchoLink.css). Keeps the surrounding text's color and font.
 */
export default function EchoLink({
  href,
  children,
  colors = GERMAN_FLAG_COLORS,
  external = true,
  className = "",
}: EchoLinkProps) {
  // mouse position inside the link, from -0.5 (left/top) to 0.5 (right/bottom)
  function handleMove(e: MouseEvent<HTMLAnchorElement>) {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", String((e.clientX - r.left) / r.width - 0.5));
    el.style.setProperty("--my", String((e.clientY - r.top) / r.height - 0.5));
  }

  function handleLeave(e: MouseEvent<HTMLAnchorElement>) {
    e.currentTarget.style.setProperty("--mx", "0");
    e.currentTarget.style.setProperty("--my", "0");
  }

  return (
    <a
      className={`echo-link ${className}`.trim()}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <span className="echo-link__text">{children}</span>
      {colors.map((color, i) => (
        <span
          key={`${color}-${i}`}
          className="echo-link__echo"
          aria-hidden="true"
          style={{ "--k": i + 1, color } as CSSProperties}
        >
          {children}
        </span>
      ))}
    </a>
  );
}
