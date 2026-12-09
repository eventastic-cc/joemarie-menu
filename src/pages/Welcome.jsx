import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Photo from '../components/Photo.jsx'
import { categories, productsIn, mostLoved, todaysPicks } from '../data.js'

// The loading screen stays at least MIN_TIME, and at most MAX_TIME (milliseconds),
// while the first photos of the menu load in the background.
const MIN_TIME = 2200
const MAX_TIME = 4500
const EXIT_TIME = 500

const preloadList = () => [
  ...new Set([...todaysPicks(), ...productsIn(categories[0].id), ...mostLoved()].map((p) => p.image).filter(Boolean)),
]

export default function Welcome() {
  const navigate = useNavigate()
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    let done = 0
    let finished = false
    const files = preloadList()
    const start = Date.now()

    const leave = () => {
      if (finished) return
      finished = true
      setProgress(1)
      setLeaving(true)
      setTimeout(() => navigate('/menu', { replace: true }), EXIT_TIME)
    }
    const tick = () => {
      done += 1
      setProgress(done / files.length)
      if (done === files.length) setTimeout(leave, Math.max(0, MIN_TIME - (Date.now() - start)))
    }
    files.forEach((f) => {
      const img = new Image()
      img.onload = img.onerror = tick
      img.src = `./images/${f}`
    })
    if (!files.length) setTimeout(leave, MIN_TIME)
    const cap = setTimeout(leave, MAX_TIME)
    return () => { finished = true; clearTimeout(cap) }
  }, [navigate])

  return (
    <main className={`splash ${leaving ? 'splash--out' : ''}`}>
      <span className="ring ring--1" />
      <span className="ring ring--2" />
      <span className="ring ring--3" />

      <div className="splash__center">
        <div className="splash__logo">
          <Photo src="welcome.jpg" emoji="🍦" alt="JoeMarie" className="splash__img" />
        </div>
        <h1 className="splash__title">JoeMarie</h1>
        <p className="splash__sub">Patisserie</p>
      </div>

      <div className="splash__foot">
        <div className="loader" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
          <span style={{ transform: `scaleX(${Math.max(0.06, progress)})` }} />
        </div>
        <p className="splash__hint">Preparing something sweet…</p>
      </div>
    </main>
  )
}
