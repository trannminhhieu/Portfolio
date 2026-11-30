import NameTag from "./components/NameTag";
import LanguageSwitch from "./components/LanguageSwitch";
import Hero from "./pages/Hero";
import AboutMe from "./pages/AboutMe";
import FavThings from "./pages/FavThings";
import Frisbee from "./pages/Frisbee";
import Quotes from "./pages/Quotes";
import { THEME } from "./theme";
import "./styles/global.css";

export default function Portfolio() {
  return (
    <div
      style={{
        background: THEME.ink,
        color: THEME.paper,
        fontFamily: "'Inter', sans-serif",
        minHeight: "100svh",
      }}
    >
      <NameTag name="tr.mihi" />
      <LanguageSwitch />
      <Hero />
      <AboutMe />
      <FavThings />
      <Frisbee />
      <Quotes />
    </div>
  );
}
