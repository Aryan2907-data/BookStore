export const formatPrice = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`

export const discountPercent = (price, original) =>
  original && original > price ? Math.round(((original - price) / original) * 100) : 0

export const formatDate = (iso) => {
  try {
    return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  } catch {
    return ''
  }
}

export const FREE_SHIPPING_ABOVE = 500
export const SHIPPING_FEE = 49

export const inputClass = (hasError) =>
  `w-full rounded-lg border px-3.5 py-2.5 text-sm bg-white text-gray-900 placeholder-gray-400 outline-none transition focus:ring-2 ${
    hasError
      ? 'border-red-400 focus:ring-red-200'
      : 'border-gray-300 focus:border-orange-400 focus:ring-orange-200'
  }`
