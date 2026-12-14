import React from 'react'
import { Link } from 'react-router-dom'
import { Smartphone, Library, Download } from './icons'
import { Container } from './ui'

// eBook promotional section
const EbookPromo = () => (
  <Container className="py-8">
    <div className="grid items-center gap-8 rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-10 text-white sm:px-12 md:grid-cols-2">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-200">Paid eBooks</p>
        <h2 className="mt-2 font-serif text-3xl font-bold leading-tight">Buy once. Read anytime from My Library.</h2>
        <p className="mt-3 max-w-md text-indigo-100">
          Purchased eBooks appear in your personal library instantly, with a built-in reading page. (Demo purchase, no real payment.)
        </p>
        <Link to="/ebooks" className="mt-6 inline-block rounded-lg bg-white px-6 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50">
          Browse eBooks
        </Link>
      </div>
      <div className="grid gap-3 text-sm sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
        {[
          [Download, 'Instant access', 'Available right after checkout'],
          [Library, 'My Library', 'All your eBooks in one place'],
          [Smartphone, 'Any screen', 'Read on phone, tablet or laptop'],
        ].map(([Icon, t, d]) => (
          <div key={t} className="rounded-xl bg-white/10 p-4">
            <Icon size={22} className="mb-2 text-indigo-200" />
            <p className="font-semibold">{t}</p>
            <p className="text-indigo-100">{d}</p>
          </div>
        ))}
      </div>
    </div>
  </Container>
)

export default EbookPromo
