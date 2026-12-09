import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Photo from '../components/Photo.jsx'

// How long the welcome screen stays before opening the menu (milliseconds)
const SPLASH_TIME = 3000

export default function Welcome() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => navigate('/menu', { replace: true }), SPLASH_TIME)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <main className="splash" style={{ '--splash-time': `${SPLASH_TIME}ms` }}>
      <div className="splash__art">
        <Photo src="welcome.jpg" emoji="🍦" alt="Ice cream cone" className="splash__img" />
      </div>
      <p className="eyebrow splash__eyebrow">Welcome to</p>
      <h1 className="splash__title">
        <em>JoeMarie</em>
        <span>Patisserie</span>
      </h1>
      <div className="splash__bar"><span /></div>
    </main>
  )
}
