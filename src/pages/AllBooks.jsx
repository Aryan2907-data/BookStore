import React, { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, BookOpen, X } from '../components/icons'
import BookCard from '../components/BookCard'
import { Container, EmptyState, PageHeader } from '../components/ui'
import { CATEGORIES, CONDITIONS } from '../data/books'
import { useStore } from '../hooks/useStore'
import { inputClass } from '../utils/format'

const PRICE_RANGES = [
  { id: 'all', label: 'Any price', test: () => true },
  { id: 'u300', label: 'Under ₹300', test: (p) => p < 300 },
  { id: '300-600', label: '₹300 – ₹600', test: (p) => p >= 300 && p <= 600 },
  { id: '600-1000', label: '₹600 – ₹1,000', test: (p) => p > 600 && p <= 1000 },
  { id: 'o1000', label: 'Above ₹1,000', test: (p) => p > 1000 },
]

const AllBooks = () => {
  const { books } = useStore()
  const [params, setParams] = useSearchParams()
  const [showFilters, setShowFilters] = useState(false)

  // URL is the single source of truth for search + category (so navbar search / category links work)
  const search = params.get('search') || ''
  const category = params.get('category') || 'All'
  const [price, setPrice] = useState('all')
  const [conditions, setConditions] = useState([])
  const [sort, setSort] = useState('relevance')

  const setParam = (key, value) => {
    const next = new URLSearchParams(params)
    if (value && value !== 'All') next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const toggleCondition = (c) =>
    setConditions((list) => (list.includes(c) ? list.filter((x) => x !== c) : [...list, c]))

  const clearAll = () => {
    setParams({}, { replace: true })
    setPrice('all')
    setConditions([])
    setSort('relevance')
  }

  const results = useMemo(() => {
    const q = search.trim().toLowerCase()
    const range = PRICE_RANGES.find((r) => r.id === price)
    let list = books.filter((b) => {
      const matchQ = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
      const matchC = category === 'All' || b.category === category
      const matchP = range.test(b.price)
      const matchCond = conditions.length === 0 || conditions.includes(b.condition)
      return matchQ && matchC && matchP && matchCond
    })
    list = [...list]
    if (sort === 'low') list.sort((a, b) => a.price - b.price)
    else if (sort === 'high') list.sort((a, b) => b.price - a.price)
    else if (sort === 'new') list.sort((a, b) => b.addedAt.localeCompare(a.addedAt))
    else if (sort === 'popular') list.sort((a, b) => b.sold - a.sold)
    return list
  }, [books, search, category, price, conditions, sort])

  const filtersActive = search || category !== 'All' || price !== 'all' || conditions.length > 0

  const filterPanel = (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 text-sm font-semibold text-gray-900">Category</h3>
        <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
          {['All', ...CATEGORIES.map((c) => c.name)].map((c) => (
            <button
              key={c}
              onClick={() => setParam('category', c)}
              className={`rounded-full px-3 py-1.5 text-left text-sm transition lg:rounded-lg ${
                category === c ? 'bg-orange-500 font-semibold text-white' : 'bg-gray-100 text-gray-700 hover:bg-orange-50'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-gray-900">Price</h3>
        <div className="space-y-1.5">
          {PRICE_RANGES.map((r) => (
            <label key={r.id} className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
              <input type="radio" name="price" checked={price === r.id} onChange={() => setPrice(r.id)} className="accent-orange-500" />
              {r.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-gray-900">Condition</h3>
        <div className="space-y-1.5">
          {CONDITIONS.map((c) => (
            <label key={c} className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" checked={conditions.includes(c)} onChange={() => toggleCondition(c)} className="accent-orange-500" />
              {c}
            </label>
          ))}
        </div>
      </div>

      {filtersActive && (
        <button onClick={clearAll} className="flex items-center gap-1 text-sm font-semibold text-orange-600 hover:underline">
          <X size={14} /> Clear all filters
        </button>
      )}
    </div>
  )

  return (
    <Container className="py-8">
      <PageHeader title="All Books" subtitle="New and second-hand books from BookStore and sellers" />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setParam('search', e.target.value)}
            placeholder="Search by title or author..."
            aria-label="Search books"
            className={`${inputClass(false)} pl-10`}
          />
        </div>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort books" className={`${inputClass(false)} sm:w-56`}>
          <option value="relevance">Sort: Featured</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="new">Newest first</option>
          <option value="popular">Most popular</option>
        </select>
        <button
          onClick={() => setShowFilters((s) => !s)}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 lg:hidden"
        >
          <SlidersHorizontal size={16} /> Filters
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[230px_1fr]">
        <aside className={`${showFilters ? 'block' : 'hidden'} rounded-xl border border-gray-200 p-4 lg:block lg:self-start lg:border-0 lg:p-0`}>
          {filterPanel}
        </aside>

        <section>
          <p className="mb-4 text-sm text-gray-500">
            Showing <span className="font-semibold text-gray-900">{results.length}</span> book{results.length === 1 ? '' : 's'}
            {category !== 'All' && <> in <span className="font-semibold text-gray-900">{category}</span></>}
            {search && <> for “{search}”</>}
          </p>
          {results.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title="No books found"
              text="Try a different search or remove some filters."
              action={{ to: '/books', label: 'Reset' }}
            />
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
              {results.map((b) => (
                <BookCard key={b.id} book={b} />
              ))}
            </div>
          )}
        </section>
      </div>
    </Container>
  )
}

export default AllBooks
