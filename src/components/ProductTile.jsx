import { Link } from 'react-router-dom'
import Photo from './Photo.jsx'
import { CURRENCY, amount } from '../data.js'

// Pink rounded tile with the photo and the name on it.
export default function ProductTile({ product: p, index = 0, showPrice = false, className = '' }) {
  return (
    <Link to={`/product/${p.id}`} className={`tile rise ${className}`} style={{ '--i': index }}>
      <Photo src={p.image} emoji={p.emoji} alt={p.name} className="tile__img" />
      <span className="tile__label">
        <span className="tile__name">{p.name}</span>
        {showPrice && <span className="tile__price">{CURRENCY}{amount(p.price)}</span>}
      </span>
    </Link>
  )
}
