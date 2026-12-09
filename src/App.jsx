import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Welcome from './pages/Welcome.jsx'
import Home from './pages/Home.jsx'
import Category from './pages/Category.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Order from './pages/Order.jsx'
import Saved from './pages/Saved.jsx'

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    // Safari / Chrome tint their top bar with this colour: pink where the page starts pink.
    const pinkTop = pathname === '/' || pathname === '/menu' || pathname.startsWith('/product/')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', pinkTop ? '#f9a8b4' : '#ffffff')
  }, [pathname])

  return (
    <div className="shell">
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/menu" element={<Home />} />
        <Route path="/menu/:categoryId" element={<Category />} />
        <Route path="/product/:productId" element={<ProductDetail />} />
        <Route path="/order" element={<Order />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
