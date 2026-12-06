import { Link } from 'react-router';

const leto = new Date().getFullYear();

function Noga() {
  return (
    <footer className="noga">
      <div className="noga__notranjost">
        <p>© {leto} Popotnik · Mark Repnik</p>
        <ul className="noga__povezave">
          <li><Link to="/destinacije">Destinacije</Link></li>
          <li><Link to="/registracija">Registracija</Link></li>
        </ul>
      </div>
    </footer>
  );
}

export default Noga;
