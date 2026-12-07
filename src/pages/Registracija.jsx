import { useState } from 'react';
import { Link } from 'react-router';
import Gumb from '../components/Gumb';
import Kartica from '../components/Kartica';
import Obvestilo from '../components/Obvestilo';
import VnosnoPolje from '../components/VnosnoPolje';

const prazniPodatki = { ime: '', email: '', geslo: '', ponoviGeslo: '' };

function Registracija() {
  const [podatki, setPodatki] = useState(prazniPodatki);
  const [napake, setNapake] = useState({});
  const [poslano, setPoslano] = useState(false);

  function obSpremembi(dogodek) {
    setPodatki({ ...podatki, [dogodek.target.name]: dogodek.target.value });
  }

  function obOddaji(dogodek) {
    dogodek.preventDefault();
    const noveNapake = {};
    if (!podatki.ime.trim()) noveNapake.ime = 'Vpiši ime.';
    if (!podatki.email.includes('@')) noveNapake.email = 'Vpiši veljaven e-naslov.';
    if (podatki.geslo.length < 8) noveNapake.geslo = 'Geslo naj ima vsaj 8 znakov.';
    if (podatki.ponoviGeslo !== podatki.geslo) noveNapake.ponoviGeslo = 'Gesli se ne ujemata.';
    setNapake(noveNapake);
    setPoslano(Object.keys(noveNapake).length === 0);
  }

  return (
    <section className="ozka">
      <Kartica>
        <h1>Registracija</h1>
        <form className="obrazec" onSubmit={obOddaji} noValidate>
          {poslano && <Obvestilo vrsta="info">Registracija bo delovala po povezavi z bazo.</Obvestilo>}
          <VnosnoPolje id="ime" oznaka="Ime" vrednost={podatki.ime} onChange={obSpremembi} napaka={napake.ime} />
          <VnosnoPolje id="email" oznaka="E-naslov" tip="email" vrednost={podatki.email} onChange={obSpremembi} napaka={napake.email} />
          <VnosnoPolje id="geslo" oznaka="Geslo" tip="password" vrednost={podatki.geslo} onChange={obSpremembi} napaka={napake.geslo} />
          <VnosnoPolje id="ponoviGeslo" oznaka="Ponovi geslo" tip="password" vrednost={podatki.ponoviGeslo} onChange={obSpremembi} napaka={napake.ponoviGeslo} />
          <Gumb tip="submit">Ustvari račun</Gumb>
        </form>
        <p className="obrazec__dno">
          Že imaš račun? <Link to="/prijava">Prijavi se</Link>
        </p>
      </Kartica>
    </section>
  );
}

export default Registracija;
