import React from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Download, Library } from '../../components/icons'
import BookCover from '../../components/BookCover'
import { EmptyState, PageHeader } from '../../components/ui'
import { useStore } from '../../hooks/useStore'
import { formatDate } from '../../utils/format'

const MyLibrary = () => {
  const { myLibrary, user, showToast } = useStore()

  const download = (l) => {
    const text = [
      'BOOKSTORE DEMO FILE',
      `eBook: ${l.ebook.title} by ${l.ebook.author}`,
      `Licensed to: ${user.email}`,
      '',
      'This is a placeholder created by the frontend demo. It is NOT the actual book.',
    ].join('\n')
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `${l.ebook.title.replace(/[^a-z0-9]+/gi, '-')}-DEMO-placeholder.txt`
    a.click()
    URL.revokeObjectURL(url)
    showToast('Demo placeholder file downloaded')
  }

  return (
    <div>
      <PageHeader title="My Library" subtitle="eBooks you have purchased (demo)" />
      {myLibrary.length === 0 ? (
        <EmptyState icon={Library} title="Your library is empty" text="Buy an eBook and it will appear here instantly." action={{ to: '/ebooks', label: 'Browse eBooks' }} />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {myLibrary.map((l) => (
            <li key={l.ebookId} className="flex flex-col rounded-xl border border-gray-200 p-4">
              <div className="flex gap-4">
                <div className="w-20 shrink-0"><BookCover book={l.ebook} ebook /></div>
                <div className="min-w-0">
                  <Link to={`/ebooks/${l.ebookId}`} className="line-clamp-2 font-semibold text-gray-900 hover:text-orange-600">{l.ebook.title}</Link>
                  <p className="text-sm text-gray-500">{l.ebook.author}</p>
                  <p className="mt-1 text-xs text-gray-400">Purchased {formatDate(l.purchasedAt)}</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Link to={`/read/${l.ebookId}`} className="flex items-center justify-center gap-1.5 rounded-lg bg-orange-500 px-3 py-2 text-sm font-semibold text-white hover:bg-orange-600">
                  <BookOpen size={15} /> Read
                </Link>
                <button onClick={() => download(l)} className="flex items-center justify-center gap-1.5 rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700 hover:border-orange-400 hover:text-orange-600">
                  <Download size={15} /> Download
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default MyLibrary
