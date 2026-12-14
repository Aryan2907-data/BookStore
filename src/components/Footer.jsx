import React from 'react'
import { Link } from 'react-router-dom'
import { Mail, MapPin } from './icons'
import { Container } from './ui'

const col = (title, items) => (
  <div>
    <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-300">{title}</h4>
    <ul className="space-y-2 text-sm text-gray-400">
      {items.map(([to, label]) => (
        <li key={to + label}>
          <Link to={to} className="transition hover:text-orange-400">{label}</Link>
        </li>
      ))}
    </ul>
  </div>
)

const Footer = () => (
  <footer className="mt-16 bg-gray-900 text-gray-300">
    <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <p className="text-2xl font-bold text-white">
          Book<span className="text-orange-400">Store</span>
        </p>
        <p className="mt-3 max-w-xs text-sm text-gray-400">
          Buy new and second-hand books, sell your own, and read paid eBooks from your personal library.
        </p>
        <p className="mt-4 flex items-center gap-2 text-sm text-gray-400"><Mail size={15} /> support@bookstore.demo</p>
        <p className="mt-2 flex items-center gap-2 text-sm text-gray-400"><MapPin size={15} /> India (demo address)</p>
      </div>
      {col('Shop', [['/books', 'All Books'], ['/ebooks', 'eBooks'], ['/categories', 'Categories'], ['/cart', 'Cart']])}
      {col('Sell & Read', [['/sell', 'Sell Your Books'], ['/dashboard/listings', 'My Listings'], ['/dashboard/library', 'My Library'], ['/dashboard/wishlist', 'Wishlist']])}
      {col('Account', [['/login', 'Login'], ['/signup', 'Sign up'], ['/dashboard/profile', 'My Profile'], ['/dashboard/orders', 'My Orders']])}
    </Container>
    <div className="border-t border-gray-800 py-5 text-center text-xs text-gray-500">
      <Container>
        © {new Date().getFullYear()} BookStore. College project (frontend demo): no real payments, no real accounts, sample data only.
      </Container>
    </div>
  </footer>
)

export default Footer
