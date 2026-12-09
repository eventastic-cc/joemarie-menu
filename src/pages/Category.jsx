import { useParams, Navigate } from 'react-router-dom'
import TopBar from '../components/TopBar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import ProductTile from '../components/ProductTile.jsx'
import { getCategory, productsIn } from '../data.js'

export default function Category() {
  const { categoryId } = useParams()
  const category = getCategory(categoryId)
  if (!category) return <Navigate to="/menu" replace />
  const items = productsIn(category.id)

  return (
    <>
      <main className="screen page">
        <TopBar />
        <h1 className="page__title">{category.name}</h1>
        <p className="page__sub">{category.tagline} · {items.length} items</p>
        <div className="grid">
          {items.map((p, i) => <ProductTile key={p.id} product={p} index={i} showPrice className="tile--big" />)}
        </div>
      </main>
      <BottomNav />
    </>
  )
}
