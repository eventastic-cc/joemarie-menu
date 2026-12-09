const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
const I = ({ size = 22, children, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} {...s} {...rest} aria-hidden="true">{children}</svg>
)

export const ChevronLeft = (p) => <I {...p}><path d="M15 5l-7 7 7 7" /></I>
export const ArrowRight = (p) => <I {...p}><path d="M5 12h14M13 6l6 6-6 6" /></I>
export const Search = (p) => <I size={18} {...p}><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></I>
export const Plus = (p) => <I size={16} {...p}><path d="M12 5v14M5 12h14" /></I>
export const Minus = (p) => <I size={16} {...p}><path d="M5 12h14" /></I>
export const Check = (p) => <I {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></I>
export const Home = (p) => <I {...p}><path d="M4 10.5L12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z" /></I>
export const Cart = (p) => (
  <I {...p}><path d="M3 4h2.2l2.1 11h10.4L20 7.5H6.4" /><circle cx="9" cy="19.5" r="1.3" /><circle cx="17" cy="19.5" r="1.3" /></I>
)
export const Heart = ({ filled, ...p }) => (
  <I fill={filled ? 'currentColor' : 'none'} {...p}>
    <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z" />
  </I>
)
export const Share = (p) => (
  <I {...p}><path d="M14 4h6v6M20 4l-8.5 8.5" /><path d="M19 14v4.5A1.5 1.5 0 0 1 17.5 20h-12A1.5 1.5 0 0 1 4 18.5v-12A1.5 1.5 0 0 1 5.5 5H10" /></I>
)
export const Star = ({ filled = true, ...p }) => (
  <I size={14} fill={filled ? 'currentColor' : 'none'} strokeWidth="1.4" {...p}>
    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
  </I>
)
export const Size = (p) => <I size={18} {...p}><path d="M7 4h10l-1.5 16h-7z" /><path d="M7.5 9h9" /></I>
export const Sparkle = (p) => <I size={18} {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" /></I>
export const Leaf = (p) => <I size={18} {...p}><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z" /><path d="M5 19l7-7" /></I>
export const Trash = (p) => <I size={18} {...p}><path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13" /></I>
export const Menu = (p) => <I {...p}><path d="M4 7h16M4 12h16M10 17h10" /></I>
export const Close = (p) => <I {...p}><path d="M6 6l12 12M18 6L6 18" /></I>
