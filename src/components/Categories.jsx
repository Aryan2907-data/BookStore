import React from 'react'
import { Link } from 'react-router-dom'
import { CATEGORIES } from '../data/books'
import { iconByName } from './icons'
import { useStore } from '../hooks/useStore'
import { Container, PageHeader } from './ui'

// Reusable grid (limit = how many to show). Counts are computed from real data.
export const CategoryGrid = ({ limit }) => {
  const { books, ebooks } = useStore()
  const list = limit ? CATEGORIES.slice(0, limit) : CATEGORIES
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 xl:grid-cols-5">
      {list.map((c) => {
        const Icon = iconByName(c.icon)
        const n = books.filter((b) => b.category === c.name).length
        const e = ebooks.filter((b) => b.category === c.name).length
        return (
          <Link
            key={c.name}
            to={`/books?category=${encodeURIComponent(c.name)}`}
            className="flex h-36 flex-col items-center justify-center rounded-xl bg-orange-50 text-center transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="mb-3 text-orange-500">
              <Icon size={28} strokeWidth={1.8} />
            </div>
            <p className="text-sm font-semibold text-gray-800">{c.name}</p>
            <p className="mt-1.5 text-xs text-gray-500">
              {n} book{n === 1 ? '' : 's'}
              {e > 0 && ` · ${e} eBook${e === 1 ? '' : 's'}`}
            </p>
          </Link>
        )
      })}
    </div>
  )
}

const Categories = () => (
  <Container className="py-10">
    <PageHeader title="Browse by Category" subtitle="Pick a category to see all matching books." />
    <CategoryGrid />
  </Container>
)

export default Categories
