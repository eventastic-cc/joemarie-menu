import { Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, Cart } from './Icons.jsx'
import { useOrder } from '../OrderContext.jsx'

// Back arrow on the left, cart on the right. `light` = white icons on pink.
export default function TopBar({ light = false, cart = true, children }) {
  const navigate = useNavigate()
  const { count } = useOrder()
  const back = () => (window.history.length > 1 ? navigate(-1) : navigate('/menu'))
  return (
    <header className={`topbar ${light ? 'topbar--light' : ''}`}>
      <button className="ghost-btn" onClick={back} aria-label="Back"><ChevronLeft /></button>
      {children}
      {cart ? (
        <Link to="/order" className="ghost-btn" aria-label="Cart">
          <Cart />
          {count > 0 && <span className="badge" key={count}>{count}</span>}
        </Link>
      ) : <span className="ghost-btn" aria-hidden="true" />}
    </header>
  )
}
