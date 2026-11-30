import HiCycle from "../components/ui/HiCycle";
import Person from "../components/ui/Person";
import ScrollHint from "../components/ui/ScrollHint";
import { useT } from "../i18n";
import "../styles/Hero.css";

export default function Hero({ tagline }: { tagline?: string }) {
  const t = useT();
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
        <p className="hero__tagline">{tagline ?? t.hero.tagline}</p>
      </div>
      <ScrollHint label={t.hero.scroll} />
    </section>
  );
}
