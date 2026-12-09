import { Link } from 'react-router-dom'
import TopBar from '../../components/TopBar.jsx'
import Photo from '../../components/Photo.jsx'
import { money } from '../../data.js'

export default function ListLayout({ category, items }) {
  return (
    <main className="listpage" style={{ '--accent': category.color }}>
      <div className="listpage__head">
        <div className="container">
          <TopBar light />
          <h1 className="listpage__title">{category.name}</h1>
          <p className="listpage__tag">{category.tagline}</p>
        </div>
      </div>
      <div className="listpage__body container">
        <div className="list">
          {items.map((p) => (
            <Link key={p.id} to={`/product/${p.id}`} className="list-card">
              <div>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <span className="price">{money(p.price)}</span>
              </div>
              <Photo src={p.image} emoji={p.emoji} alt={p.name} className="list-card__img" />
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
