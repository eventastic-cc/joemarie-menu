import { useParams, Navigate } from 'react-router-dom'
import TopBar from '../components/TopBar.jsx'
import ProductTile from '../components/ProductTile.jsx'
import { TileSkeleton } from '../components/Skeleton.jsx'
import useImagesReady from '../components/useImagesReady.js'
import { getCategory, productsIn } from '../data.js'

export default function Category() {
  const { categoryId } = useParams()
  const category = getCategory(categoryId)
  const items = category ? productsIn(category.id) : []
  const ready = useImagesReady(items.map((p) => p.image))
  if (!category) return <Navigate to="/menu" replace />

  return (
    <>
      <main className="screen page">
        <TopBar />
        <h1 className="page__title">{category.name}</h1>
        <p className="page__sub">{category.tagline} · {items.length} items</p>
        <div className="grid" aria-busy={!ready}>
          {ready
            ? items.map((p, i) => <ProductTile key={p.id} product={p} index={i} showPrice className="tile--big" />)
            : items.map((p, i) => <TileSkeleton key={p.id} index={i} big />)}
        </div>
      </main>
    </>
  )
}
