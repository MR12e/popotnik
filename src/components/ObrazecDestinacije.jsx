import { useState } from 'react';
import Gumb from './Gumb';
import IzbirnoPolje from './IzbirnoPolje';
import Obvestilo from './Obvestilo';
import VnosnoPolje from './VnosnoPolje';
import { kategorije } from '../data/destinacije';

const prazniPodatki = { naziv: '', drzava: '', kategorija: '', cenaNaNoc: '', opis: '' };

function preveri(podatki) {
  const napake = {};
  if (!podatki.naziv.trim()) napake.naziv = 'Vpiši naziv destinacije.';
  if (!podatki.drzava.trim()) napake.drzava = 'Vpiši državo.';
  if (!podatki.kategorija) napake.kategorija = 'Izberi kategorijo.';
  if (!(Number(podatki.cenaNaNoc) > 0)) napake.cenaNaNoc = 'Cena mora biti pozitivno število.';
  if (podatki.opis.trim().length < 20) napake.opis = 'Opis naj ima vsaj 20 znakov.';
  return napake;
}

// Obrazec za dodajanje in urejanje destinacije. Podatki se še ne shranjujejo.
function ObrazecDestinacije({ zacetni }) {
  // Pri urejanju obrazec napolnimo s podatki destinacije, sicer je prazen.
  const [podatki, setPodatki] = useState(zacetni ? zacetni : prazniPodatki);
  const [napake, setNapake] = useState({});
  const [poslano, setPoslano] = useState(false);

  function obSpremembi(dogodek) {
    const { name, value } = dogodek.target;
    setPodatki({ ...podatki, [name]: value });
  }

  function obOddaji(dogodek) {
    dogodek.preventDefault();
    const noveNapake = preveri(podatki);
    setNapake(noveNapake);
    setPoslano(Object.keys(noveNapake).length === 0);
  }

  return (
    <form className="obrazec" onSubmit={obOddaji} noValidate>
      {poslano && (
        <Obvestilo vrsta="uspeh">
          Podatki so pravilni. Shranjevanje bo delovalo po povezavi z bazo.
        </Obvestilo>
      )}
      {Object.keys(napake).length > 0 && (
        <Obvestilo vrsta="napaka">Obrazec vsebuje napake. Popravi označena polja.</Obvestilo>
      )}
      <div className="obrazec__vrstica">
        <VnosnoPolje id="naziv" oznaka="Naziv" vrednost={podatki.naziv} onChange={obSpremembi} napaka={napake.naziv} />
        <VnosnoPolje id="drzava" oznaka="Država" vrednost={podatki.drzava} onChange={obSpremembi} napaka={napake.drzava} />
      </div>
      <div className="obrazec__vrstica">
        <IzbirnoPolje
          id="kategorija"
          oznaka="Kategorija"
          prazna="Izberi kategorijo"
          moznosti={kategorije}
          vrednost={podatki.kategorija}
          onChange={obSpremembi}
          napaka={napake.kategorija}
        />
        <VnosnoPolje
          id="cenaNaNoc"
          oznaka="Cena nastanitve na noč (€)"
          tip="number"
          vrednost={podatki.cenaNaNoc}
          onChange={obSpremembi}
          napaka={napake.cenaNaNoc}
        />
      </div>
      <VnosnoPolje id="opis" oznaka="Opis" vrstice={4} vrednost={podatki.opis} onChange={obSpremembi} napaka={napake.opis} />
      <div className="obrazec__gumbi">
        <Gumb tip="submit">{zacetni ? 'Shrani spremembe' : 'Dodaj destinacijo'}</Gumb>
        <Gumb na="/destinacije" varianta="sekundarni">Prekliči</Gumb>
      </div>
    </form>
  );
}

export default ObrazecDestinacije;
