import React, { useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Upload, Info, BookOpen } from '../components/icons'
import BookCover from '../components/BookCover'
import { Container, EmptyState, Field, PageHeader } from '../components/ui'
import { CATEGORIES, CONDITIONS } from '../data/books'
import { useStore } from '../hooks/useStore'
import { inputClass } from '../utils/format'
import { isUrlOrData } from '../utils/validators'

const empty = {
  title: '', author: '', description: '', category: '', condition: '',
  price: '', originalPrice: '', stock: '1', city: '', cover: '',
}

// Resize uploaded image so it fits comfortably in localStorage.
function fileToDataUrl(file, maxW = 360) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('read'))
    reader.onload = () => {
      const img = new window.Image()
      img.onerror = () => reject(new Error('img'))
      img.onload = () => {
        const scale = Math.min(1, maxW / img.width)
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.8))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

const SellBook = () => {
  const { id } = useParams() // present when editing
  const navigate = useNavigate()
  const { user, myListings, addListing, updateListing, showToast } = useStore()
  const existing = id ? myListings.find((l) => l.id === id) : null

  const [form, setForm] = useState(() =>
    existing
      ? {
          title: existing.title, author: existing.author, description: existing.description,
          category: existing.category, condition: existing.condition, price: String(existing.price),
          originalPrice: String(existing.originalPrice), stock: String(existing.stock),
          city: existing.seller?.city || '', cover: existing.cover || '',
        }
      : { ...empty, city: user?.city || '' },
  )
  const [errors, setErrors] = useState({})
  const [coverMode, setCoverMode] = useState(existing?.cover?.startsWith('data:') ? 'upload' : 'url')
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef(null)

  if (id && !existing) {
    return (
      <Container className="py-16">
        <EmptyState icon={BookOpen} title="Listing not found" text="You can only edit your own listings." action={{ to: '/dashboard/listings', label: 'Go to My Listings' }} />
      </Container>
    )
  }

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const onFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setErrors((er) => ({ ...er, cover: 'Please choose an image file (JPG, PNG or WebP).' }))
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((er) => ({ ...er, cover: 'Image is too large (max 5 MB).' }))
      return
    }
    setUploading(true)
    try {
      const data = await fileToDataUrl(file)
      setForm((f) => ({ ...f, cover: data }))
      setErrors((er) => ({ ...er, cover: undefined }))
    } catch {
      setErrors((er) => ({ ...er, cover: 'Could not read this image. Try another file.' }))
    } finally {
      setUploading(false)
    }
  }

  const validate = () => {
    const er = {}
    if (form.title.trim().length < 2) er.title = 'Enter the book title.'
    if (form.author.trim().length < 2) er.author = 'Enter the author name.'
    if (form.description.trim().length < 20) er.description = 'Description must be at least 20 characters.'
    if (!form.category) er.category = 'Select a category.'
    if (!form.condition) er.condition = 'Select the condition.'
    const price = Number(form.price)
    const orig = Number(form.originalPrice)
    if (!form.price || !(price > 0)) er.price = 'Enter a valid selling price.'
    if (!form.originalPrice || !(orig > 0)) er.originalPrice = 'Enter the original (MRP) price.'
    else if (price > orig) er.price = 'Selling price cannot be more than the original price.'
    const stock = Number(form.stock)
    if (!Number.isInteger(stock) || stock < 1 || stock > 50) er.stock = 'Copies must be a whole number from 1 to 50.'
    if (form.cover && !isUrlOrData(form.cover)) er.cover = 'Image URL must start with http:// or https://'
    setErrors(er)
    return Object.keys(er).length === 0
  }

  const submit = (e) => {
    e.preventDefault()
    if (!validate()) {
      showToast('Please fix the highlighted fields.', 'error')
      return
    }
    const data = {
      title: form.title.trim(), author: form.author.trim(), description: form.description.trim(),
      category: form.category, condition: form.condition, price: Number(form.price),
      originalPrice: Number(form.originalPrice), stock: Number(form.stock), city: form.city.trim(),
      cover: form.cover.trim(),
    }
    const res = existing ? updateListing(existing.id, data) : addListing(data)
    if (!res.ok) {
      showToast(res.error, 'error')
      return
    }
    showToast(existing ? 'Listing updated successfully' : 'Your book is now listed for sale!')
    navigate('/dashboard/listings')
  }

  const preview = {
    title: form.title || 'Book title', author: form.author || 'Author name',
    category: form.category || 'Category', cover: form.cover,
  }

  return (
    <Container className="py-8">
      <PageHeader
        title={existing ? 'Edit Listing' : 'Sell Your Book'}
        subtitle="Your listing appears in All Books for every buyer. Data is saved in this browser (demo)."
      />

      <form onSubmit={submit} noValidate className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-5 rounded-2xl border border-gray-200 p-5 sm:p-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Book title *" error={errors.title} htmlFor="title">
              <input id="title" value={form.title} onChange={set('title')} className={inputClass(errors.title)} placeholder="e.g. Clean Code" />
            </Field>
            <Field label="Author *" error={errors.author} htmlFor="author">
              <input id="author" value={form.author} onChange={set('author')} className={inputClass(errors.author)} placeholder="e.g. Robert C. Martin" />
            </Field>
          </div>

          <Field label="Description *" error={errors.description} htmlFor="description" hint="Mention edition, highlighting/notes, any damage.">
            <textarea id="description" rows={4} value={form.description} onChange={set('description')} className={inputClass(errors.description)} placeholder="Describe the book and its condition..." />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Category *" error={errors.category} htmlFor="category">
              <select id="category" value={form.category} onChange={set('category')} className={inputClass(errors.category)}>
                <option value="">Select category</option>
                {CATEGORIES.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
              </select>
            </Field>
            <Field label="Condition *" error={errors.condition} htmlFor="condition">
              <select id="condition" value={form.condition} onChange={set('condition')} className={inputClass(errors.condition)}>
                <option value="">Select condition</option>
                {CONDITIONS.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <Field label="Selling price (₹) *" error={errors.price} htmlFor="price">
              <input id="price" type="number" min="1" value={form.price} onChange={set('price')} className={inputClass(errors.price)} placeholder="250" />
            </Field>
            <Field label="Original price (₹) *" error={errors.originalPrice} htmlFor="originalPrice">
              <input id="originalPrice" type="number" min="1" value={form.originalPrice} onChange={set('originalPrice')} className={inputClass(errors.originalPrice)} placeholder="500" />
            </Field>
            <Field label="Copies available *" error={errors.stock} htmlFor="stock">
              <input id="stock" type="number" min="1" max="50" value={form.stock} onChange={set('stock')} className={inputClass(errors.stock)} />
            </Field>
          </div>

          <Field label="Your city (shown to buyers)" htmlFor="city">
            <input id="city" value={form.city} onChange={set('city')} className={inputClass(false)} placeholder="e.g. Pune" />
          </Field>

          <div>
            <p className="mb-2 text-sm font-medium text-gray-700">Book cover</p>
            <div className="mb-3 inline-flex rounded-lg bg-gray-100 p-1 text-sm">
              {[['url', 'Image URL'], ['upload', 'Upload image']].map(([m, l]) => (
                <button
                  type="button"
                  key={m}
                  onClick={() => setCoverMode(m)}
                  className={`rounded-md px-4 py-1.5 font-medium transition ${coverMode === m ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-600'}`}
                >
                  {l}
                </button>
              ))}
            </div>
            {coverMode === 'url' ? (
              <Field label="" error={errors.cover}>
                <input
                  aria-label="Cover image URL"
                  value={form.cover.startsWith('data:') ? '' : form.cover}
                  onChange={set('cover')}
                  className={inputClass(errors.cover)}
                  placeholder="https://example.com/cover.jpg (optional)"
                />
              </Field>
            ) : (
              <div>
                <input ref={fileRef} type="file" accept="image/*" onChange={onFile} className="hidden" aria-label="Upload cover image" />
                <button type="button" onClick={() => fileRef.current?.click()} className="flex items-center gap-2 rounded-lg border border-dashed border-gray-400 px-4 py-3 text-sm font-medium text-gray-700 hover:border-orange-400 hover:text-orange-600">
                  <Upload size={16} /> {uploading ? 'Processing...' : 'Choose image from device'}
                </button>
                {errors.cover && <p role="alert" className="mt-1 text-xs text-red-600">{errors.cover}</p>}
              </div>
            )}
            <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-500">
              <Info size={13} /> No cover? A cover is generated automatically from the title.
              {form.cover && (
                <button type="button" onClick={() => setForm((f) => ({ ...f, cover: '' }))} className="ml-2 font-semibold text-orange-600 hover:underline">Remove cover</button>
              )}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-5">
            <button type="submit" className="rounded-lg bg-orange-500 px-7 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
              {existing ? 'Save Changes' : 'Publish Listing'}
            </button>
            <Link to="/dashboard/listings" className="rounded-lg border border-gray-300 px-7 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50">
              Cancel
            </Link>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-3 text-sm font-semibold text-gray-700">Live preview</p>
          <div className="rounded-2xl bg-orange-50 p-6">
            <div className="mx-auto max-w-[200px]">
              <BookCover book={preview} key={form.cover} />
            </div>
          </div>
        </aside>
      </form>
    </Container>
  )
}

export default SellBook
