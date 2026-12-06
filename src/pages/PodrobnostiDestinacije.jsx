import { useParams } from 'react-router';
import Gumb from '../components/Gumb';
import Kartica from '../components/Kartica';
import Oznaka from '../components/Oznaka';
import { poisciDestinacijo } from '../data/destinacije';

function PodrobnostiDestinacije() {
  // id preberemo iz naslova, npr. /destinacije/3 -> id = "3"
  const { id } = useParams();
  const destinacija = poisciDestinacijo(id);

  if (!destinacija) {
    return (
      <section className="sredinsko">
        <h1>Destinacije ni bilo mogoče najti</h1>
        <p>Destinacija z oznako {id} ne obstaja.</p>
        <Gumb na="/destinacije">Nazaj na destinacije</Gumb>
      </section>
    );
  }

  return (
    <article className="podrobnosti">
      <img className="podrobnosti__slika" src={destinacija.slika} alt={destinacija.naziv} />
      <div className="podrobnosti__mreza">
        <div>
          <Oznaka besedilo={destinacija.kategorija} />
          <h1>{destinacija.naziv}</h1>
          <p className="podrobnosti__drzava">{destinacija.drzava}</p>
          <p>{destinacija.opis}</p>
          <h2>Aktivnosti</h2>
          <ul className="seznam-oznak">
            {destinacija.aktivnosti.map((aktivnost) => (
              <li key={aktivnost}>
                <Oznaka besedilo={aktivnost} />
              </li>
            ))}
          </ul>
        </div>
        <Kartica>
          <p className="podatek">Cena nastanitve</p>
          <p className="podatek__vrednost">od {destinacija.cenaNaNoc} € / noč</p>
          <p className="podatek">Ocena</p>
          <p className="podatek__vrednost">★ {destinacija.ocena} / 5</p>
          <div className="podrobnosti__gumbi">
            <Gumb na={`/destinacije/${destinacija.id}/uredi`}>Uredi</Gumb>
            <Gumb na="/destinacije" varianta="sekundarni">Nazaj</Gumb>
          </div>
        </Kartica>
      </div>
    </article>
  );
}

export default PodrobnostiDestinacije;
