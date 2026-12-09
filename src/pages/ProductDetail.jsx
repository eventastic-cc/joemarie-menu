import { useState } from 'react'
import { useParams, Navigate, useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar.jsx'
import Photo from '../components/Photo.jsx'
import { Star, Plus, Minus } from '../components/Icons.jsx'
import { getProduct, getCategory, money } from '../data.js'
import { useOrder } from '../OrderContext.jsx'

export default function ProductDetail() {
  const { productId } = useParams()
  const navigate = useNavigate()
  const { add } = useOrder()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const product = getProduct(productId)
  if (!product) return <Navigate to="/menu" replace />
  const category = getCategory(product.category)
  const stars = Math.round(product.rating || 5)

  const addToOrder = () => {
    add(product.id, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <main className="detail" style={{ '--accent': category.color }}>
      <div className="container detail__wrap">
        <TopBar title={category.name} />
        <div className="detail__grid">
          <div className="detail__art">
            <Photo src={product.image} emoji={product.emoji} alt={product.name} className="detail__img" />
          </div>

          <div className="detail__info">
            <div className="detail__namerow">
              <div>
                <h1>{product.name}</h1>
                <p className="muted">{product.description}</p>
              </div>
              <span className="price-flag">{money(product.price)}</span>
            </div>

            {product.rating && (
              <div className="stars">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} filled={i <= stars} />)}
                <span className="muted small">{product.reviews}</span>
              </div>
            )}

            <h2>About this product</h2>
            <p className="muted">{product.about}</p>

            <div className="qty">
              <button className="mini-btn mini-btn--ghost" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Less"><Minus /></button>
              <span>{qty}</span>
              <button className="mini-btn" onClick={() => setQty((q) => q + 1)} aria-label="More"><Plus /></button>
              <span className="muted small qty__sum">{money(product.price * qty)}</span>
            </div>

            <div className="detail__actions">
              <button className="pill-btn" onClick={addToOrder}>{added ? 'Added ✓' : 'Add to order'}</button>
              <button className="pill-btn pill-btn--ghost" onClick={() => { add(product.id, qty); navigate('/order') }}>Buy Now</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
