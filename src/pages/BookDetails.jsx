import React, { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ShoppingCart, Heart, Minus, Plus, MapPin, Store, ShieldCheck, Truck, BookOpen } from '../components/icons'
import BookCover from '../components/BookCover'
import BookCard from '../components/BookCard'
import { Container, EmptyState, Stars } from '../components/ui'
import { useStore } from '../hooks/useStore'
import { formatPrice, discountPercent, formatDate } from '../utils/format'

const BookDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { books, addToCart, isWished, toggleWishlist, isOwnListing } = useStore()
  const [qty, setQty] = useState(1)

  const book = books.find((b) => b.id === id)

  if (!book) {
    return (
      <Container className="py-16">
        <EmptyState
          icon={BookOpen}
          title="Book not found"
          text="This book may have been removed by its seller."
          action={{ to: '/books', label: 'Browse all books' }}
        />
      </Container>
    )
  }

  const stock = book.stock ?? 1
  const own = isOwnListing(book)
  const off = discountPercent(book.price, book.originalPrice)
  const wished = isWished('book', book.id)
  const related = books.filter((b) => b.category === book.category && b.id !== book.id).slice(0, 4)
  const used = book.condition !== 'New'

  const buyNow = () => {
    if (addToCart('book', book.id, qty)) navigate('/checkout')
  }

  return (
    <Container className="py-8">
      <nav className="mb-6 text-sm text-gray-500" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-orange-500">Home</Link> /{' '}
        <Link to="/books" className="hover:text-orange-500">Books</Link> /{' '}
        <Link to={`/books?category=${encodeURIComponent(book.category)}`} className="hover:text-orange-500">{book.category}</Link>
      </nav>

      <div className="grid gap-10 md:grid-cols-[320px_1fr] lg:grid-cols-[380px_1fr]">
        <div className="self-start rounded-2xl bg-orange-50 p-8">
          <div className="mx-auto max-w-[280px]">
            <BookCover book={book} key={book.cover || book.id} />
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">{book.category}</span>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${used ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
              {book.condition}{used ? ' · Second-hand' : ''}
            </span>
            {own && <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">Your listing</span>}
          </div>

          <h1 className="mt-3 font-serif text-3xl font-bold text-gray-900 sm:text-4xl">{book.title}</h1>
          <p className="mt-1 text-gray-600">by <span className="font-medium text-gray-900">{book.author}</span></p>
          <div className="mt-2"><Stars rating={book.rating} /></div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-gray-900">{formatPrice(book.price)}</span>
            {off > 0 && (
              <>
                <span className="text-lg text-gray-400 line-through">{formatPrice(book.originalPrice)}</span>
                <span className="rounded bg-emerald-100 px-2 py-0.5 text-sm font-semibold text-emerald-700">{off}% off</span>
              </>
            )}
          </div>

          <p className="mt-5 leading-relaxed text-gray-600">{book.description}</p>

          <dl className="mt-5 grid max-w-md grid-cols-2 gap-x-6 gap-y-2 text-sm">
            <dt className="text-gray-500">Category</dt><dd className="font-medium">{book.category}</dd>
            <dt className="text-gray-500">Condition</dt><dd className="font-medium">{book.condition}</dd>
            <dt className="text-gray-500">Format</dt><dd className="font-medium">Paperback · English</dd>
            <dt className="text-gray-500">Availability</dt>
            <dd className="font-medium">{stock > 0 ? `${stock} cop${stock === 1 ? 'y' : 'ies'} in stock` : 'Out of stock'}</dd>
            {book.isUserListing && (<><dt className="text-gray-500">Listed on</dt><dd className="font-medium">{formatDate(book.addedAt)}</dd></>)}
          </dl>

          {own ? (
            <div className="mt-7 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm text-indigo-800">
              This is your own listing. You can <Link to={`/sell/edit/${book.id}`} className="font-semibold underline">edit it</Link> or manage it in{' '}
              <Link to="/dashboard/listings" className="font-semibold underline">My Listings</Link>.
            </div>
          ) : (
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-lg border border-gray-300">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="px-3 py-2.5 text-gray-600 hover:text-orange-500">
                  <Minus size={16} />
                </button>
                <span className="w-10 text-center text-sm font-semibold" aria-live="polite">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(stock, q + 1))} aria-label="Increase quantity" className="px-3 py-2.5 text-gray-600 hover:text-orange-500">
                  <Plus size={16} />
                </button>
              </div>
              <button
                onClick={() => addToCart('book', book.id, qty)}
                className="flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                <ShoppingCart size={17} /> Add to Cart
              </button>
              <button onClick={buyNow} className="rounded-lg bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-700">
                Buy Now
              </button>
              <button
                onClick={() => toggleWishlist('book', book.id)}
                aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-300 transition hover:border-red-300"
              >
                <Heart size={19} className={wished ? 'fill-red-500 text-red-500' : 'text-gray-600'} />
              </button>
            </div>
          )}

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-500">
            <li className="flex items-center gap-2"><Truck size={16} className="text-orange-500" /> Free delivery above ₹500</li>
            <li className="flex items-center gap-2"><ShieldCheck size={16} className="text-orange-500" /> Demo checkout, no real payment</li>
          </ul>

          <div className="mt-8 rounded-xl border border-gray-200 p-5">
            <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-900"><Store size={18} className="text-orange-500" /> Seller details</h3>
            {book.seller ? (
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-400 text-lg font-bold text-white">
                  {book.seller.name.charAt(0)}
                </span>
                <div className="text-sm">
                  <p className="font-semibold text-gray-900">{book.seller.name}</p>
                  {book.seller.city && <p className="flex items-center gap-1 text-gray-500"><MapPin size={13} /> {book.seller.city}</p>}
                  <p className="text-gray-500">Member since {book.seller.since}</p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-600">Sold and shipped by <span className="font-semibold">BookStore</span>. This is a brand-new copy.</p>
            )}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-5 font-serif text-2xl font-bold">Related Books</h2>
          <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
            {related.map((b) => <BookCard key={b.id} book={b} />)}
          </div>
        </section>
      )}
    </Container>
  )
}

export default BookDetails
