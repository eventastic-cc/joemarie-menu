import { useEffect, useState } from 'react'

const loaded = new Set()
const url = (f) => `./images/${f}`
const isReady = (f) => {
  if (loaded.has(f)) return true
  const img = new Image()
  img.src = url(f)
  if (img.complete && img.naturalWidth > 0) loaded.add(f)
  return loaded.has(f)
}

// true once every photo in `files` has loaded (or failed), so a page can show
// skeletons until then. Photos already in the browser cache are ready at once.
export default function useImagesReady(files, maxWait = 3000) {
  const list = files.filter(Boolean)
  const key = list.join('|')
  const [ready, setReady] = useState(() => list.every(isReady))

  useEffect(() => {
    if (list.every(isReady)) { setReady(true); return }
    setReady(false)
    let alive = true
    let left = list.length
    const done = (f) => () => {
      loaded.add(f)
      if (--left <= 0 && alive) setReady(true)
    }
    list.forEach((f) => {
      const img = new Image()
      img.onload = img.onerror = done(f)
      img.src = url(f)
    })
    const cap = setTimeout(() => alive && setReady(true), maxWait)
    return () => { alive = false; clearTimeout(cap) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, maxWait])

  return ready
}
