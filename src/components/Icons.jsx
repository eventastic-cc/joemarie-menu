const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const ArrowRight = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" {...s}><path d="M4 12h16M14 6l6 6-6 6" /></svg>
)
export const ChevronLeft = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...s}><path d="M15 5l-7 7 7 7" /></svg>
)
export const Search = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...s}><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
)
export const Plus = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...s}><path d="M12 5v14M5 12h14" /></svg>
)
export const Minus = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...s}><path d="M5 12h14" /></svg>
)
export const Bag = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...s}><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
)
export const Star = ({ filled = true }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
  </svg>
)
