import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import Photo from '../components/Photo.jsx'
import { Plus, Minus, Cart, Check, Trash } from '../components/Icons.jsx'
import { useOrder } from '../OrderContext.jsx'
import { CURRENCY, amount, money } from '../data.js'

export default function Order() {
  const navigate = useNavigate()
  const { lines, count, total, add, remove, clear } = useOrder()
  const [placed, setPlaced] = useState(null) // { number, total, count }

  const place = () => {
    setPlaced({ number: Math.floor(1000 + Math.random() * 9000), total, count })
  }
  const done = () => {
    clear()
    setPlaced(null)
    navigate('/menu')
  }

  return (
    <>
      <main className="screen page cart">
        <TopBar cart={false}>
          {lines.length > 0 && (
            <button className="text-btn" onClick={clear}><Trash /> Clear</button>
          )}
        </TopBar>
        <h1 className="page__title">Shopping cart</h1>
        <p className="page__sub">A total of {count} piece{count === 1 ? '' : 's'}</p>

        {lines.length === 0 ? (
          <div className="empty rise">
            <span className="empty__icon"><Cart size={34} /></span>
            <h2>Your cart is empty</h2>
            <p>Pick something sweet from the menu.</p>
            <Link to="/menu" className="pill">Browse the menu</Link>
          </div>
        ) : (
          <div className="rows">
            {lines.map(({ product: p, qty }, i) => (
              <div key={p.id} className="row row--cart rise" style={{ '--i': i }}>
                <Link to={`/product/${p.id}`} className="thumb thumb--lg">
                  <Photo src={p.image} emoji={p.emoji} alt={p.name} />
                </Link>
                <Link to={`/product/${p.id}`} className="row__text">
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <span className="row__pink">{CURRENCY} {amount(p.price)}</span>
                </Link>
                <div className="vstepper">
                  <button onClick={() => add(p.id)} aria-label={`One more ${p.name}`}><Plus size={14} /></button>
                  <strong>{qty}</strong>
                  <button onClick={() => remove(p.id)} aria-label={`One less ${p.name}`}><Minus size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {lines.length > 0 && (
        <div className="checkout fixed-bar">
          <button className="checkout__btn" onClick={place}>
            <span className="checkout__total">
              <small>Total</small>
              <span><sup>{CURRENCY}</sup>{amount(total)}</span>
            </span>
            <span className="checkout__next">Next</span>
          </button>
        </div>
      )}
      <BottomNav />

      {placed && (
        <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="placed-title">
          <div className="modal">
            <span className="modal__check"><Check size={34} /></span>
            <h2 id="placed-title">Order ready to send</h2>
            <p>Show this screen at the counter.</p>
            <div className="modal__number">#{placed.number}</div>
            <p className="modal__meta">{placed.count} piece{placed.count === 1 ? '' : 's'} · {money(placed.total)}</p>
            <button className="pill pill--grow" onClick={done}>Done</button>
            <button className="text-btn text-btn--center" onClick={() => setPlaced(null)}>Back to cart</button>
          </div>
        </div>
      )}
    </>
  )
}
