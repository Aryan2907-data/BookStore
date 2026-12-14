import React, { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  ShoppingCart, Heart, User, Search, Menu, X, ChevronDown, LogOut, Package, Library, Pencil, Store, UserRound,
} from './icons'
import { useStore } from '../hooks/useStore'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/books', label: 'Books' },
  { to: '/ebooks', label: 'eBooks' },
  { to: '/categories', label: 'Categories' },
  { to: '/sell', label: 'Sell Books' },
]

const linkClass = ({ isActive }) =>
  `text-sm font-medium transition hover:text-orange-500 ${isActive ? 'text-orange-500' : 'text-gray-700'}`

const Navbar = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout, cartCount, wishlistCount, showToast } = useStore()
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const [q, setQ] = useState('')
  const menuRef = useRef(null)

  // close menus when the route changes
  useEffect(() => {
    setOpen(false)
    setMenu(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    const onDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenu(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [])

  const submitSearch = (e) => {
    e.preventDefault()
    navigate(`/books?search=${encodeURIComponent(q.trim())}`)
    setOpen(false)
  }

  const handleLogout = () => {
    logout()
    setMenu(false)
    showToast('You have been logged out')
    navigate('/')
  }

  const searchForm = (cls) => (
    <form onSubmit={submitSearch} role="search" className={cls}>
      <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
      <input
        name="search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search by title or author..."
        aria-label="Search books"
        className="h-10 w-full rounded-full bg-gray-100 pl-10 pr-4 text-sm outline-none ring-orange-300 transition focus:bg-white focus:ring-2"
      />
    </form>
  )

  const iconBtn = 'relative flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-orange-50 hover:text-orange-500'
  const badge = 'absolute -right-0.5 -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white'

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="shrink-0 text-2xl font-bold tracking-tight text-gray-900">
          Book<span className="text-orange-400">Store</span>
        </Link>

        <nav className="ml-4 hidden items-center gap-6 lg:flex" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        {searchForm('relative mx-auto hidden w-full max-w-md md:block')}

        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <Link to="/dashboard/wishlist" className={iconBtn} title="Wishlist" aria-label="Wishlist">
            <Heart size={21} />
            {wishlistCount > 0 && <span className={badge}>{wishlistCount}</span>}
          </Link>
          <Link to="/cart" className={iconBtn} title="Shopping Cart" aria-label="Shopping Cart">
            <ShoppingCart size={21} />
            {cartCount > 0 && <span className={badge}>{cartCount}</span>}
          </Link>

          {user ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenu((m) => !m)}
                className="ml-1 flex items-center gap-2 rounded-full border border-gray-200 py-1 pl-1 pr-2.5 text-sm font-medium text-gray-700 transition hover:border-orange-300"
                aria-haspopup="menu"
                aria-expanded={menu}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-400 text-xs font-bold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <span className="hidden max-w-[90px] truncate sm:block">{user.name.split(' ')[0]}</span>
                <ChevronDown size={15} />
              </button>
              {menu && (
                <div role="menu" className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-gray-200 bg-white py-1 shadow-xl">
                  <div className="border-b border-gray-100 px-4 py-2.5">
                    <p className="truncate text-sm font-semibold text-gray-900">{user.name}</p>
                    <p className="truncate text-xs text-gray-500">{user.email}</p>
                  </div>
                  {[
                    { to: '/dashboard/profile', label: 'My Profile', icon: UserRound },
                    { to: '/dashboard/orders', label: 'My Orders', icon: Package },
                    { to: '/dashboard/listings', label: 'My Listings', icon: Store },
                    { to: '/dashboard/library', label: 'My Library', icon: Library },
                    { to: '/dashboard/wishlist', label: 'My Wishlist', icon: Heart },
                    { to: '/sell', label: 'Sell a Book', icon: Pencil },
                  ].map((m) => (
                    <Link key={m.to} to={m.to} role="menuitem" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600">
                      <m.icon size={16} /> {m.label}
                    </Link>
                  ))}
                  <button onClick={handleLogout} role="menuitem" className="flex w-full items-center gap-3 border-t border-gray-100 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50">
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="ml-1 hidden items-center gap-2 sm:flex">
              <Link to="/login" className="rounded-lg px-3.5 py-2 text-sm font-semibold text-gray-700 hover:text-orange-500">
                Login
              </Link>
              <Link to="/signup" className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600">
                Sign up
              </Link>
            </div>
          )}

          <button onClick={() => setOpen((o) => !o)} className={`${iconBtn} lg:hidden`} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-gray-100 bg-white px-4 pb-4 pt-3 lg:hidden">
          {searchForm('relative mb-3 md:hidden')}
          <nav className="flex flex-col" aria-label="Mobile">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `rounded-lg px-3 py-2.5 text-sm font-medium ${isActive ? 'bg-orange-50 text-orange-600' : 'text-gray-700'}`}>
                {l.label}
              </NavLink>
            ))}
            {!user && (
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Link to="/login" className="rounded-lg border border-gray-300 py-2.5 text-center text-sm font-semibold text-gray-700">Login</Link>
                <Link to="/signup" className="rounded-lg bg-orange-500 py-2.5 text-center text-sm font-semibold text-white">Sign up</Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar
