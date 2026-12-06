// Okvir za sporočila uporabniku. Vrsta je "uspeh", "napaka" ali "info".
function Obvestilo({ children, vrsta = 'info' }) {
  return <div className={`obvestilo obvestilo--${vrsta}`}>{children}</div>;
}

export default Obvestilo;
