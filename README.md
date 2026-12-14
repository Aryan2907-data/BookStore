# BookStore – Online Book Buying and Selling Platform (Frontend)

React 19 + Vite + Tailwind CSS 4 + React Router + Lucide icons.
**Frontend-only demo**: all data is stored in the browser (`localStorage`). There is no backend, no real authentication and no real payment.

## Run the project

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (normally http://localhost:5173).

Production build check:

```bash
npm run build
npm run preview
```

## Demo account

Click **"Use demo account"** on the Login page, or log in with:

- Email: `demo@bookstore.com`
- Password: `demo123`

You can also create your own account on the Signup page (stored only in your browser).

## Features completed (frontend)

| Area | What works |
|---|---|
| Home | Navbar + search, hero, services, popular categories, featured / best-selling / recently added books, eBook promo, Sell promo, footer |
| All Books (`/books`) | Search (title/author), category, price range, condition filters, sort, add to cart, wishlist, view details |
| Book Details (`/books/:id`) | Full details, seller info (used books), quantity selector, Add to Cart, Buy Now, related books |
| Sell Books (`/sell`) | Validated form, cover by URL or image upload (resized), live preview, saved to localStorage |
| My Listings | List, edit (`/sell/edit/:id`), delete with confirmation |
| eBooks (`/ebooks`) | Separate catalogue, details page, Add to Cart, Buy Now (demo purchase) |
| My Library | Purchased eBooks, Read (demo reader), Download (clearly labelled demo placeholder file) |
| Cart | Add/remove, quantity +/-, subtotal, delivery fee, total, persisted |
| Checkout | Validated name/email/phone/address, demo payment method, order confirmation |
| My Orders | Orders saved per user |
| Login / Signup | Validated forms, demo auth in localStorage, logout, protected routes |
| Dashboard | Profile (editable), Orders, Listings, Library, Wishlist, Sign out |
| Empty states | Cart, wishlist, orders, listings, library, search results, 404 |

## Demo-only behaviour (be clear about this in the presentation)

- Login/signup is **not secure** (passwords are stored in the browser). Route protection is cosmetic.
- Checkout **does not charge anything**. Payment options are labelled "demo".
- The eBook reader shows **placeholder text**, and "Download" gives a **placeholder .txt**, not a real book file.
- Orders, listings, library, cart and wishlist exist only in this browser.
- Book covers for sample data are generated in the UI (no external images, so nothing can break offline).
- Ratings and "sold" counts are sample data.

## Needs backend integration next semester

1. Real authentication (JWT/sessions, password hashing) – replace `login/signup/logout` in `src/context/StoreContext.jsx`.
2. Books, eBooks and listings in a database (MongoDB) with real image upload (e.g. Cloudinary/S3) – replaces `src/data/books.js` and the listing actions.
3. Orders API and inventory/stock reduction when a book is bought.
4. Real payment gateway (e.g. Razorpay) and server-side order verification.
5. Secure eBook file storage, ownership check and real PDF/EPUB reader or download.
6. Seller ↔ buyer messaging, reviews/ratings, order status tracking, email notifications.
7. Server-side route protection and role checks.

## Project structure

```
src/
  App.jsx                routes
  context/StoreContext   all app state (auth, cart, wishlist, orders, listings, library) + localStorage
  hooks/useStore.js      hook to read the store
  services/storage.js    localStorage wrapper (replace with API calls later)
  data/books.js          sample books, eBooks, categories, demo user
  utils/                 formatting, validators, cart totals
  components/            Navbar, Footer, Layout, BookCard, BookCover, Hero, ...
  pages/                 Home, AllBooks, BookDetails, SellBook, Cart, Checkout, EBooks, ...
  pages/dashboard/       Profile, MyOrders, MyListings, MyLibrary, Wishlist
```

## Reset demo data

Open the browser console and run: `Object.keys(localStorage).filter(k=>k.startsWith('bookstore_')).forEach(k=>localStorage.removeItem(k))` then refresh.
