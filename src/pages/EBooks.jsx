import React, { useMemo, useState } from 'react'
import { Search, BookOpen } from '../components/icons'
import BookCard from '../components/BookCard'
import { Container, EmptyState, PageHeader } from '../components/ui'
import { CATEGORIES } from '../data/books'
import { useStore } from '../hooks/useStore'
import { inputClass } from '../utils/format'

const EBooks = () => {
  const { ebooks } = useStore()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')

  const cats = useMemo(() => ['All', ...CATEGORIES.map((c) => c.name).filter((n) => ebooks.some((e) => e.category === n))], [ebooks])

  const results = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = ebooks.filter(
      (e) => (category === 'All' || e.category === category) && (!q || e.title.toLowerCase().includes(q) || e.author.toLowerCase().includes(q)),
    )
    if (sort === 'low') list.sort((a, b) => a.price - b.price)
    else if (sort === 'high') list.sort((a, b) => b.price - a.price)
    else if (sort === 'popular') list.sort((a, b) => b.sold - a.sold)
    return list
  }, [ebooks, search, category, sort])

  return (
    <>
      <section className="bg-gradient-to-r from-indigo-600 to-violet-600 py-10 text-white">
        <Container>
          <h1 className="font-serif text-3xl font-bold sm:text-4xl">eBook Store</h1>
          <p className="mt-2 max-w-xl text-indigo-100">Buy digital editions and read them from My Library. Purchases here are demo-only.</p>
        </Container>
      </section>
      <Container className="py-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search eBooks by title or author..." aria-label="Search eBooks" className={`${inputClass(false)} pl-10`} />
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort eBooks" className={`${inputClass(false)} sm:w-56`}>
            <option value="featured">Sort: Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="popular">Most popular</option>
          </select>
        </div>
        <div className="mb-6 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button key={c} onClick={() => setCategory(c)} className={`rounded-full px-4 py-1.5 text-sm transition ${category === c ? 'bg-orange-500 font-semibold text-white' : 'bg-gray-100 text-gray-700 hover:bg-orange-50'}`}>
              {c}
            </button>
          ))}
        </div>
        {results.length === 0 ? (
          <PageEmpty />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {results.map((e) => <BookCard key={e.id} book={e} type="ebook" />)}
          </div>
        )}
      </Container>
    </>
  )
}

const PageEmpty = () => (
  <EmptyState icon={BookOpen} title="No eBooks found" text="Try another search or category." action={{ to: '/ebooks', label: 'Reset' }} />
)

export default EBooks
