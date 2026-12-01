import Person from "../components/ui/Person";
import SolarSystem from "../components/ui/SolarSystem";
import StripedText from "../components/ui/StripedText";
import EchoLink, { GERMAN_FLAG_COLORS } from "../components/ui/EchoLink";
import WorkStuffs from "./WorkStuffs";
import "../styles/AboutMe.css";

type Fact = {
  label: string;
  value: string;
  /** if set, the value becomes a link to this URL */
  href?: string;
  /** draw the value in horizontal color bands (see StripedText) */
  striped?: boolean;
};

export type AboutMeProps = {
  fullName?: string;
  birthplace?: string;
  school?: string;
  schoolUrl?: string;
};

/**
 * Big, simple self-introduction. The section is pinned while you scroll and
 * the facts take turns in the same spot: each one fades in as the previous
 * one fades out. The animation is pure CSS (see AboutMe.css).
 */
export default function AboutMe({
  fullName = "Tran Minh Hieu",
  birthplace = "EARTH",
  school = "Vietnamese-German University",
  schoolUrl = "https://vgu.edu.vn",
}: AboutMeProps) {
  const facts: Fact[] = [
    { label: "Hi, my name is", value: fullName },
    { label: "I was born in a lovely place called", value: birthplace, striped: true },
    { label: "I've done my Bachelor in", value: school, href: schoolUrl },
  ];

  return (
    <section id="about" className="about">
      <div className="about__stage">
        <div className="about__pin">
          {/* decorative: centered on the screen, fades in and out with the birthplace */}
          <div className="about__solar">
            <SolarSystem scale={1} />
          </div>

          {/* decorative: slides in from the right while the name appears */}
          <div className="about__person" aria-hidden="true">
            <Person background="transparent" height="100%" scale={2.5} rotate={-30} />
          </div>

          <p className="about__kicker">About me</p>

          <dl className="about__facts">
            {facts.map((fact, i) => (
              <div
                key={i}
                className={`about__fact about__fact--${i + 1}`}
              >
                <dt className="about__label">
                  {String(i + 1).padStart(2, "0")} — {fact.label}
                </dt>
                <dd className="about__value">
                  {fact.href ? (
                    <EchoLink href={fact.href} colors={GERMAN_FLAG_COLORS}>
                      {fact.value}
                    </EchoLink>
                  ) : fact.striped ? (
                    <StripedText className="about__stripes">{fact.value}</StripedText>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <WorkStuffs />
    </section>
  );
}
