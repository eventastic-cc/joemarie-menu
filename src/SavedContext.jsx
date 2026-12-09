import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getProduct } from './data.js'

const SavedContext = createContext(null)

// Favourites are kept in the browser, so a refresh doesn't lose them.
const load = () => {
  try {
    const v = JSON.parse(localStorage.getItem('jm-saved'))
    return Array.isArray(v) ? v.filter((id) => getProduct(id)) : []
  } catch {
    return []
  }
}

export function SavedProvider({ children }) {
  const [favs, setFavs] = useState(load)

  useEffect(() => { localStorage.setItem('jm-saved', JSON.stringify(favs)) }, [favs])
  useEffect(() => { localStorage.removeItem('jm-cart') }, []) // left over from the old cart

  const value = useMemo(() => ({
    favs,
    isFav: (id) => favs.includes(id),
    toggleFav: (id) => setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])),
  }), [favs])

  return <SavedContext.Provider value={value}>{children}</SavedContext.Provider>
}

export const useSaved = () => useContext(SavedContext)
