import Vinyl from "../components/ui/Vinyl";
import ShapesArt from "../components/ui/ShapesArt";
import "../styles/FavThings.css";

/** Favourite things section. For now: a record sliding out of its sleeve. */
export default function FavThings() {
  return (
    <section id="fav-things" className="fav" aria-labelledby="fav-title">
      <h2 id="fav-title" className="fav__title">
        Favourite things
      </h2>

      {/* sleeve art: coloured blocks that rearrange every few seconds,
          with the section title printed on it like an album name */}
      <Vinyl
        title="Favourite things playlist"
        size="large"
        href="https://youtube.com/playlist?list=PLG1C98Uca2a4&si=8cyrtDCY7SUFtFoL"
        labelArt="rgb(155, 93, 229)"
      >
        <ShapesArt />
        <span className="fav__album-name" aria-hidden="true">
          Favourite
          <br />
          mix!
        </span>
      </Vinyl>
    </section>
  );
}
