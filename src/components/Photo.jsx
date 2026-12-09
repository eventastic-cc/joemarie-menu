import { useState } from 'react'

// Shows /images/<src>; falls back to the emoji if the photo isn't there yet.
export default function Photo({ src, emoji, alt, className = '' }) {
  const [failed, setFailed] = useState(!src)
  if (failed) {
    return (
      <span className={`photo photo--emoji ${className}`} role="img" aria-label={alt}>
        {emoji}
      </span>
    )
  }
  return (
    <img
      className={`photo ${className}`}
      src={`./images/${src}`}
      alt={alt}
      onError={() => setFailed(true)}
    />
  )
}
