import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from './icons'
import BookCard from './BookCard'
import { Container } from './ui'

const BooksSection = ({ title, subtitle, books, type = 'book', viewAll = '/books', limit = 4 }) => (
  <Container className="py-8">
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <h2 className="font-serif text-2xl font-bold text-gray-900">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
      </div>
      <Link to={viewAll} className="flex shrink-0 items-center gap-1 text-sm font-semibold text-orange-500 hover:text-orange-600">
        View all <ArrowRight size={15} />
      </Link>
    </div>
    <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
      {books.slice(0, limit).map((b) => (
        <BookCard key={b.id} book={b} type={type} />
      ))}
    </div>
  </Container>
)

export default BooksSection
