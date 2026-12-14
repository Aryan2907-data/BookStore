import React, { useState } from 'react'

// Generated covers are used for sample data (always works offline, never a broken image).
// User-supplied covers (URL / uploaded image) are shown as <img> with automatic fallback.
const PALETTES = [
  ['#fb923c', '#9a3412'],
  ['#0f766e', '#134e4a'],
  ['#4f46e5', '#1e1b4b'],
  ['#be123c', '#4c0519'],
  ['#0369a1', '#082f49'],
  ['#65a30d', '#1a2e05'],
  ['#7c3aed', '#2e1065'],
  ['#b45309', '#451a03'],
  ['#0e7490', '#083344'],
  ['#475569', '#0f172a'],
]

function hash(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0
  return h
}

export default function BookCover({ book, className = '', ebook = false }) {
  const [failed, setFailed] = useState(false)

  if (book.cover && !failed) {
    return (
      <img
        src={book.cover}
        alt={`Cover of ${book.title}`}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`aspect-[2/3] w-full rounded-md object-cover shadow-md ${className}`}
      />
    )
  }

  const [from, to] = PALETTES[hash(book.title + book.author) % PALETTES.length]

  return (
    <div
      role="img"
      aria-label={`Cover of ${book.title} by ${book.author}`}
      className={`relative aspect-[2/3] w-full overflow-hidden rounded-md shadow-md ${className}`}
      style={{ background: `linear-gradient(150deg, ${from}, ${to})`, containerType: 'inline-size' }}
    >
      <div className="absolute inset-y-0 left-0 w-[7%] bg-black/25" />
      <div className="absolute inset-y-0 left-[7%] w-px bg-white/20" />
      <div className="absolute -right-[20%] -top-[10%] h-[55%] w-[70%] rounded-full bg-white/10" />
      <div className="relative flex h-full flex-col justify-between p-[12%] pl-[16%] text-white">
        <p style={{ fontSize: '6.5cqw' }} className="font-semibold uppercase tracking-widest text-white/80">
          {ebook ? 'eBook' : book.category}
        </p>
        <div>
          <p
            style={{ fontSize: '12cqw', lineHeight: 1.15 }}
            className="line-clamp-4 font-serif font-bold"
          >
            {book.title}
          </p>
          <div className="my-[6%] h-0.5 w-[22%] bg-white/70" />
          <p style={{ fontSize: '7cqw' }} className="line-clamp-2 text-white/90">
            {book.author}
          </p>
        </div>
      </div>
    </div>
  )
}
