import { createContext, useContext, useMemo, useState } from 'react'
import { getProduct } from './data.js'

const OrderContext = createContext(null)

export function OrderProvider({ children }) {
  const [items, setItems] = useState({}) // { productId: qty }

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
    const lines = Object.entries(items).map(([id, qty]) => ({ product: getProduct(id), qty }))
    const count = lines.reduce((n, l) => n + l.qty, 0)
    const total = lines.reduce((n, l) => n + l.qty * l.product.price, 0)
    return { items, lines, count, total, add, remove, clear }
  }, [items])

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
}

export const useOrder = () => useContext(OrderContext)
