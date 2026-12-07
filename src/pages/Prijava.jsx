import { useState } from 'react';
import { Link } from 'react-router';
import Gumb from '../components/Gumb';
import Kartica from '../components/Kartica';
import Obvestilo from '../components/Obvestilo';
import VnosnoPolje from '../components/VnosnoPolje';

function Prijava() {
  const [podatki, setPodatki] = useState({ email: '', geslo: '' });
  const [napake, setNapake] = useState({});
  const [poslano, setPoslano] = useState(false);

  function obSpremembi(dogodek) {
    setPodatki({ ...podatki, [dogodek.target.name]: dogodek.target.value });
  }

  function obOddaji(dogodek) {
    dogodek.preventDefault();
    const noveNapake = {};
    if (!podatki.email.includes('@')) noveNapake.email = 'Vpiši veljaven e-naslov.';
    if (!podatki.geslo) noveNapake.geslo = 'Vpiši geslo.';
    setNapake(noveNapake);
    setPoslano(Object.keys(noveNapake).length === 0);
  }

  return (
    <section className="ozka">
      <Kartica>
        <h1>Prijava</h1>
        <form className="obrazec" onSubmit={obOddaji} noValidate>
          {poslano && <Obvestilo vrsta="info">Prijava bo delovala po povezavi z bazo.</Obvestilo>}
          <VnosnoPolje id="email" oznaka="E-naslov" tip="email" vrednost={podatki.email} onChange={obSpremembi} napaka={napake.email} />
          <VnosnoPolje id="geslo" oznaka="Geslo" tip="password" vrednost={podatki.geslo} onChange={obSpremembi} napaka={napake.geslo} />
          <Gumb tip="submit">Prijava</Gumb>
        </form>
        <p className="obrazec__dno">
          Še nimaš računa? <Link to="/registracija">Registriraj se</Link>
        </p>
      </Kartica>
    </section>
  );
}

export default Prijava;
