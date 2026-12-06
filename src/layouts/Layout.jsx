import { Outlet } from 'react-router';
import Glava from '../components/Glava';
import Noga from '../components/Noga';

// Skupna postavitev vseh strani: glava, vsebina trenutne strani (Outlet) in noga.
function Layout() {
  return (
    <div className="postavitev">
      <a href="#vsebina" className="preskoci">Preskoči na vsebino</a>
      <Glava />
      <main id="vsebina" className="vsebina">
        <Outlet />
      </main>
      <Noga />
    </div>
  );
}

export default Layout;
