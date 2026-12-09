import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Photo from './Photo.jsx'
import Price from './Price.jsx'
import { ArrowRight } from './Icons.jsx'

// How long each item stays on the "Today's pick" card (milliseconds)
const SLIDE_TIME = 4000

export default function Special({ items }) {
  const [i, setI] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setI((n) => (n + 1) % items.length), SLIDE_TIME)
    return () => clearTimeout(t)
  }, [i, items.length])

  const p = items[i]
  return (
    <section className="special" style={{ '--slide': `${SLIDE_TIME}ms` }}>
      <Link to={`/product/${p.id}`} className="special__card" aria-label={`Today's pick: ${p.name}`}>
        <div className="special__text" key={p.id}>
          <span className="special__tag script">Today’s pick</span>
          <h2>{p.name}</h2>
          <Price value={p.price} className="special__price" />
          <span className="special__cta">See details <ArrowRight size={15} /></span>
        </div>
        <div className="special__art" key={`art-${p.id}`}>
          <Photo src={p.image} emoji={p.emoji} alt={p.name} />
        </div>
      </Link>
      <div className="special__dots">
        {items.map((x, n) => (
          <button
            key={x.id}
            className={n === i ? 'is-on' : ''}
            onClick={() => setI(n)}
            aria-label={`Show ${x.name}`}
          >
            {n === i && <span key={i} />}
          </button>
        ))}
      </div>
    </section>
  )
}
