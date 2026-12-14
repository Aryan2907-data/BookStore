import React from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ShoppingCart, Heart, BookOpen, Download, ShieldCheck, Smartphone } from '../components/icons'
import BookCover from '../components/BookCover'
import BookCard from '../components/BookCard'
import { Container, DemoNotice, EmptyState, Stars } from '../components/ui'
import { useStore } from '../hooks/useStore'
import { formatPrice, discountPercent } from '../utils/format'

const EbookDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { ebooks, addToCart, inCart, isWished, toggleWishlist, ownsEbook } = useStore()
  const ebook = ebooks.find((e) => e.id === id)

  if (!ebook) {
    return (
      <Container className="py-16">
        <EmptyState icon={BookOpen} title="eBook not found" action={{ to: '/ebooks', label: 'Browse eBooks' }} />
      </Container>
    )
  }

  const owned = ownsEbook(ebook.id)
  const wished = isWished('ebook', ebook.id)
  const off = discountPercent(ebook.price, ebook.originalPrice)
  const related = ebooks.filter((e) => e.category === ebook.category && e.id !== ebook.id).slice(0, 4)
  const more = related.length ? related : ebooks.filter((e) => e.id !== ebook.id).slice(0, 4)

  const buyNow = () => {
    if (inCart('ebook', ebook.id) || addToCart('ebook', ebook.id)) navigate('/checkout')
  }

  return (
    <Container className="py-8">
      <nav className="mb-6 text-sm text-gray-500" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-orange-500">Home</Link> / <Link to="/ebooks" className="hover:text-orange-500">eBooks</Link> / {ebook.category}
      </nav>

      <div className="grid gap-10 md:grid-cols-[320px_1fr] lg:grid-cols-[380px_1fr]">
        <div className="self-start rounded-2xl bg-indigo-50 p-8">
          <div className="mx-auto max-w-[280px]"><BookCover book={ebook} ebook /></div>
        </div>

        <div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">eBook · PDF</span>
            <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">{ebook.category}</span>
            {owned && <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">In your library</span>}
          </div>
          <h1 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">{ebook.title}</h1>
          <p className="mt-1 text-gray-600">by <span className="font-medium text-gray-900">{ebook.author}</span></p>
          <div className="mt-2"><Stars rating={ebook.rating} /></div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-bold">{formatPrice(ebook.price)}</span>
            {off > 0 && (
              <>
                <span className="text-lg text-gray-400 line-through">{formatPrice(ebook.originalPrice)}</span>
                <span className="rounded bg-emerald-100 px-2 py-0.5 text-sm font-semibold text-emerald-700">{off}% off</span>
              </>
            )}
          </div>
          <p className="mt-5 leading-relaxed text-gray-600">{ebook.description}</p>

          <ul className="mt-5 space-y-2 text-sm text-gray-600">
            <li className="flex items-center gap-2"><Download size={16} className="text-indigo-500" /> Instant access after purchase</li>
            <li className="flex items-center gap-2"><Smartphone size={16} className="text-indigo-500" /> Read from My Library on any device</li>
            <li className="flex items-center gap-2"><ShieldCheck size={16} className="text-indigo-500" /> Demo purchase: no real payment</li>
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {owned ? (
              <Link to={`/read/${ebook.id}`} className="flex items-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700">
                <BookOpen size={17} /> Read Now
              </Link>
            ) : (
              <>
                <button onClick={() => addToCart('ebook', ebook.id)} className="flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600">
                  <ShoppingCart size={17} /> Add to Cart
                </button>
                <button onClick={buyNow} className="rounded-lg bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-700">
                  Buy Now (Demo)
                </button>
              </>
            )}
            <button onClick={() => toggleWishlist('ebook', ebook.id)} aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'} className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-300 hover:border-red-300">
              <Heart size={19} className={wished ? 'fill-red-500 text-red-500' : 'text-gray-600'} />
            </button>
          </div>

          <div className="mt-6"><DemoNotice>Demo mode: after purchase you get a clearly labelled demo reading page, not the real book file.</DemoNotice></div>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="mb-5 font-serif text-2xl font-bold">More eBooks</h2>
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
          {more.map((e) => <BookCard key={e.id} book={e} type="ebook" />)}
        </div>
      </section>
    </Container>
  )
}

export default EbookDetails
