import { useEffect, useState } from 'react'
import { getStatistici } from '../api/statistici.js'

export default function PanouStatistici() {
  const [prag, setPrag] = useState('3')
  const [tara, setTara] = useState('')
  const [statistici, setStatistici] = useState(null)
  const [eroare, setEroare] = useState('')
  const [seIncarca, setSeIncarca] = useState(true)

  async function incarca(pragulCurent = prag, taraCurenta = tara) {
    setSeIncarca(true)
    setEroare('')
    try {
      setStatistici(await getStatistici(pragulCurent, taraCurenta))
    } catch (error) {
      setEroare(error.message)
    } finally {
      setSeIncarca(false)
    }
  }

  useEffect(() => {
    let active = true
    getStatistici('3', '')
      .then((date) => {
        if (active) setStatistici(date)
      })
      .catch((error) => {
        if (active) setEroare(error.message)
      })
      .finally(() => {
        if (active) setSeIncarca(false)
      })

    return () => {
      active = false
    }
  }, [])

  function trimite(event) {
    event.preventDefault()
    incarca()
  }

  return (
    <section className="panou-statistici">
      <div className="panou-titlu">
        <div>
          <p className="eticheta">Calculat în MariaDB</p>
          <h2>Statistici de călătorie</h2>
        </div>
        <form className="filtre-statistici" onSubmit={trimite}>
          <label>
            Minim zile
            <input
              type="number"
              min="1"
              value={prag}
              onChange={(event) => setPrag(event.target.value)}
            />
          </label>
          <label>
            Țară
            <select value={tara} onChange={(event) => setTara(event.target.value)}>
              <option value="">Toate țările</option>
              <option value="Portugalia">Portugalia</option>
              <option value="România">România</option>
              <option value="Japonia">Japonia</option>
            </select>
          </label>
          <button type="submit">Aplică</button>
        </form>
      </div>
      {eroare && <p className="error" role="alert">{eroare}</p>}
      {seIncarca && <p className="info">Se încarcă statisticile…</p>}
      {!seIncarca && statistici && (
        <div className="valori-statistici">
          <p><strong>{statistici.destinatii}</strong><span>destinații</span></p>
          <p><strong>{statistici.zile}</strong><span>zile</span></p>
          <p><strong>{statistici.medie}</strong><span>medie zile / destinație</span></p>
        </div>
      )}
    </section>
  )
}
