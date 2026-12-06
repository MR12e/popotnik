import Gumb from '../components/Gumb';
import Kartica from '../components/Kartica';
import MrezaDestinacij from '../components/MrezaDestinacij';
import { destinacije } from '../data/destinacije';

const koraki = [
  { stevilka: 1, naslov: 'Izberi destinacijo', opis: 'Prebrskaj gore, morje, mesta in naravo.' },
  { stevilka: 2, naslov: 'Povej, kaj rad počneš', opis: 'Pohodništvo, kultura, plaža ali kulinarika.' },
  { stevilka: 3, naslov: 'Dobi načrt dopusta', opis: 'Aktivnosti po dnevih in predlogi nastanitev.' },
];

function Domov() {
  // Na domači strani prikažemo prve tri destinacije.
  const priljubljene = destinacije.slice(0, 3);

  return (
    <>
      <section className="naslovnica">
        <p className="naslovnica__nadnaslov">Načrtovalnik dopustov</p>
        <h1>Dopust po tvoji meri, brez ur iskanja.</h1>
        <p className="naslovnica__opis">
          Popotnik zbere destinacije, aktivnosti in nastanitve na enem mestu, da se lahko
          posvetiš temu, kar je pomembno: samemu potovanju.
        </p>
        <div className="naslovnica__gumbi">
          <Gumb na="/destinacije">Razišči destinacije</Gumb>
          <Gumb na="/registracija" varianta="sekundarni">Ustvari račun</Gumb>
        </div>
      </section>

      <section className="sekcija">
        <h2>Kako deluje</h2>
        <div className="koraki">
          {koraki.map((korak) => (
            <Kartica key={korak.stevilka}>
              <span className="koraki__stevilka">{korak.stevilka}</span>
              <h3>{korak.naslov}</h3>
              <p>{korak.opis}</p>
            </Kartica>
          ))}
        </div>
      </section>

      <section className="sekcija">
        <h2>Priljubljene destinacije</h2>
        <MrezaDestinacij destinacije={priljubljene} />
      </section>
    </>
  );
}

export default Domov;
