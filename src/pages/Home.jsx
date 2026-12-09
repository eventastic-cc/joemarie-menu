import { useLayoutEffect, useRef, useState } from 'react'
import MenuButton from '../components/MenuButton.jsx'
import ProductRow from '../components/ProductRow.jsx'
import Special from '../components/Special.jsx'
import { RowSkeleton } from '../components/Skeleton.jsx'
import useImagesReady from '../components/useImagesReady.js'
import { Search } from '../components/Icons.jsx'
import { categories, products, productsIn, mostLoved, todaysPicks } from '../data.js'

// First tab is "Recommended" (best rated), then one tab per category.
const tabs = [{ id: 'recommended', name: 'Recommended' }, ...categories]
const itemsFor = (id) => (id === 'recommended' ? mostLoved(8) : productsIn(id))

export default function Home() {
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState(tabs[0].id)
  const [dot, setDot] = useState(null)
  const tabsRef = useRef(null)
  const tabRefs = useRef({})

  // slide the dot under the active tab and bring that tab into view
  useLayoutEffect(() => {
    const btn = tabRefs.current[tab]
    const bar = tabsRef.current
    if (!btn || !bar) return
    setDot(btn.offsetLeft + btn.offsetWidth / 2)
    bar.scrollTo({ left: btn.offsetLeft - bar.clientWidth / 2 + btn.offsetWidth / 2, behavior: 'smooth' })
  }, [tab, query])

  const q = query.trim().toLowerCase()
  const results = q
    ? products.filter((p) => `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(q))
    : []
  const items = itemsFor(tab)
  const ready = useImagesReady(items.map((p) => p.image))

  return (
    <>
      <main className="screen home">
        <header className="top">
          <div className="top__bg" aria-hidden="true">
            <span className="ring ring--x" />
            <span className="ring ring--y" />
            <span className="sparkle sparkle--1">✦</span>
            <span className="sparkle sparkle--2">✦</span>
            <span className="sparkle sparkle--3">✦</span>
          </div>

          <div className="top__bar">
            <h1 className="top__logo">
              <img src="./images/logo-mark.png" alt="JoeMarie Patisserie" />
            </h1>
            <MenuButton className="glass-btn" />
          </div>

          <label className="search">
            <Search />
            <input
              placeholder="Croissant, macarons, cake…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </header>

        {q ? (
          <section className="section section--results">
            <h2 className="section__title">Results</h2>
            {results.length === 0 && <p className="empty-note">Nothing found. Try another word.</p>}
            <div className="rows">
              {results.map((p, i) => <ProductRow key={p.id} product={p} index={i} />)}
            </div>
          </section>
        ) : (
          <>
            <Special items={todaysPicks()} />

            <nav className="tabs" aria-label="Categories" ref={tabsRef}>
              {tabs.map((t) => (
                <button
                  key={t.id}
                  ref={(el) => { tabRefs.current[t.id] = el }}
                  className={`tabs__item ${tab === t.id ? 'is-active' : ''}`}
                  onClick={() => setTab(t.id)}
                  aria-pressed={tab === t.id}
                >
                  {t.name}
                </button>
              ))}
              {dot !== null && <span className="tabs__dot" style={{ left: dot }} />}
            </nav>

            <section className="section section--tab" aria-live="polite" aria-busy={!ready}>
              <div className="rows" key={`${tab}-${ready}`}>
                {ready
                  ? items.map((p, i) => <ProductRow key={p.id} product={p} index={i} />)
                  : items.map((p, i) => <RowSkeleton key={p.id} index={i} />)}
              </div>
            </section>
          </>
        )}
      </main>
    </>
  )
}
