import { pool } from './db.js'

try {
  const [randuri] = await pool.query(
    'SELECT id, oras, zile, vizitat FROM destinatii WHERE id = 1',
  )
  const [agregate] = await pool.query(
    'SELECT COUNT(*) AS cate, SUM(zile) AS total, AVG(zile) AS medie FROM destinatii',
  )

  function arata(obiect) {
    for (const [cheie, valoare] of Object.entries(obiect)) {
      console.log(cheie.padEnd(8), JSON.stringify(valoare).padEnd(14), typeof valoare)
    }
  }

  console.log('--- un rând din tabelă')
  arata(randuri[0])
  console.log('--- funcții de agregare')
  arata(agregate[0])
} finally {
  await pool.end()
}
