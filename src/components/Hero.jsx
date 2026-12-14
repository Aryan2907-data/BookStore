import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from './icons'
import { Container } from './ui'

const Hero = () => (
  <section className="bg-gradient-to-br from-orange-50 via-orange-100/70 to-amber-50">
    <Container className="grid items-center gap-8 py-10 md:grid-cols-2 md:py-14">
      <div>
        <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-orange-600 shadow-sm">
          New &amp; second-hand books · Paid eBooks
        </span>
        <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
          Sell. Read. Download.
          <br />
          <span className="text-orange-400">Repeat.</span>
        </h1>
        <p className="mt-4 max-w-md text-base text-gray-600">
          Your one-stop destination for buying books, selling your own books and downloading eBooks instantly.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            to="/books"
            className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
          >
            Explore Books <ArrowRight size={16} />
          </Link>
          <Link
            to="/sell"
            className="inline-flex items-center rounded-lg border border-orange-300 bg-white px-6 py-3 text-sm font-semibold text-orange-600 transition hover:bg-orange-50"
          >
            Sell Your Book
          </Link>
        </div>
        <dl className="mt-8 flex gap-8 text-sm">
          <div><dt className="text-gray-500">Titles</dt><dd className="text-xl font-bold text-gray-900">45+</dd></div>
          <div><dt className="text-gray-500">Categories</dt><dd className="text-xl font-bold text-gray-900">10</dd></div>
          <div><dt className="text-gray-500">eBooks</dt><dd className="text-xl font-bold text-gray-900">12</dd></div>
        </dl>
      </div>
      <div className="flex justify-center">
        <img src="/bg-removebg-preview.png" alt="Reader enjoying a book" className="max-h-72 w-auto object-contain sm:max-h-96" />
      </div>
    </Container>
  </section>
)

export default Hero
