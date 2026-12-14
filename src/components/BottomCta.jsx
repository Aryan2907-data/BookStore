import React from 'react'
import { Link } from 'react-router-dom'
import { Tag, Truck, ShieldCheck } from './icons'
import { Container } from './ui'

// "Sell Your Books" promotional section
const BottomCta = () => (
  <Container className="py-8">
    <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-gray-900 px-6 py-10 text-white sm:px-12 md:grid-cols-2">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-orange-400">Sell your books</p>
        <h2 className="mt-2 font-serif text-3xl font-bold leading-tight">Got books you no longer read? Turn them into cash.</h2>
        <p className="mt-3 max-w-md text-gray-300">
          List a book in under two minutes. Set your own price, add a cover, and manage everything from My Listings.
        </p>
        <Link to="/sell" className="mt-6 inline-block rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
          Start Selling
        </Link>
      </div>
      <ul className="space-y-4 text-sm">
        {[
          [Tag, 'You choose the price', 'Set your selling price and show the original price.'],
          [Truck, 'Reach more readers', 'Your listing appears in All Books for every buyer.'],
          [ShieldCheck, 'One account', 'The same account buys, sells and reads eBooks.'],
        ].map(([Icon, t, d]) => (
          <li key={t} className="flex gap-4 rounded-xl bg-white/5 p-4">
            <Icon size={22} className="mt-0.5 shrink-0 text-orange-400" />
            <div>
              <p className="font-semibold">{t}</p>
              <p className="text-gray-400">{d}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </Container>
)

export default BottomCta
