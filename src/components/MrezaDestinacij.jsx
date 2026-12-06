import KarticaDestinacije from './KarticaDestinacije';

function MrezaDestinacij({ destinacije }) {
  if (destinacije.length === 0) {
    return <p className="prazno">Nobena destinacija ne ustreza iskanju.</p>;
  }

  return (
    <ul className="mreza">
      {destinacije.map((destinacija) => (
        <li key={destinacija.id}>
          <KarticaDestinacije destinacija={destinacija} />
        </li>
      ))}
    </ul>
  );
}

export default MrezaDestinacij;
