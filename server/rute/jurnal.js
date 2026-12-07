import { Router } from 'express'
import { pool } from '../db.js'

const router = Router()

router.get('/raport', async (req, res) => {
  const metoda = req.query.metoda

  if (metoda !== undefined && typeof metoda !== 'string') {
    return res.status(400).json({ eroare: 'Filtru de metodă invalid.' })
  }

  let sql = `SELECT metoda, cale, COUNT(*) AS cereri,
                    ROUND(AVG(durata_ms), 1) AS medie_ms
               FROM jurnal`
  const valori = []

  if (metoda !== undefined) {
    sql += ' WHERE metoda = ?'
    valori.push(metoda)
  }

  sql += ' GROUP BY metoda, cale ORDER BY cereri DESC LIMIT 10'
  const [randuri] = await pool.query(sql, valori)

  res.json(randuri.map((rand) => ({
    ...rand,
    cereri: Number(rand.cereri),
    medie_ms: Number(rand.medie_ms),
  })))
})

export default router
