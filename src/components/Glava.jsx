import { useState } from 'react';
import { Link } from 'react-router';
import Navigacija from './Navigacija';

function Glava() {
  const [menijOdprt, setMenijOdprt] = useState(false);

  return (
    <header className="glava">
      <div className="glava__notranjost">
        <Link to="/" className="logotip" onClick={() => setMenijOdprt(false)}>
          <img src="/favicon.svg" alt="" width="32" height="32" />
          Popotnik
        </Link>
        <button
          type="button"
          className="hamburger"
          aria-label="Meni"
          aria-expanded={menijOdprt}
          onClick={() => setMenijOdprt(!menijOdprt)}
        >
          <span className="hamburger__crta" />
          <span className="hamburger__crta" />
          <span className="hamburger__crta" />
        </button>
        <Navigacija odprta={menijOdprt} onIzbira={() => setMenijOdprt(false)} />
      </div>
    </header>
  );
}

export default Glava;
