import { NavLink } from 'react-router-dom'
import { Home, Cart, Heart } from './Icons.jsx'
import { useOrder } from '../OrderContext.jsx'

export default function BottomNav() {
  const { count, favs } = useOrder()
  const cls = ({ isActive }) => `nav__item ${isActive ? 'is-active' : ''}`
  return (
    <nav className="nav fixed-bar" aria-label="Main">
      <NavLink to="/menu" end className={cls}>
        <Home /><span>Home</span>
      </NavLink>
      <NavLink to="/order" className={cls}>
        <span className="nav__icon">
          <Cart />
          {count > 0 && <span className="nav__dot" key={count} />}
        </span>
        <span>Cart</span>
      </NavLink>
      <NavLink to="/saved" className={cls}>
        <span className="nav__icon">
          <Heart />
          {favs.length > 0 && <span className="nav__dot" />}
        </span>
        <span>Saved</span>
      </NavLink>
    </nav>
  )
}
