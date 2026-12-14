import { FREE_SHIPPING_ABOVE, SHIPPING_FEE } from './format'

/** lines: [{ type: 'book'|'ebook', item, qty }] */
export function computeTotals(lines) {
  const subtotal = lines.reduce((s, l) => s + l.item.price * l.qty, 0)
  const hasPhysical = lines.some((l) => l.type === 'book')
  const shipping = hasPhysical && subtotal > 0 && subtotal < FREE_SHIPPING_ABOVE ? SHIPPING_FEE : 0
  const savings = lines.reduce(
    (s, l) => s + Math.max(0, (l.item.originalPrice || l.item.price) - l.item.price) * l.qty,
    0,
  )
  return { subtotal, shipping, total: subtotal + shipping, savings, hasPhysical, count: lines.reduce((s, l) => s + l.qty, 0) }
}
