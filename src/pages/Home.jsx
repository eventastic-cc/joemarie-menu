import { useState } from 'react'
import { Link } from 'react-router-dom'
import TopBar from '../components/TopBar.jsx'
import Photo from '../components/Photo.jsx'
import { Search } from '../components/Icons.jsx'
import { categories, products, getCategory, money } from '../data.js'

export default function Home() {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState('all')

  const q = query.trim().toLowerCase()
  const shownCats = active === 'all' ? categories : categories.filter((c) => c.id === active)
  const results = q
    ? products.filter((p) => (p.name + ' ' + p.description).toLowerCase().includes(q))
    : []

  return (
    <main className="home">
      <div className="home__head">
        <TopBar back={false} light />
        <h1 className="home__title">What are you<br />craving today?</h1>
        <label className="search">
          <Search />
          <input
            placeholder="Search macarons, cakes, flavours…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <nav className="chips">
          <button className={`chip ${active === 'all' ? 'chip--on' : ''}`} onClick={() => setActive('all')}>All</button>
          {categories.map((c) => (
            <button key={c.id} className={`chip ${active === c.id ? 'chip--on' : ''}`} onClick={() => setActive(c.id)}>
              {c.name}
            </button>
          ))}
        </nav>
      </div>

      <div className="home__body container">
        {q ? (
          <>
            <h2 className="section-title">Results for “{query}”</h2>
            {results.length === 0 && <p className="muted">Nothing found — try another word.</p>}
            <div className="list">
              {results.map((p) => {
                const to = getCategory(p.category).layout === 'builder' ? `/menu/${p.category}` : `/product/${p.id}`
                return (
                  <Link key={p.id} to={to} className="list-card">
                    <div>
                      <h3>{p.name}</h3>
                      <p>{p.description}</p>
                      <span className="price">{money(p.price)}</span>
                    </div>
                    <Photo src={p.image} emoji={p.emoji} alt={p.name} className="list-card__img" />
                  </Link>
                )
              })}
            </div>
          </>
        ) : (
          <>
            <h2 className="section-title">Our Categories</h2>
            <div className="cat-grid">
              {shownCats.map((c) => (
                <Link key={c.id} to={`/menu/${c.id}`} className="cat-card" style={{ '--accent': c.color }}>
                  <div className="cat-card__text">
                    <h3>{c.name}</h3>
                    <p>{c.tagline}</p>
                    <span className="cat-card__go">View menu →</span>
                  </div>
                  <Photo src={c.image} emoji={c.emoji} alt={c.name} className="cat-card__img" />
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  )
}
