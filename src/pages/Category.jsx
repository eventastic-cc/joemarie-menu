import { useParams, Navigate } from 'react-router-dom'
import { getCategory, productsIn } from '../data.js'
import IceCreamBuilder from './layouts/IceCreamBuilder.jsx'
import ListLayout from './layouts/ListLayout.jsx'
import Showcase from './layouts/Showcase.jsx'

const layouts = { builder: IceCreamBuilder, list: ListLayout, showcase: Showcase }

export default function Category() {
  const { categoryId } = useParams()
  const category = getCategory(categoryId)
  if (!category) return <Navigate to="/menu" replace />
  const Layout = layouts[category.layout] || ListLayout
  return <Layout category={category} items={productsIn(category.id)} />
}
