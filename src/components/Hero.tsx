import HiCycle from "./ui/HiCycle";
import Person from "./ui/Person";
import { useT } from "../i18n";
import "./Hero.css";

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
      <div className="hero__scroll">
        <span>{t.hero.scroll}</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
}
