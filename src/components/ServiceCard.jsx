import React from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Store, Download } from './icons'
import { Container } from './ui'

const services = [
  { icon: BookOpen, title: 'Book Purchasing', text: 'Buy new and used books from verified sellers at the best prices.', to: '/books', cta: 'Shop Now' },
  { icon: Store, title: 'Book Selling', text: 'List your old books and reach thousands of readers.', to: '/sell', cta: 'Sell your Book' },
  { icon: Download, title: 'eBooks', text: 'Buy eBooks and read them anytime from My Library.', to: '/ebooks', cta: 'Browse eBooks' },
]

const ServiceCard = () => (
  <Container className="-mt-0 py-10">
    <div className="grid gap-5 md:grid-cols-3">
      {services.map((s) => (
        <div key={s.title} className="rounded-2xl border border-gray-200 bg-white p-6 transition hover:border-orange-300 hover:shadow-md">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-500">
            <s.icon size={22} />
          </div>
          <h3 className="text-lg font-bold text-gray-900">{s.title}</h3>
          <p className="mt-1.5 text-sm text-gray-500">{s.text}</p>
          <Link
            to={s.to}
            className="mt-5 inline-block rounded-lg border-2 border-orange-400 px-4 py-1.5 text-sm font-semibold text-orange-500 transition hover:bg-orange-400 hover:text-white"
          >
            {s.cta}
          </Link>
        </div>
      ))}
    </div>
  </Container>
)

export default ServiceCard
