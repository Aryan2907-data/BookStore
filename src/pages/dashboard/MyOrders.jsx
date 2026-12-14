import React from 'react'
import { Link } from 'react-router-dom'
import { Package } from '../../components/icons'
import { EmptyState, PageHeader } from '../../components/ui'
import { useStore } from '../../hooks/useStore'
import { formatPrice, formatDate } from '../../utils/format'

const MyOrders = () => {
  const { myOrders } = useStore()

  return (
    <div>
      <PageHeader title="My Orders" subtitle="Demo orders placed with this account" />
      {myOrders.length === 0 ? (
        <EmptyState icon={Package} title="No orders yet" text="When you place an order it will show up here." action={{ to: '/books', label: 'Start shopping' }} />
      ) : (
        <ul className="space-y-5">
          {myOrders.map((o) => (
            <li key={o.id} className="overflow-hidden rounded-xl border border-gray-200">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-gray-50 px-5 py-3 text-sm">
                <div>
                  <p className="font-mono font-semibold text-gray-900">{o.id}</p>
                  <p className="text-gray-500">{formatDate(o.date)}</p>
                </div>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">{o.status}</span>
              </div>
              <ul className="divide-y divide-gray-100 px-5 text-sm">
                {o.items.map((i) => (
                  <li key={i.type + i.id} className="flex justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <Link to={i.type === 'ebook' ? `/ebooks/${i.id}` : `/books/${i.id}`} className="font-medium text-gray-900 hover:text-orange-600">{i.title}</Link>
                      <p className="text-xs text-gray-500">{i.author} · {i.type === 'ebook' ? 'eBook' : `Qty ${i.qty}`}</p>
                    </div>
                    <span className="shrink-0 font-medium">{formatPrice(i.price * i.qty)}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 px-5 py-3 text-sm">
                <span className="text-gray-500">{o.paymentMethod}</span>
                <span className="font-bold">Total: {formatPrice(o.total)}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default MyOrders
