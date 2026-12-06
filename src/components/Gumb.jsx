import { Link } from 'react-router';

// Ponovno uporabni gumb. Če dobi lastnost "na", se izriše kot povezava.
function Gumb({ children, na, varianta = 'primarni', tip = 'button', onClick }) {
  const razred = `gumb gumb--${varianta}`;

  if (na) {
    return (
      <Link to={na} className={razred}>
        {children}
      </Link>
    );
  }

  return (
    <button type={tip} className={razred} onClick={onClick}>
      {children}
    </button>
  );
}

export default Gumb;
