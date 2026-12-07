export default function ListaDestinatii({ destinatii, onToggle }) {
  if (destinatii.length === 0) {
    return <p className="info">Nu există destinații pentru acest filtru.</p>
  }

  return (
    <section className="lista-destinatii" aria-label="Destinații">
      {destinatii.map((destinatie) => (
        <article className={`card${destinatie.vizitat ? ' vizitat' : ''}`} key={destinatie.id}>
          <div>
            <p className="tara">{destinatie.tara}</p>
            <h2>{destinatie.oras}</h2>
            <p>{destinatie.zile} zile</p>
          </div>
          <button type="button" onClick={() => onToggle(destinatie.id)}>
            {destinatie.vizitat ? 'Vizitat' : 'Marchează vizitat'}
          </button>
        </article>
      ))}
    </section>
  )
}
