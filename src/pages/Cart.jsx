import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Minus, Plus, Trash2, ShoppingCart, Truck } from '../components/icons'
import BookCover from '../components/BookCover'
import { Container, EmptyState, PageHeader } from '../components/ui'
import { useStore } from '../hooks/useStore'
import { formatPrice, FREE_SHIPPING_ABOVE } from '../utils/format'

export const OrderSummary = ({ totals }) => (
  <dl className="space-y-2.5 text-sm">
    <div className="flex justify-between"><dt className="text-gray-600">Subtotal ({totals.count} item{totals.count === 1 ? '' : 's'})</dt><dd className="font-medium">{formatPrice(totals.subtotal)}</dd></div>
    {totals.savings > 0 && (
      <div className="flex justify-between text-emerald-600"><dt>You save</dt><dd>{formatPrice(totals.savings)}</dd></div>
    )}
    <div className="flex justify-between">
      <dt className="text-gray-600">Delivery</dt>
      <dd className="font-medium">{!totals.hasPhysical ? 'Not needed (digital)' : totals.shipping === 0 ? 'FREE' : formatPrice(totals.shipping)}</dd>
    </div>
    <div className="flex justify-between border-t border-gray-200 pt-3 text-base">
      <dt className="font-semibold">Total</dt><dd className="font-bold">{formatPrice(totals.total)}</dd>
    </div>
  </dl>
)

const Cart = () => {
  const navigate = useNavigate()
  const { cartLines, totals, updateQty, removeFromCart, user, showToast } = useStore()

  if (cartLines.length === 0) {
    return (
      <Container className="py-12">
        <PageHeader title="Shopping Cart" />
        <EmptyState
          icon={ShoppingCart}
          title="Your cart is empty"
          text="Looks like you haven't added any books yet."
          action={{ to: '/books', label: 'Browse Books' }}
          secondary={{ to: '/ebooks', label: 'Browse eBooks' }}
        />
      </Container>
    )
  }

  const checkout = () => {
    if (!user) showToast('Please login to continue to checkout.', 'error')
    navigate('/checkout')
  }

  const remaining = FREE_SHIPPING_ABOVE - totals.subtotal

  return (
    <Container className="py-8">
      <PageHeader title="Shopping Cart" subtitle={`${cartLines.length} line item${cartLines.length === 1 ? '' : 's'}`} />
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <ul className="space-y-4">
          {cartLines.map((l) => (
            <li key={l.type + l.id} className="flex gap-4 rounded-xl border border-gray-200 p-4">
              <Link to={l.type === 'ebook' ? `/ebooks/${l.id}` : `/books/${l.id}`} className="w-20 shrink-0 sm:w-24">
                <BookCover book={l.item} ebook={l.type === 'ebook'} key={l.item.cover || l.id} />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex justify-between gap-3">
                  <div className="min-w-0">
                    <Link to={l.type === 'ebook' ? `/ebooks/${l.id}` : `/books/${l.id}`} className="line-clamp-2 font-semibold text-gray-900 hover:text-orange-600">
                      {l.item.title}
                    </Link>
                    <p className="text-sm text-gray-500">{l.item.author}</p>
                    <p className="mt-1 text-xs text-gray-500">{l.type === 'ebook' ? 'eBook (PDF) · Digital' : `${l.item.condition} · Paperback`}</p>
                  </div>
                  <p className="font-bold">{formatPrice(l.item.price * l.qty)}</p>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  {l.type === 'ebook' ? (
                    <span className="text-sm text-gray-500">Qty: 1</span>
                  ) : (
                    <div className="flex items-center rounded-lg border border-gray-300">
                      <button onClick={() => updateQty(l.type, l.id, l.qty - 1)} disabled={l.qty <= 1} aria-label="Decrease quantity" className="px-2.5 py-1.5 text-gray-600 hover:text-orange-500 disabled:opacity-40">
                        <Minus size={15} />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">{l.qty}</span>
                      <button onClick={() => updateQty(l.type, l.id, l.qty + 1)} aria-label="Increase quantity" className="px-2.5 py-1.5 text-gray-600 hover:text-orange-500">
                        <Plus size={15} />
                      </button>
                    </div>
                  )}
                  <button onClick={() => removeFromCart(l.type, l.id)} className="flex items-center gap-1.5 text-sm font-medium text-red-600 hover:underline">
                    <Trash2 size={15} /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl border border-gray-200 bg-gray-50 p-6 lg:sticky lg:top-24">
          <h2 className="mb-4 text-lg font-bold">Order Summary</h2>
          <OrderSummary totals={totals} />
          {totals.hasPhysical && remaining > 0 && (
            <p className="mt-4 flex items-center gap-2 rounded-lg bg-orange-50 px-3 py-2 text-xs text-orange-700">
              <Truck size={14} /> Add {formatPrice(remaining)} more for free delivery
            </p>
          )}
          <button onClick={checkout} className="mt-5 w-full rounded-lg bg-orange-500 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
            Proceed to Checkout
          </button>
          <Link to="/books" className="mt-3 block text-center text-sm font-medium text-gray-600 hover:text-orange-600">
            Continue shopping
          </Link>
        </aside>
      </div>
    </Container>
  )
}

export default Cart
