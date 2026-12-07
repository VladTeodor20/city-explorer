export const getOrase = (list) => list.map((d) => d.oras)

export const getNevizitate = (list) => list.filter((d) => !d.vizitat)

export const totalZile = (list) => list.reduce((total, d) => total + d.zile, 0)

export const formatDestinatie = (destinatie) =>
  `${destinatie.oras} (${destinatie.tara}) - ${destinatie.zile} zile`

export const numarPeTara = (list) =>
  list.reduce((total, d) => {
    total[d.tara] = (total[d.tara] || 0) + 1
    return total
  }, {})

export const sortDupaZile = (list) =>
  [...list].sort((a, b) => b.zile - a.zile)

export const marcheazaVizitat = (list, id) =>
  list.map((d) => (d.id === id ? { ...d, vizitat: !d.vizitat } : d))

export const adaugaDestinatie = (list, destinatie) => [...list, destinatie]

export const stergeDestinatie = (list, id) =>
  list.filter((d) => d.id !== id)

export const nr = (n, cuvant) =>
  (n % 100 >= 20 ? `${n} de ${cuvant}` : `${n} ${cuvant}`)