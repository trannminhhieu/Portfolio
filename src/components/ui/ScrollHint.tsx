import "../../styles/ScrollHint.css";

/**
 * "Scroll" label with a pulsing line under it, pinned to the bottom middle of
 * the nearest positioned parent. Tells visitors there is more below.
 */
export default function ScrollHint({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div className={`scroll-hint ${className}`.trim()}>
      <span>{label}</span>
      <span className="scroll-hint__line" />
    </div>
  );
}
