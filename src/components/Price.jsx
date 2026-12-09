import { CURRENCY, amount } from '../data.js'

// Big price with a small raised currency sign:  $12
export default function Price({ value, className = '' }) {
  return (
    <span className={`price ${className}`}>
      <sup>{CURRENCY}</sup>{amount(value)}
    </span>
  )
}
