import { useRef } from "react";
import { useScroll } from "motion/react";
import HighlightedText from "../components/ui/HighlightedText";
import { useT } from "../i18n";
import "../styles/Quotes.css";

export type QuotesProps = {
  quote?: string;
  /** who said it; leave empty to show no author line */
  author?: string;
};

/**
 * A quote in handwriting with a highlighter stroke that follows the scroll:
 * it sweeps over the text as the quote moves up into the middle of the
 * screen, and goes back when you scroll back up (see HighlightedText).
 *
 * The default quote and author come from the translations (src/i18n).
 */
export default function Quotes(props: QuotesProps) {
  const t = useT();
  const quote = props.quote ?? t.quotes.quote;
  const author = props.author ?? t.quotes.author;
  const ref = useRef<HTMLQuoteElement>(null);
  // 0 when the quote's top comes up past 85% of the screen's height,
  // 1 when its middle reaches the middle of the screen
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "center 0.5"],
  });

  return (
    <section id="quotes" className="quote">
      <figure className="quote__figure">
        <blockquote ref={ref} className="quote__block">
          <HighlightedText className="quote__text" progress={scrollYProgress}>
            {quote}
          </HighlightedText>
        </blockquote>
        {author && <figcaption className="quote__author">— {author}</figcaption>}
      </figure>
    </section>
  );
}
