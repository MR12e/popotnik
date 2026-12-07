import { useParams } from 'react-router';
import Gumb from '../components/Gumb';
import ObrazecDestinacije from '../components/ObrazecDestinacije';
import { poisciDestinacijo } from '../data/destinacije';

function UrediDestinacijo() {
  const { id } = useParams();
  const destinacija = poisciDestinacijo(id);

  if (!destinacija) {
    return (
      <section className="sredinsko">
        <h1>Destinacije ni bilo mogoče najti</h1>
        <Gumb na="/destinacije">Nazaj na destinacije</Gumb>
      </section>
    );
  }

  return (
    <section className="ozka">
      <h1>Uredi: {destinacija.naziv}</h1>
      <ObrazecDestinacije zacetni={destinacija} />
    </section>
  );
}

export default UrediDestinacijo;
