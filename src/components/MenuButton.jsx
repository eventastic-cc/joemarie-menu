import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, Close, Home, Heart } from './Icons.jsx'
import { useSaved } from '../SavedContext.jsx'
import { categories } from '../data.js'

// Hamburger button (top right) that slides the site menu in from the right.
export default function MenuButton({ className = 'ghost-btn' }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { favs } = useSaved()
  const close = () => setOpen(false)

  useEffect(close, [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const link = ({ isActive }) => `drawer__link ${isActive ? 'is-active' : ''}`

  return (
    <>
      <button className={className} onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
        <Menu />
      </button>
      {createPortal(
        <div className={`drawer ${open ? 'is-open' : ''}`}>
          <div className="drawer__scrim" onClick={close} />
          <aside className="drawer__panel" role="dialog" aria-modal="true" aria-label="Site menu">
            <div className="drawer__head">
              <span className="ring drawer__ring" />
              <div className="drawer__brand">
                <img src="./images/logo-mark.png" alt="JoeMarie Patisserie" />
              </div>
              <button className="drawer__close" onClick={close} aria-label="Close menu"><Close /></button>
            </div>

            <nav className="drawer__links">
              <NavLink to="/menu" end className={link} onClick={close} style={{ '--i': 0 }}>
                <Home size={20} /><span>Home</span>
              </NavLink>
              <NavLink to="/saved" className={link} onClick={close} style={{ '--i': 1 }}>
                <Heart size={20} /><span>Saved</span>
                {favs.length > 0 && <em className="drawer__count">{favs.length}</em>}
              </NavLink>
            </nav>

            <p className="drawer__label">Our menu</p>
            <nav className="drawer__cats">
              {categories.map((c, i) => (
                <NavLink key={c.id} to={`/menu/${c.id}`} className={link} onClick={close} style={{ '--i': i + 2 }}>
                  <span className="drawer__emoji">{c.emoji}</span><span>{c.name}</span>
                </NavLink>
              ))}
            </nav>

            <p className="drawer__foot">Made fresh every day</p>
          </aside>
        </div>,
        document.body
      )}
    </>
  )
}
