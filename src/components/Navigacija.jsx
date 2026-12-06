import { NavLink } from 'react-router';

const povezave = [
  { pot: '/', naziv: 'Domov' },
  { pot: '/destinacije', naziv: 'Destinacije' },
  { pot: '/destinacije/nova', naziv: 'Dodaj' },
  { pot: '/prijava', naziv: 'Prijava' },
];

function Navigacija({ odprta, onIzbira }) {
  return (
    <nav className={odprta ? 'navigacija navigacija--odprta' : 'navigacija'} aria-label="Glavna navigacija">
      <ul>
        {povezave.map((povezava) => (
          <li key={povezava.pot}>
            <NavLink to={povezava.pot} end className="navigacija__povezava" onClick={onIzbira}>
              {povezava.naziv}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigacija;
