import { Link } from 'react-router-dom'
import TopBar from '../../components/TopBar.jsx'
import Photo from '../../components/Photo.jsx'
import { Plus, Minus, ArrowRight } from '../../components/Icons.jsx'
import { useOrder } from '../../OrderContext.jsx'
import { money } from '../../data.js'

export default function IceCreamBuilder({ category, items }) {
  const { items: order, add, remove } = useOrder()
  const chosen = items.filter((p) => order[p.id])
  const total = chosen.reduce((n, p) => n + p.price * order[p.id], 0)

  return (
    <main className="builder">
      <div className="container">
        <TopBar />
        <h1 className="builder__title">Choose your<br />flavour!</h1>
        <div className="row-head">
          <h2 className="section-title">Top Flavours</h2>
          <span className="muted small">{category.tagline}</span>
        </div>

        <div className="flavours">
          {items.map((p) => (
            <article key={p.id} className="flavour" style={{ '--tint': p.tint }}>
              <Photo src={p.image} emoji={p.emoji} alt={p.name} className="flavour__img" />
              <h3>{p.name}</h3>
              <p className="flavour__desc">{p.description}</p>
              <span className="flavour__price">{money(p.price)} <small>/ scoop</small></span>
              <div className="flavour__actions">
                {order[p.id] > 0 && (
                  <>
                    <button className="mini-btn mini-btn--ghost" onClick={() => remove(p.id)} aria-label={`Remove ${p.name}`}><Minus /></button>
                    <span className="flavour__qty">{order[p.id]}</span>
                  </>
                )}
                <button className="mini-btn" onClick={() => add(p.id)} aria-label={`Add ${p.name}`}><Plus /></button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <section className="choice">
        <div className="choice__handle" />
        <div className="choice__inner container">
          <div className="choice__text">
            <h2>Your Choice</h2>
            {chosen.length === 0 ? (
              <p className="muted">Tap + to add scoops to your cone.</p>
            ) : (
              <ul>
                {chosen.map((p) => (
                  <li key={p.id}>{order[p.id]} x {p.name}</li>
                ))}
              </ul>
            )}
            <p className="choice__total"><strong>Total</strong> | {money(total)}</p>
            <Link to="/order" className={`round-btn ${chosen.length ? '' : 'round-btn--disabled'}`} aria-label="Continue to order">
              <ArrowRight />
            </Link>
          </div>
          <Photo src="icecream-cone.jpg" emoji="🍨" alt="Ice cream cone" className="choice__img" />
        </div>
      </section>
    </main>
  )
}
