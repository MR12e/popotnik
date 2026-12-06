import Gumb from './Gumb';
import Kartica from './Kartica';
import Oznaka from './Oznaka';

function KarticaDestinacije({ destinacija }) {
  return (
    <Kartica>
      <img className="kartica__slika" src={destinacija.slika} alt={destinacija.naziv} />
      <div className="kartica__vsebina">
        <div className="kartica__vrh">
          <Oznaka besedilo={destinacija.kategorija} />
          <span className="kartica__ocena">★ {destinacija.ocena}</span>
        </div>
        <h3 className="kartica__naslov">{destinacija.naziv}</h3>
        <p className="kartica__drzava">{destinacija.drzava}</p>
        <p>{destinacija.opis}</p>
        <p className="kartica__cena">od {destinacija.cenaNaNoc} € / noč</p>
        <Gumb na={`/destinacije/${destinacija.id}`} varianta="sekundarni">
          Podrobnosti
        </Gumb>
      </div>
    </Kartica>
  );
}

export default KarticaDestinacije;
