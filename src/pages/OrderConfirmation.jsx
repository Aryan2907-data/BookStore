import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { CircleCheck, Package } from '../components/icons'
import { Container, EmptyState } from '../components/ui'
import { useStore } from '../hooks/useStore'
import { formatPrice, formatDate } from '../utils/format'

const OrderConfirmation = () => {
  const { id } = useParams()
  const { myOrders } = useStore()
  const order = myOrders.find((o) => o.id === id)

  if (!order) {
    return (
      <Container className="py-16">
        <EmptyState icon={Package} title="Order not found" action={{ to: '/dashboard/orders', label: 'View My Orders' }} />
      </Container>
    )
  }
  const hasEbook = order.items.some((i) => i.type === 'ebook')

  return (
    <Container className="max-w-3xl py-12">
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CircleCheck size={34} />
        </div>
        <h1 className="font-serif text-3xl font-bold">Order placed (demo)!</h1>
        <p className="mt-2 text-gray-600">Thank you, {order.customer.name}. This was a demo order: no payment was taken.</p>
        <p className="mt-1 text-sm text-gray-500">Order ID: <span className="font-mono font-semibold text-gray-900">{order.id}</span> · {formatDate(order.date)}</p>
      </div>

      <div className="mt-8 rounded-2xl border border-gray-200 p-6">
        <ul className="divide-y divide-gray-100 text-sm">
          {order.items.map((i) => (
            <li key={i.type + i.id} className="flex justify-between gap-3 py-2.5">
              <span>{i.title} <span className="text-gray-400">{i.type === 'ebook' ? '(eBook)' : `× ${i.qty}`}</span></span>
              <span className="font-medium">{formatPrice(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-3 space-y-1 border-t border-gray-200 pt-3 text-sm">
          <div className="flex justify-between"><dt className="text-gray-600">Delivery</dt><dd>{order.shipping ? formatPrice(order.shipping) : 'Free'}</dd></div>
          <div className="flex justify-between text-base font-bold"><dt>Total</dt><dd>{formatPrice(order.total)}</dd></div>
        </dl>
        <div className="mt-4 grid gap-3 border-t border-gray-200 pt-4 text-sm sm:grid-cols-2">
          <div><p className="text-gray-500">Delivery address</p><p className="font-medium">{order.customer.address}</p></div>
          <div><p className="text-gray-500">Payment</p><p className="font-medium">{order.paymentMethod}</p></div>
        </div>
      </div>

      {hasEbook && (
        <p className="mt-5 rounded-xl bg-indigo-50 px-4 py-3 text-sm text-indigo-800">
          Your eBook(s) have been added to <Link to="/dashboard/library" className="font-semibold underline">My Library</Link>.
        </p>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/dashboard/orders" className="rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600">View My Orders</Link>
        {hasEbook && <Link to="/dashboard/library" className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold hover:bg-gray-50">Go to My Library</Link>}
        <Link to="/books" className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold hover:bg-gray-50">Continue Shopping</Link>
      </div>
    </Container>
  )
}

export default OrderConfirmation
