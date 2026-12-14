import React, { useMemo } from 'react'
import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import BooksSection from '../components/BooksSection'
import BottomCta from '../components/BottomCta'
import EbookPromo from '../components/EbookPromo'
import { CategoryGrid } from '../components/Categories'
import { Container } from '../components/ui'
import { Link } from 'react-router-dom'
import { ArrowRight } from '../components/icons'
import { useStore } from '../hooks/useStore'

const Home = () => {
  const { books, ebooks } = useStore()

  const featured = useMemo(() => books.filter((b) => b.featured).slice(0, 8), [books])
  const bestSellers = useMemo(() => [...books].sort((a, b) => b.sold - a.sold).slice(0, 4), [books])
  const recent = useMemo(() => [...books].sort((a, b) => b.addedAt.localeCompare(a.addedAt)).slice(0, 4), [books])
  const topEbooks = useMemo(() => ebooks.filter((e) => e.featured), [ebooks])

  return (
    <>
      <Hero />
      <ServiceCard />

      <Container className="py-4">
        <div className="mb-5 flex items-end justify-between">
          <h2 className="font-serif text-2xl font-bold text-gray-900">Popular Categories</h2>
          <Link to="/categories" className="flex items-center gap-1 text-sm font-semibold text-orange-500 hover:text-orange-600">
            All categories <ArrowRight size={15} />
          </Link>
        </div>
        <CategoryGrid limit={5} />
      </Container>

      <BooksSection title="Featured Books" subtitle="Hand-picked reads for students and book lovers" books={featured} limit={4} />
      <BooksSection title="Best Selling Books" subtitle="What most readers are buying right now" books={bestSellers} />
      <EbookPromo />
      <BooksSection title="Top eBooks" subtitle="Instant digital editions (demo purchase)" books={topEbooks} type="ebook" viewAll="/ebooks" />
      <BooksSection title="Recently Added" subtitle="Fresh listings, including second-hand books from sellers" books={recent} />
      <BottomCta />
    </>
  )
}

export default Home
