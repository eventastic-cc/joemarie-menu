import { Link } from 'react-router-dom'
import TopBar from '../../components/TopBar.jsx'
import Photo from '../../components/Photo.jsx'
import { Star } from '../../components/Icons.jsx'
import { money } from '../../data.js'

export default function Showcase({ category, items }) {
  const [featured, ...rest] = items
  return (
    <main className="showcase" style={{ '--accent': category.color }}>
      <div className="container">
        <TopBar />
        <p className="eyebrow">{category.tagline}</p>
        <h1 className="showcase__title">{category.name}</h1>

        <Link to={`/product/${featured.id}`} className="feature">
          <div className="feature__text">
            <span className="badge">Chef’s pick</span>
            <h2>{featured.name}</h2>
            <p>{featured.description}</p>
            <div className="feature__meta">
              <span className="price-tag">{money(featured.price)}</span>
              <span className="rating"><Star /> {featured.rating}</span>
            </div>
          </div>
          <Photo src={featured.image} emoji={featured.emoji} alt={featured.name} className="feature__img" />
        </Link>

        <div className="cake-grid">
          {rest.map((p) => (
            <Link key={p.id} to={`/product/${p.id}`} className="cake-card">
              <div className="cake-card__art">
                <Photo src={p.image} emoji={p.emoji} alt={p.name} className="cake-card__img" />
              </div>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <div className="cake-card__foot">
                <span className="price">{money(p.price)}</span>
                {p.serves && <span className="muted small">Serves {p.serves}</span>}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
