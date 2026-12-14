import React, { createContext, useCallback, useMemo, useRef, useState } from 'react'
import { SEED_BOOKS, SEED_EBOOKS, DEMO_USER } from '../data/books'
import { load, save } from '../services/storage'
import { computeTotals } from '../utils/cart'

export const StoreContext = createContext(null)

// State that is mirrored to localStorage on every change.
function useStored(key, fallback) {
  const [value, setValue] = useState(() => load(key, fallback))
  const ref = useRef(value)
  const set = useCallback(
    (updater) => {
      const next = typeof updater === 'function' ? updater(ref.current) : updater
      ref.current = next
      setValue(next)
      return save(key, next)
    },
    [key],
  )
  return [value, set]
}

const normEmail = (e) => (e || '').trim().toLowerCase()

export function StoreProvider({ children }) {
  // NOTE (demo): everything below lives in localStorage. For the backend version each
  // action becomes an API call and these arrays become server data.
  const [users, setUsers] = useStored('users', [DEMO_USER])
  const [session, setSession] = useStored('session', null) // logged-in email
  const [cart, setCart] = useStored('cart', [])
  const [wishlist, setWishlist] = useStored('wishlist', [])
  const [orders, setOrders] = useStored('orders', [])
  const [listings, setListings] = useStored('listings', [])
  const [library, setLibrary] = useStored('library', [])
  const [toasts, setToasts] = useState([])

  // ---------------------------------------------------------- toast
  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, message, type }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200)
  }, [])
  const dismissToast = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), [])

  // ------------------------------------------------------------ auth
  const user = useMemo(() => users.find((u) => u.email === session) || null, [users, session])

  const signup = ({ name, email, password }) => {
    const e = normEmail(email)
    if (users.some((u) => u.email === e)) return { ok: false, error: 'An account with this email already exists.' }
    const newUser = { name: name.trim(), email: e, password, phone: '', address: '', city: '', pincode: '', joinedAt: new Date().toISOString() }
    setUsers((u) => [...u, newUser])
    setSession(e)
    return { ok: true }
  }

  const login = (email, password) => {
    const e = normEmail(email)
    const found = users.find((u) => u.email === e)
    if (!found) return { ok: false, error: 'No account found with this email. Please sign up first.' }
    if (found.password !== password) return { ok: false, error: 'Incorrect password.' }
    setSession(e)
    return { ok: true }
  }

  const loginDemo = () => {
    if (!users.some((u) => u.email === DEMO_USER.email)) setUsers((u) => [...u, DEMO_USER])
    setSession(DEMO_USER.email)
  }

  const logout = () => setSession(null)

  const updateProfile = (patch) => {
    setUsers((list) => list.map((u) => (u.email === session ? { ...u, ...patch } : u)))
  }

  // ------------------------------------------------------- catalogue
  const books = useMemo(() => [...listings, ...SEED_BOOKS], [listings])
  const ebooks = SEED_EBOOKS

  const getItem = useCallback(
    (type, id) => (type === 'ebook' ? ebooks.find((b) => b.id === id) : books.find((b) => b.id === id)),
    [books, ebooks],
  )

  // ---------------------------------------------------------- library
  const myLibrary = useMemo(
    () =>
      library
        .filter((l) => l.email === session)
        .map((l) => ({ ...l, ebook: ebooks.find((e) => e.id === l.ebookId) }))
        .filter((l) => l.ebook),
    [library, session, ebooks],
  )
  const ownsEbook = (id) => !!session && library.some((l) => l.email === session && l.ebookId === id)

  // ------------------------------------------------------------- cart
  const cartLines = useMemo(
    () =>
      cart
        .map((c) => ({ ...c, item: getItem(c.type, c.id) }))
        .filter((l) => l.item),
    [cart, getItem],
  )
  const totals = useMemo(() => computeTotals(cartLines), [cartLines])
  const inCart = (type, id) => cart.some((c) => c.type === type && c.id === id)

  const isOwnListing = (item) => !!user && item.sellerEmail === user.email

  const addToCart = (type, id, qty = 1) => {
    const item = getItem(type, id)
    if (!item) return false
    if (type === 'book' && isOwnListing(item)) {
      showToast('This is your own listing, so you cannot buy it.', 'error')
      return false
    }
    if (type === 'ebook') {
      if (ownsEbook(id)) {
        showToast('You already own this eBook. Find it in My Library.', 'error')
        return false
      }
      if (inCart('ebook', id)) {
        showToast('This eBook is already in your cart.', 'error')
        return false
      }
      setCart((c) => [...c, { type, id, qty: 1 }])
      showToast(`"${item.title}" (eBook) added to cart`)
      return true
    }
    const stock = item.stock ?? 10
    const existing = cart.find((c) => c.type === type && c.id === id)
    const nextQty = (existing?.qty || 0) + qty
    if (nextQty > stock) {
      showToast(`Only ${stock} cop${stock === 1 ? 'y' : 'ies'} available.`, 'error')
      return false
    }
    setCart((c) =>
      existing ? c.map((x) => (x === existing ? { ...x, qty: nextQty } : x)) : [...c, { type, id, qty }],
    )
    showToast(`"${item.title}" added to cart`)
    return true
  }

  const updateQty = (type, id, qty) => {
    const item = getItem(type, id)
    if (!item || type === 'ebook') return
    const stock = item.stock ?? 10
    if (qty < 1) return
    if (qty > stock) {
      showToast(`Only ${stock} cop${stock === 1 ? 'y' : 'ies'} available.`, 'error')
      return
    }
    setCart((c) => c.map((x) => (x.type === type && x.id === id ? { ...x, qty } : x)))
  }

  const removeFromCart = (type, id) => setCart((c) => c.filter((x) => !(x.type === type && x.id === id)))

  // --------------------------------------------------------- wishlist
  const isWished = (type, id) => wishlist.some((w) => w.type === type && w.id === id)
  const toggleWishlist = (type, id) => {
    if (isWished(type, id)) {
      setWishlist((w) => w.filter((x) => !(x.type === type && x.id === id)))
      showToast('Removed from wishlist')
    } else {
      setWishlist((w) => [...w, { type, id }])
      showToast('Added to wishlist')
    }
  }
  const wishlistLines = useMemo(
    () => wishlist.map((w) => ({ ...w, item: getItem(w.type, w.id) })).filter((w) => w.item),
    [wishlist, getItem],
  )

  // ----------------------------------------------------------- orders
  const myOrders = useMemo(() => orders.filter((o) => o.email === session), [orders, session])

  // DEMO ONLY: no payment is processed. Backend: POST /api/orders
  const placeOrder = ({ customer, paymentMethod }) => {
    if (!user || cartLines.length === 0) return null
    const now = new Date()
    const order = {
      id: `BS-${now.getTime().toString().slice(-7)}${Math.floor(Math.random() * 90 + 10)}`,
      email: user.email,
      date: now.toISOString(),
      status: 'Placed (Demo order)',
      paymentMethod,
      customer,
      items: cartLines.map((l) => ({
        type: l.type,
        id: l.id,
        title: l.item.title,
        author: l.item.author,
        price: l.item.price,
        qty: l.qty,
        cover: l.item.cover || '',
        category: l.item.category,
      })),
      subtotal: totals.subtotal,
      shipping: totals.shipping,
      total: totals.total,
      hasPhysical: totals.hasPhysical,
    }
    setOrders((o) => [order, ...o])
    const bought = order.items.filter((i) => i.type === 'ebook')
    if (bought.length) {
      setLibrary((lib) => {
        const add = bought
          .filter((i) => !lib.some((l) => l.email === user.email && l.ebookId === i.id))
          .map((i) => ({ email: user.email, ebookId: i.id, purchasedAt: order.date, orderId: order.id }))
        return [...lib, ...add]
      })
    }
    setCart([])
    return order
  }

  // ---------------------------------------------------------- listings
  const myListings = useMemo(() => listings.filter((l) => l.sellerEmail === session), [listings, session])

  const addListing = (data) => {
    if (!user) return { ok: false, error: 'Please login first.' }
    const listing = {
      ...data,
      id: `l${Date.now()}`,
      sellerEmail: user.email,
      seller: { name: user.name, city: data.city || user.city || '', since: new Date(user.joinedAt).getFullYear() },
      addedAt: new Date().toISOString(),
      rating: 0,
      sold: 0,
      isUserListing: true,
    }
    const prev = listings
    const ok = setListings((l) => [listing, ...l])
    if (!ok) {
      setListings(prev)
      return { ok: false, error: 'Browser storage is full. Try a smaller cover image or an image URL.' }
    }
    return { ok: true, listing }
  }

  const updateListing = (id, patch) => {
    const prev = listings
    const ok = setListings((l) =>
      l.map((x) => (x.id === id ? { ...x, ...patch, seller: { ...x.seller, city: patch.city ?? x.seller.city } } : x)),
    )
    if (!ok) {
      setListings(prev)
      return { ok: false, error: 'Browser storage is full. Try a smaller cover image or an image URL.' }
    }
    return { ok: true }
  }

  const deleteListing = (id) => {
    setListings((l) => l.filter((x) => x.id !== id))
    setCart((c) => c.filter((x) => !(x.type === 'book' && x.id === id)))
    setWishlist((w) => w.filter((x) => !(x.type === 'book' && x.id === id)))
  }

  const value = {
    user, signup, login, loginDemo, logout, updateProfile,
    books, ebooks, getItem,
    cartLines, totals, cartCount: totals.count, inCart, addToCart, updateQty, removeFromCart,
    wishlistLines, wishlistCount: wishlistLines.length, isWished, toggleWishlist,
    myOrders, placeOrder,
    myListings, addListing, updateListing, deleteListing, isOwnListing,
    myLibrary, ownsEbook,
    toasts, showToast, dismissToast,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
