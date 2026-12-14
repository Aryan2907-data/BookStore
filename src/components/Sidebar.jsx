import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { UserRound, Package, Store, Library, Heart, LogOut, ArrowRight } from './icons'
import { useStore } from '../hooks/useStore'

const items = [
  { to: '/dashboard/profile', label: 'My Profile', icon: UserRound },
  { to: '/dashboard/orders', label: 'My Orders', icon: Package },
  { to: '/dashboard/listings', label: 'My Listings', icon: Store },
  { to: '/dashboard/library', label: 'My Library', icon: Library },
  { to: '/dashboard/wishlist', label: 'My Wishlist', icon: Heart },
]

// Dashboard sidebar (vertical on desktop, scrollable tabs on mobile)
const Sidebar = () => {
  const { user, logout, showToast } = useStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    showToast('You have been logged out')
    navigate('/')
  }

  return (
    <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
      <div className="mb-4 hidden items-center gap-3 rounded-xl bg-orange-50 p-4 lg:flex">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-400 text-lg font-bold text-white">{user.name.charAt(0).toUpperCase()}</span>
        <div className="min-w-0">
          <p className="truncate font-semibold text-gray-900">{user.name}</p>
          <p className="truncate text-xs text-gray-500">{user.email}</p>
        </div>
      </div>
      <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0" aria-label="Account">
        {items.map((i) => (
          <NavLink
            key={i.to}
            to={i.to}
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                isActive ? 'bg-orange-500 text-white' : 'text-gray-600 hover:bg-orange-50 hover:text-orange-600'
              }`
            }
          >
            <i.icon size={17} /> {i.label}
          </NavLink>
        ))}
        <NavLink to="/sell" className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg px-3.5 py-2.5 text-sm font-medium text-gray-600 hover:bg-orange-50 hover:text-orange-600">
          <ArrowRight size={17} /> Sell a Book
        </NavLink>
        <button onClick={handleLogout} className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg px-3.5 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 lg:mt-3">
          <LogOut size={17} /> Sign out
        </button>
      </nav>
    </aside>
  )
}

export default Sidebar
