import React, { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import Toasts from './Toasts'

const Layout = () => {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900">
      <div className="bg-gray-900 px-4 py-1.5 text-center text-xs text-gray-300">
        Demo project: frontend only. Payments and logins are simulated and data is stored in your browser.
      </div>
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toasts />
    </div>
  )
}

export default Layout
