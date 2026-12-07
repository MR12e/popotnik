import Gumb from '../components/Gumb';

function NiNajdeno() {
  return (
    <section className="sredinsko">
      <p className="koda-napake" aria-hidden="true">404</p>
      <h1>Strani ni mogoče najti</h1>
      <p>Naslov, ki si ga odprl, ne obstaja ali je bil premaknjen.</p>
      <Gumb na="/">Na domačo stran</Gumb>
    </section>
  );
}

export default NiNajdeno;
