export function getNevizitate(destinatii) {
  return destinatii.filter(d => !d.vizitat);
}

export function totalZile(destinatii) {
  return destinatii.reduce((acc, d) => acc + (Number(d.zile) || 0), 0);
}

export function formatDestinatie(destinatie) {
  return `${destinatie.oras} (${destinatie.tara}) - ${destinatie.zile} zile`;
}