import { Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, Bag } from './Icons.jsx'
import { useOrder } from '../OrderContext.jsx'

export default function TopBar({ back = true, title, light = false }) {
  const navigate = useNavigate()
  const { count } = useOrder()
  return (
    <header className={`topbar ${light ? 'topbar--light' : ''}`}>
      {back ? (
        <button className="icon-btn" onClick={() => navigate(-1)} aria-label="Back">
          <ChevronLeft />
        </button>
      ) : (
        <Link to="/menu" className="brand">JoeMarie</Link>
      )}
      {title && <span className="topbar__title">{title}</span>}
      <Link to="/order" className="icon-btn bag" aria-label="Your order">
        <Bag />
        {count > 0 && <span className="bag__count">{count}</span>}
      </Link>
    </header>
  )
}
