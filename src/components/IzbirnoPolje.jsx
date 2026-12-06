// Spustni seznam z oznako; možnosti prejme prek props.
function IzbirnoPolje({ id, oznaka, vrednost, onChange, moznosti, prazna, napaka }) {
  return (
    <div className="polje">
      <label htmlFor={id}>{oznaka}</label>
      <select id={id} name={id} value={vrednost} onChange={onChange}>
        <option value="">{prazna}</option>
        {moznosti.map((moznost) => (
          <option key={moznost} value={moznost}>
            {moznost}
          </option>
        ))}
      </select>
      <p className="polje__napaka">{napaka}</p>
    </div>
  );
}

export default IzbirnoPolje;
