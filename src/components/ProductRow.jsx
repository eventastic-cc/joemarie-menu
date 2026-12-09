import { Link } from 'react-router-dom'
import Photo from './Photo.jsx'
import Price from './Price.jsx'
import useReveal from './useReveal.js'

export default function ProductRow({ product: p, index = 0 }) {
  const [ref, shown] = useReveal()
  return (
    <Link ref={ref} to={`/product/${p.id}`} className={`row reveal ${shown ? 'is-in' : ''}`} style={{ '--i': index }}>
      <div className="thumb">
        <Photo src={p.image} emoji={p.emoji} alt={p.name} />
      </div>
      <div className="row__text">
        <h3>{p.name}</h3>
        <p>{p.description}</p>
      </div>
      <Price value={p.price} className="row__price" />
    </Link>
  )
}
