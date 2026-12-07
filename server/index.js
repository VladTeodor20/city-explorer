import express from 'express'
import cors from 'cors'
import { pool } from './db.js'
import { jurnal } from './jurnal.js'
import statistici from './rute/statistici.js'
import ruteJurnal from './rute/jurnal.js'

const app = express()
const port = Number(process.env.PORT ?? 3000)

app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`)
  next()
})
if (process.env.JSON_ENABLED !== 'false') {
  app.use(express.json())
}
app.use(jurnal)

if (process.env.CORS_ENABLED !== 'false') {
  app.use(cors())
}

function destinatieDinRand(rand) {
  return {
    ...rand,
    id: String(rand.id),
    vizitat: Boolean(rand.vizitat),
  }
}

app.get('/api/orase', async (req, res) => {
  const [randuri] = await pool.query(
    'SELECT id, oras, tara, pret FROM orase ORDER BY id',
  )
  res.json(randuri)
})

app.get('/api/destinatii/caut', async (req, res) => {
  const oras = req.query.oras
  if (typeof oras !== 'string' || oras.length === 0) {
    return res.status(400).json({ eroare: 'Orașul este obligatoriu.' })
  }

  const [randuri] = await pool.query(
    'SELECT id, oras, tara, zile, vizitat FROM destinatii WHERE oras = ?',
    [oras],
  )
  res.json(randuri.map(destinatieDinRand))
})

app.get('/api/destinatii', async (req, res) => {
  const [randuri] = await pool.query(
    'SELECT id, oras, tara, zile, vizitat FROM destinatii ORDER BY id',
  )
  res.json(randuri.map(destinatieDinRand))
})

app.post('/api/destinatii', async (req, res) => {
  const { oras, tara, zile } = req.body ?? {}

  if (
    typeof oras !== 'string' ||
    oras.trim() === '' ||
    typeof tara !== 'string' ||
    tara.trim() === '' ||
    !Number.isInteger(zile) ||
    zile < 1 ||
    zile > 30
  ) {
    return res.status(400).json({ eroare: 'Date invalide.' })
  }

  const orasCurat = oras.trim()
  const taraCurata = tara.trim()
  const [rezultat] = await pool.query(
    'INSERT INTO destinatii (oras, tara, zile, vizitat) VALUES (?, ?, ?, FALSE)',
    [orasCurat, taraCurata, zile],
  )

  res.status(201).json({
    id: String(rezultat.insertId),
    oras: orasCurat,
    tara: taraCurata,
    zile,
    vizitat: false,
  })
})

app.patch('/api/destinatii/:id', async (req, res) => {
  const { id } = req.params
  const { vizitat } = req.body ?? {}

  if (!/^\d+$/.test(id) || typeof vizitat !== 'boolean') {
    return res.status(400).json({ eroare: 'Date invalide.' })
  }

  const [rezultat] = await pool.query(
    'UPDATE destinatii SET vizitat = ? WHERE id = ?',
    [vizitat, id],
  )

  if (rezultat.affectedRows === 0) {
    const [existente] = await pool.query(
      'SELECT id, oras, tara, zile, vizitat FROM destinatii WHERE id = ?',
      [id],
    )
    if (existente.length === 0) {
      return res.status(404).json({ eroare: 'Destinația nu există.' })
    }
  }

  const [randuri] = await pool.query(
    'SELECT id, oras, tara, zile, vizitat FROM destinatii WHERE id = ?',
    [id],
  )
  res.json(destinatieDinRand(randuri[0]))
})

app.all('/api/ecou/:id', (req, res) => {
  res.json({
    params: req.params,
    query: req.query,
    body: req.body,
  })
})

app.use('/api/statistici', statistici)
app.use('/api/jurnal', ruteJurnal)

app.use((error, req, res, next) => {
  console.error(error)
  if (res.headersSent) {
    return next(error)
  }
  const status = Number.isInteger(error.status) && error.status >= 400 && error.status < 500
    ? error.status
    : 500
  const eroare = status === 500
    ? 'Eroare internă a serverului.'
    : 'Cerere invalidă.'
  res.status(status).json({ eroare })
})

const server = app.listen(port, () => {
  console.log(`API pornit pe http://localhost:${port}`)
})

async function inchideServerul() {
  server.close(async () => {
    await pool.end()
    process.exit(0)
  })
}

process.on('SIGINT', inchideServerul)
process.on('SIGTERM', inchideServerul)
