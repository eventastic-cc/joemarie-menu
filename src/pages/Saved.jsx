import { Link } from 'react-router-dom'
import TopBar from '../components/TopBar.jsx'
import ProductRow from '../components/ProductRow.jsx'
import { Heart } from '../components/Icons.jsx'
import { useSaved } from '../SavedContext.jsx'
import { getProduct } from '../data.js'

export default function Saved() {
  const { favs } = useSaved()
  const items = favs.map(getProduct).filter(Boolean)

  return (
    <>
      <main className="screen page">
        <TopBar />
        <h1 className="page__title">Saved</h1>
        <p className="page__sub">{items.length ? `${items.length} favourite${items.length > 1 ? 's' : ''}` : 'Your favourites live here'}</p>
        {items.length === 0 ? (
          <div className="empty rise">
            <span className="empty__icon"><Heart size={34} /></span>
            <h2>Nothing saved yet</h2>
            <p>Tap the heart on any treat to keep it here.</p>
            <Link to="/menu" className="pill">Browse the menu</Link>
          </div>
        ) : (
          <div className="rows">
            {items.map((p, i) => <ProductRow key={p.id} product={p} index={i} />)}
          </div>
        )}
      </main>
    </>
  )
}
