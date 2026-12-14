import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Download, Lock } from '../components/icons'
import { Container, DemoNotice, EmptyState } from '../components/ui'
import { useStore } from '../hooks/useStore'

// DEMO READER: shows clearly labelled placeholder text, NOT the real book content.
// Backend version: stream the purchased PDF from secure storage after verifying ownership.
const EbookReader = () => {
  const { id } = useParams()
  const { ebooks, ownsEbook, user, myLibrary, showToast } = useStore()
  const [size, setSize] = useState(17)
  const ebook = ebooks.find((e) => e.id === id)

  if (!ebook || !ownsEbook(id)) {
    return (
      <Container className="py-16">
        <EmptyState
          icon={Lock}
          title="This eBook is not in your library"
          text="Purchase the eBook to read it here."
          action={{ to: ebook ? `/ebooks/${ebook.id}` : '/ebooks', label: 'View eBook' }}
          secondary={{ to: '/dashboard/library', label: 'Go to My Library' }}
        />
      </Container>
    )
  }

  const record = myLibrary.find((l) => l.ebookId === id)

  const downloadDemo = () => {
    const text = [
      'BOOKSTORE DEMO FILE',
      '===================',
      `eBook: ${ebook.title} by ${ebook.author}`,
      `Licensed to: ${user.email}`,
      `Order: ${record?.orderId || '-'}`,
      '',
      'This is a placeholder created by the frontend demo. It is NOT the actual book.',
      'In the full version, the purchased PDF would be downloaded from secure server storage.',
    ].join('\n')
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `${ebook.title.replace(/[^a-z0-9]+/gi, '-')}-DEMO-placeholder.txt`
    a.click()
    URL.revokeObjectURL(url)
    showToast('Demo placeholder file downloaded')
  }

  const chapters = [
    {
      title: 'Demo Reading Page',
      body: [
        `You are viewing the demo reader for “${ebook.title}”. The text below is placeholder content written for this college project. It is not taken from the real book.`,
        'When the backend is connected, this page will load the purchased PDF or EPUB for the signed-in user, after the server confirms that the purchase belongs to them.',
      ],
    },
    {
      title: 'Chapter 1 · Sample Placeholder',
      body: [
        'Reading is a habit that grows with attention. A quiet corner, a comfortable chair and a few uninterrupted pages are often all it takes to begin. This paragraph only demonstrates how long-form text would look in the reader, with adjustable size and comfortable line spacing.',
        'A good reading layout keeps lines short, margins generous and contrast high. Use the A− and A+ buttons above to change the text size and see the page adapt.',
        'Every purchased eBook in My Library opens in this same reader, so users can return to it from any device after logging in.',
      ],
    },
  ]

  return (
    <div className="bg-amber-50/50 py-8">
      <Container className="max-w-3xl">
        <Link to="/dashboard/library" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-orange-600">
          <ArrowLeft size={16} /> Back to My Library
        </Link>

        <div className="mb-5"><DemoNotice>DEMO READER: placeholder text only. The real book file is not included in this frontend project.</DemoNotice></div>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-serif text-2xl font-bold">{ebook.title}</h1>
            <p className="text-sm text-gray-500">{ebook.author}</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setSize((s) => Math.max(13, s - 2))} className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-semibold hover:border-orange-400">A−</button>
            <button onClick={() => setSize((s) => Math.min(26, s + 2))} className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-semibold hover:border-orange-400">A+</button>
            <button onClick={downloadDemo} className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600">
              <Download size={15} /> Download (Demo)
            </button>
          </div>
        </div>

        <article className="rounded-2xl border border-amber-100 bg-white p-6 shadow-sm sm:p-10" style={{ fontSize: size, lineHeight: 1.8 }}>
          {chapters.map((c) => (
            <section key={c.title} className="mb-8 last:mb-0">
              <h2 className="mb-3 font-serif text-[1.4em] font-bold">{c.title}</h2>
              {c.body.map((p, i) => <p key={i} className="mb-4 font-serif text-gray-800">{p}</p>)}
            </section>
          ))}
        </article>
      </Container>
    </div>
  )
}

export default EbookReader
