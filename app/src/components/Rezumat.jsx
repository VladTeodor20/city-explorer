export default function Rezumat({ total, nevizitate, zile }) {
  return (
    <section className="rezumat-box" aria-label="Rezumatul destinațiilor">
      <strong>{total} destinații</strong>
      <span>{nevizitate} nevizitate</span>
      <span>{zile} zile în total</span>
    </section>
  )
}
