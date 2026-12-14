import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Pencil, Trash2, Plus, Store } from '../../components/icons'
import BookCover from '../../components/BookCover'
import { ConfirmModal, EmptyState, PageHeader } from '../../components/ui'
import { useStore } from '../../hooks/useStore'
import { formatPrice, formatDate } from '../../utils/format'

const MyListings = () => {
  const { myListings, deleteListing, showToast } = useStore()
  const [toDelete, setToDelete] = useState(null)

  const confirmDelete = () => {
    deleteListing(toDelete.id)
    showToast(`"${toDelete.title}" was deleted`)
    setToDelete(null)
  }

  return (
    <div>
      <PageHeader title="My Listings" subtitle="Books you have put up for sale">
        <Link to="/sell" className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600">
          <Plus size={16} /> Sell a Book
        </Link>
      </PageHeader>

      {myListings.length === 0 ? (
        <EmptyState
          icon={Store}
          title="You have no listings yet"
          text="Sell your old books to other readers. It takes less than two minutes."
          action={{ to: '/sell', label: 'List your first book' }}
        />
      ) : (
        <ul className="space-y-4">
          {myListings.map((l) => (
            <li key={l.id} className="flex flex-col gap-4 rounded-xl border border-gray-200 p-4 sm:flex-row sm:items-center">
              <div className="w-20 shrink-0">
                <BookCover book={l} key={l.cover || l.id} />
              </div>
              <div className="min-w-0 flex-1">
                <Link to={`/books/${l.id}`} className="line-clamp-1 font-semibold text-gray-900 hover:text-orange-600">{l.title}</Link>
                <p className="text-sm text-gray-500">{l.author} · {l.category}</p>
                <p className="mt-1 text-sm">
                  <span className="font-bold">{formatPrice(l.price)}</span>{' '}
                  <span className="text-gray-400 line-through">{formatPrice(l.originalPrice)}</span>
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {l.condition} · {l.stock} cop{l.stock === 1 ? 'y' : 'ies'} · Listed {formatDate(l.addedAt)}
                </p>
              </div>
              <div className="flex gap-2">
                <Link to={`/sell/edit/${l.id}`} className="flex items-center gap-1.5 rounded-lg border border-gray-300 px-3.5 py-2 text-sm font-medium text-gray-700 hover:border-orange-400 hover:text-orange-600">
                  <Pencil size={15} /> Edit
                </Link>
                <button onClick={() => setToDelete(l)} className="flex items-center gap-1.5 rounded-lg border border-red-200 px-3.5 py-2 text-sm font-medium text-red-600 hover:bg-red-50">
                  <Trash2 size={15} /> Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {toDelete && (
        <ConfirmModal
          title="Delete this listing?"
          message={`"${toDelete.title}" will be removed from the store. This cannot be undone.`}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  )
}

export default MyListings
