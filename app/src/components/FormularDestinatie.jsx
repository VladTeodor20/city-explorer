import { useState } from 'react'

const campuriInitiale = { oras: '', tara: '', zile: '' }

export default function FormularDestinatie({ onAdauga }) {
  const [campuri, setCampuri] = useState(campuriInitiale)
  const [eroare, setEroare] = useState('')
  const [seTrimite, setSeTrimite] = useState(false)

  function actualizeaza(event) {
    const { name, value } = event.target
    setCampuri((curent) => ({ ...curent, [name]: value }))
  }

  async function trimite(event) {
    event.preventDefault()
    const zile = Number(campuri.zile)
    if (!campuri.oras.trim() || !campuri.tara.trim() || !Number.isInteger(zile) || zile < 1 || zile > 30) {
      setEroare('Completează orașul, țara și un număr întreg de zile între 1 și 30.')
      return
    }

    setEroare('')
    setSeTrimite(true)
    try {
      await onAdauga({
        oras: campuri.oras.trim(),
        tara: campuri.tara.trim(),
        zile,
        vizitat: false,
      })
      setCampuri(campuriInitiale)
    } catch (error) {
      setEroare(error.message)
    } finally {
      setSeTrimite(false)
    }
  }

  return (
    <form className="formular" onSubmit={trimite}>
      <h2>Adaugă o destinație</h2>
      <div className="campuri">
        <label>
          Oraș
          <input name="oras" value={campuri.oras} onChange={actualizeaza} required />
        </label>
        <label>
          Țară
          <input name="tara" value={campuri.tara} onChange={actualizeaza} required />
        </label>
        <label>
          Zile
          <input
            name="zile"
            type="number"
            min="1"
            max="30"
            step="1"
            value={campuri.zile}
            onChange={actualizeaza}
            required
          />
        </label>
      </div>
      {eroare && <p className="error" role="alert">{eroare}</p>}
      <button type="submit" disabled={seTrimite}>
        {seTrimite ? 'Se adaugă…' : 'Adaugă destinația'}
      </button>
    </form>
  )
}
