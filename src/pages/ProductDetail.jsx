import { useEffect, useState } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import TopBar from '../components/TopBar.jsx'
import { DetailSkeleton } from '../components/Skeleton.jsx'
import useImagesReady from '../components/useImagesReady.js'
import Photo from '../components/Photo.jsx'
import Price from '../components/Price.jsx'
import { Star, Heart, Share, Size, Sparkle, Leaf } from '../components/Icons.jsx'
import { getProduct, getCategory } from '../data.js'
import { useSaved } from '../SavedContext.jsx'

export default function ProductDetail() {
  const { productId } = useParams()
  const { isFav, toggleFav } = useSaved()
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 1800)
    return () => clearTimeout(t)
  }, [toast])

  const product = getProduct(productId)
  const ready = useImagesReady([product?.image])
  if (!product) return <Navigate to="/menu" replace />
  const category = getCategory(product.category)
  const stars = Math.round(product.rating || 5)
  const fav = isFav(product.id)

  const chips = [
    { icon: <Size />, label: product.serves ? `Serves ${product.serves}` : category.unit ? '1 scoop' : '1 piece' },
    { icon: <Sparkle />, label: product.rating ? `${product.rating} rated` : 'House made' },
    { icon: <Leaf />, label: category.name },
  ]

  const save = () => {
    toggleFav(product.id)
    setToast(fav ? 'Removed from saved' : 'Saved to favourites')
  }

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: `${product.name} · JoeMarie`, url })
      else { await navigator.clipboard.writeText(url); setToast('Link copied') }
    } catch { /* closed the share sheet */ }
  }

  return (
    <>
      <main className="detail" key={product.id}>
        {!ready ? <DetailSkeleton /> : (<>
        <section className="hero">
          <div className="hero__bg">
            <span className="ring ring--a" />
            <span className="ring ring--b" />
          </div>
          <TopBar light />
          <div className="hero__text">
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <Price value={product.price} className="hero__price" />
            {category.unit && <span className="hero__unit">{category.unit}</span>}
          </div>
          <div className="hero__art">
            <Photo src={product.image} emoji={product.emoji} alt={product.name} className="hero__img" />
          </div>
        </section>

        <section className="sheet">
          <h2>Particulars</h2>
          <p className="sheet__text">{product.about || `${product.description}. ${category.tagline}.`}</p>

          <div className="stars" aria-label={`Rated ${product.rating || 5} out of 5`}>
            {[1, 2, 3, 4, 5].map((i) => <Star key={i} filled={i <= stars} />)}
            {product.reviews && <span>{product.reviews} reviews</span>}
          </div>

          <div className="chips">
            {chips.map((c) => (
              <div key={c.label} className="chip">{c.icon}<span>{c.label}</span></div>
            ))}
          </div>

          <h2>Service</h2>
          <p className="sheet__text">
            Made fresh at JoeMarie. Ask our team at the counter and we’ll prepare it for you.
          </p>
        </section>
        </>)}
      </main>

      <footer className="actionbar fixed-bar">
        <button className="square-btn" onClick={share} aria-label="Share"><Share /></button>
        <button className={`pill pill--grow ${fav ? 'is-done' : ''}`} onClick={save} aria-pressed={fav}>
          <Heart filled={fav} size={20} /> {fav ? 'Saved' : 'Save to favourites'}
        </button>
      </footer>

      {toast && (
        <p className="toast" role="status">{toast}</p>
      )}
    </>
  )
}
