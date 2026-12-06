// Vnosno polje z oznako in prostorom za sporočilo o napaki.
// Če dobi lastnost "vrstice", se izriše kot večvrstično polje (textarea).
function VnosnoPolje({ id, oznaka, tip = 'text', vrednost, onChange, napaka, placeholder, vrstice }) {
  return (
    <div className="polje">
      <label htmlFor={id}>{oznaka}</label>
      {vrstice ? (
        <textarea id={id} name={id} rows={vrstice} value={vrednost} onChange={onChange} placeholder={placeholder} />
      ) : (
        <input id={id} name={id} type={tip} value={vrednost} onChange={onChange} placeholder={placeholder} />
      )}
      <p className="polje__napaka">{napaka}</p>
    </div>
  );
}

export default VnosnoPolje;
