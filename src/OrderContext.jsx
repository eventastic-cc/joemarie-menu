import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getProduct } from './data.js'

const OrderContext = createContext(null)

// Cart and saved items are kept in the browser, so a refresh doesn't lose them.
const load = (key, fallback) => {
  try {
    const v = JSON.parse(localStorage.getItem(key))
    return v ?? fallback
  } catch {
    return fallback
  }
}

export function OrderProvider({ children }) {
  const [items, setItems] = useState(() => {
    const saved = load('jm-cart', {})
    return Object.fromEntries(Object.entries(saved).filter(([id, q]) => getProduct(id) && q > 0))
  }) // { productId: qty }
  const [favs, setFavs] = useState(() => load('jm-saved', []).filter((id) => getProduct(id)))

  useEffect(() => { localStorage.setItem('jm-cart', JSON.stringify(items)) }, [items])
  useEffect(() => { localStorage.setItem('jm-saved', JSON.stringify(favs)) }, [favs])

  const value = useMemo(() => {
    const add = (id, qty = 1) =>
      setItems((s) => ({ ...s, [id]: (s[id] || 0) + qty }))
    const remove = (id, qty = 1) =>
      setItems((s) => {
        const next = { ...s, [id]: (s[id] || 0) - qty }
        if (next[id] <= 0) delete next[id]
        return next
      })
    const clear = () => setItems({})
    const toggleFav = (id) =>
      setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))
    const isFav = (id) => favs.includes(id)
    const lines = Object.entries(items).map(([id, qty]) => ({ product: getProduct(id), qty }))
    const count = lines.reduce((n, l) => n + l.qty, 0)
    const total = lines.reduce((n, l) => n + l.qty * l.product.price, 0)
    return { items, lines, count, total, add, remove, clear, favs, toggleFav, isFav }
  }, [items, favs])

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
}

export const useOrder = () => useContext(OrderContext)
