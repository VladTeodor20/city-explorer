export default function Cautare({ filtru, setFiltru }) {
  return (
    <label className="cautare">
      <span>Caută destinație</span>
      <input
        type="search"
        placeholder="Filtrează după oraș"
        value={filtru}
        onChange={(event) => setFiltru(event.target.value)}
      />
    </label>
  )
}
