import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingCart, BookOpen } from './icons'
import BookCover from './BookCover'
import { Stars } from './ui'
import { useStore } from '../hooks/useStore'
import { formatPrice, discountPercent } from '../utils/format'

const conditionStyle = {
  New: 'bg-emerald-100 text-emerald-700',
  'Like New': 'bg-sky-100 text-sky-700',
  Good: 'bg-amber-100 text-amber-700',
  Acceptable: 'bg-gray-200 text-gray-700',
}

// type = 'book' (physical, new/used) or 'ebook'
const BookCard = ({ book, type = 'book' }) => {
  const { addToCart, isWished, toggleWishlist, ownsEbook } = useStore()
  const isEbook = type === 'ebook'
  const link = isEbook ? `/ebooks/${book.id}` : `/books/${book.id}`
  const wished = isWished(type, book.id)
  const owned = isEbook && ownsEbook(book.id)
  const off = discountPercent(book.price, book.originalPrice)

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative bg-orange-50/60 p-4">
        <Link to={link} aria-label={`View details of ${book.title}`} className="mx-auto block w-3/4 max-w-[170px]">
          <BookCover book={book} ebook={isEbook} className="transition group-hover:shadow-xl" key={book.cover || book.id} />
        </Link>
        <button
          onClick={() => toggleWishlist(type, book.id)}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          title={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow transition hover:scale-110"
        >
          <Heart size={17} className={wished ? 'fill-red-500 text-red-500' : 'text-gray-500'} />
        </button>
        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
            isEbook ? 'bg-indigo-100 text-indigo-700' : conditionStyle[book.condition]
          }`}
        >
          {isEbook ? 'eBook · PDF' : book.condition}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <Link to={link} className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-snug text-gray-900 hover:text-orange-600">
          {book.title}
        </Link>
        <p className="mt-1 line-clamp-1 text-xs text-gray-500">{book.author}</p>
        <div className="mt-2 flex items-center justify-between">
          <Stars rating={book.rating} />
          {!isEbook && book.seller && <span className="text-[11px] text-gray-400">{book.seller.city}</span>}
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-bold text-gray-900">{formatPrice(book.price)}</span>
          {off > 0 && (
            <>
              <span className="text-xs text-gray-400 line-through">{formatPrice(book.originalPrice)}</span>
              <span className="text-xs font-semibold text-emerald-600">{off}% off</span>
            </>
          )}
        </div>

        <div className="mt-auto grid grid-cols-1 gap-2 pt-4">
          {owned ? (
            <Link
              to={`/read/${book.id}`}
              className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <BookOpen size={14} /> Read Now
            </Link>
          ) : (
            <button
              onClick={() => addToCart(type, book.id)}
              className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-orange-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-orange-600"
            >
              <ShoppingCart size={14} /> Add to Cart
            </button>
          )}
          <Link
            to={link}
            className="flex items-center justify-center whitespace-nowrap rounded-lg border border-gray-300 px-3 py-2 text-xs font-semibold text-gray-700 transition hover:border-orange-400 hover:text-orange-600"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}

export default BookCard
