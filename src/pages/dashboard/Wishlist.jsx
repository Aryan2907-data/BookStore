import React from 'react'
import { Heart } from '../../components/icons'
import BookCard from '../../components/BookCard'
import { EmptyState, PageHeader } from '../../components/ui'
import { useStore } from '../../hooks/useStore'

const Wishlist = () => {
  const { wishlistLines } = useStore()
  return (
    <div>
      <PageHeader title="My Wishlist" subtitle={`${wishlistLines.length} saved item${wishlistLines.length === 1 ? '' : 's'}`} />
      {wishlistLines.length === 0 ? (
        <EmptyState icon={Heart} title="Your wishlist is empty" text="Tap the heart on any book to save it for later." action={{ to: '/books', label: 'Browse books' }} secondary={{ to: '/ebooks', label: 'Browse eBooks' }} />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
          {wishlistLines.map((w) => <BookCard key={w.type + w.id} book={w.item} type={w.type} />)}
        </div>
      )}
    </div>
  )
}

export default Wishlist
