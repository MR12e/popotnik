import { useState } from 'react';
import FiltriDestinacij from '../components/FiltriDestinacij';
import Gumb from '../components/Gumb';
import MrezaDestinacij from '../components/MrezaDestinacij';
import { destinacije } from '../data/destinacije';

function Destinacije() {
  const [iskanje, setIskanje] = useState('');
  const [kategorija, setKategorija] = useState('');

  const iskaniNiz = iskanje.trim().toLowerCase();
  const filtrirane = destinacije.filter((destinacija) => {
    const ustrezaIskanju =
      destinacija.naziv.toLowerCase().includes(iskaniNiz) ||
      destinacija.drzava.toLowerCase().includes(iskaniNiz);
    const ustrezaKategoriji = !kategorija || destinacija.kategorija === kategorija;
    return ustrezaIskanju && ustrezaKategoriji;
  });

  return (
    <>
      <div className="glava-strani">
        <div>
          <h1>Destinacije</h1>
          <p>Najdenih destinacij: {filtrirane.length}</p>
        </div>
        <Gumb na="/destinacije/nova">+ Dodaj destinacijo</Gumb>
      </div>
      <FiltriDestinacij
        iskanje={iskanje}
        kategorija={kategorija}
        onIskanje={setIskanje}
        onKategorija={setKategorija}
      />
      <MrezaDestinacij destinacije={filtrirane} />
    </>
  );
}

export default Destinacije;
