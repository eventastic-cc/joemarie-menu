import { Link } from 'react-router-dom'
import TopBar from '../components/TopBar.jsx'
import Photo from '../components/Photo.jsx'
import { Plus, Minus } from '../components/Icons.jsx'
import { useOrder } from '../OrderContext.jsx'
import { money } from '../data.js'

export default function Order() {
  const { lines, total, add, remove, clear } = useOrder()
  return (
    <main className="order">
      <div className="container">
        <TopBar title="Your Order" />
        {lines.length === 0 ? (
          <div className="empty">
            <span className="empty__emoji">🧁</span>
            <h2>Your order is empty</h2>
            <p className="muted">Pick something sweet from the menu.</p>
            <Link to="/menu" className="pill-btn">Browse the menu</Link>
          </div>
        ) : (
          <>
            <div className="list">
              {lines.map(({ product: p, qty }) => (
                <div key={p.id} className="list-card list-card--order">
                  <Photo src={p.image} emoji={p.emoji} alt={p.name} className="list-card__img" />
                  <div className="grow">
                    <h3>{p.name}</h3>
                    <span className="price">{money(p.price * qty)}</span>
                  </div>
                  <div className="qty qty--compact">
                    <button className="mini-btn mini-btn--ghost" onClick={() => remove(p.id)} aria-label="Less"><Minus /></button>
                    <span>{qty}</span>
                    <button className="mini-btn" onClick={() => add(p.id)} aria-label="More"><Plus /></button>
                  </div>
                </div>
              ))}
            </div>
            <div className="order__summary">
              <p className="choice__total"><strong>Total</strong> | {money(total)}</p>
              <div className="detail__actions">
                <button className="pill-btn pill-btn--ghost" onClick={clear}>Clear</button>
                <button className="pill-btn" onClick={() => alert('Thank you! Please show this order at the counter.')}>Place Order</button>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  )
}
