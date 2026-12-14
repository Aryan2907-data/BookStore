import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { StoreProvider } from './context/StoreContext'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Categories from './components/Categories'
import AllBooks from './pages/AllBooks'
import BookDetails from './pages/BookDetails'
import EBooks from './pages/EBooks'
import EbookDetails from './pages/EbookDetails'
import EbookReader from './pages/EbookReader'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderConfirmation from './pages/OrderConfirmation'
import SellBook from './pages/SellBook'
import NotFound from './pages/NotFound'
import DashboardLayout from './pages/dashboard/DashboardLayout'
import Profile from './pages/dashboard/Profile'
import MyOrders from './pages/dashboard/MyOrders'
import MyListings from './pages/dashboard/MyListings'
import MyLibrary from './pages/dashboard/MyLibrary'
import Wishlist from './pages/dashboard/Wishlist'

const App = () => {
  return (
    <BrowserRouter>
      <StoreProvider>
        <Routes>
          <Route element={<Layout />}>
            {/* public */}
            <Route path="/" element={<Home />} />
            <Route path="/books" element={<AllBooks />} />
            <Route path="/AllBooks" element={<Navigate to="/books" replace />} />
            <Route path="/books/:id" element={<BookDetails />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/ebooks" element={<EBooks />} />
            <Route path="/ebooks/:id" element={<EbookDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* protected (frontend demo protection only) */}
            <Route element={<ProtectedRoute />}>
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-confirmation/:id" element={<OrderConfirmation />} />
              <Route path="/sell" element={<SellBook />} />
              <Route path="/sell/edit/:id" element={<SellBook />} />
              <Route path="/read/:id" element={<EbookReader />} />
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<Navigate to="profile" replace />} />
                <Route path="profile" element={<Profile />} />
                <Route path="orders" element={<MyOrders />} />
                <Route path="listings" element={<MyListings />} />
                <Route path="library" element={<MyLibrary />} />
                <Route path="wishlist" element={<Wishlist />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </StoreProvider>
    </BrowserRouter>
  )
}

export default App
