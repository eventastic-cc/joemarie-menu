import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Welcome from './pages/Welcome.jsx'
import Home from './pages/Home.jsx'
import Category from './pages/Category.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Order from './pages/Order.jsx'

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/menu" element={<Home />} />
      <Route path="/menu/:categoryId" element={<Category />} />
      <Route path="/product/:productId" element={<ProductDetail />} />
      <Route path="/order" element={<Order />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
