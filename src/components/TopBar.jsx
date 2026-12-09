import { Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, Cart } from './Icons.jsx'
import MenuButton from './MenuButton.jsx'
import { useOrder } from '../OrderContext.jsx'

// Back arrow on the left; cart and menu on the right. `light` = white icons on pink.
export default function TopBar({ light = false, cart = true, children }) {
  const navigate = useNavigate()
  const { count } = useOrder()
  const back = () => (window.history.length > 1 ? navigate(-1) : navigate('/menu'))
  return (
    <header className={`topbar ${light ? 'topbar--light' : ''}`}>
      <button className="ghost-btn" onClick={back} aria-label="Back"><ChevronLeft /></button>
      {children}
      <div className="topbar__actions">
        {cart && (
          <Link to="/order" className="ghost-btn" aria-label="Cart">
            <Cart />
            {count > 0 && <span className="badge" key={count}>{count}</span>}
          </Link>
        )}
        <MenuButton />
      </div>
    </header>
  )
}
