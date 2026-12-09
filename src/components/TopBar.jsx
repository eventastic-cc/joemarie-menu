import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from './Icons.jsx'
import MenuButton from './MenuButton.jsx'

// Back arrow on the left, menu on the right. `light` = white icons on a dark header.
export default function TopBar({ light = false }) {
  const navigate = useNavigate()
  const back = () => (window.history.length > 1 ? navigate(-1) : navigate('/menu'))
  return (
    <header className={`topbar ${light ? 'topbar--light' : ''}`}>
      <button className="ghost-btn" onClick={back} aria-label="Back"><ChevronLeft /></button>
      <MenuButton />
    </header>
  )
}
