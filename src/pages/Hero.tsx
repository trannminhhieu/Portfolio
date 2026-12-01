import HiCycle from "../components/ui/HiCycle";
import Person from "../components/ui/Person";
import ScrollHint from "../components/ui/ScrollHint";
import "../styles/Hero.css";

export default function Hero({
  tagline = "Hi there, let me tell you a bit about myself.",
}: {
  tagline?: string;
}) {
  return (
    <section className="hero">
      <Person
        background="#FFFFFF"
        height="100%"
        scale={2}
        className="hero__person"
      />
      <div className="hero__content">
        <h1 className="hero__title">
          <HiCycle /> Hieu.
        </h1>
        <p className="hero__tagline">{tagline}</p>
      </div>
      <ScrollHint label="Scroll" />
    </section>
  );
}
