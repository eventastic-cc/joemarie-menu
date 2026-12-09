import { useState } from 'react'

// Shows /images/<src> with a soft shimmer while it loads.
// Falls back to the emoji if the photo is missing.
export default function Photo({ src, emoji, alt, className = '' }) {
  const [failed, setFailed] = useState(!src)
  const [loaded, setLoaded] = useState(false)
  if (failed) {
    return (
      <span className={`photo photo--emoji ${className}`} role="img" aria-label={alt}>
        {emoji}
      </span>
    )
  }
  return (
    <img
      className={`photo ${loaded ? 'is-loaded' : 'is-loading'} ${className}`}
      src={`./images/${src}`}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
    />
  )
}
