import IzbirnoPolje from './IzbirnoPolje';
import VnosnoPolje from './VnosnoPolje';
import { kategorije } from '../data/destinacije';

function FiltriDestinacij({ iskanje, kategorija, onIskanje, onKategorija }) {
  return (
    <form className="filtri" role="search" onSubmit={(dogodek) => dogodek.preventDefault()}>
      <VnosnoPolje
        id="iskanje"
        oznaka="Iskanje"
        tip="search"
        placeholder="Npr. Piran ali Hrvaška"
        vrednost={iskanje}
        onChange={(dogodek) => onIskanje(dogodek.target.value)}
      />
      <IzbirnoPolje
        id="kategorija"
        oznaka="Kategorija"
        prazna="Vse kategorije"
        moznosti={kategorije}
        vrednost={kategorija}
        onChange={(dogodek) => onKategorija(dogodek.target.value)}
      />
    </form>
  );
}

export default FiltriDestinacij;
