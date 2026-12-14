import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart } from '../components/icons'
import { Container, DemoNotice, EmptyState, Field, PageHeader } from '../components/ui'
import { OrderSummary } from './Cart'
import { useStore } from '../hooks/useStore'
import { formatPrice, inputClass } from '../utils/format'
import { isEmail, isPhone, isPincode } from '../utils/validators'

const PAYMENTS = [
  'Cash on Delivery (demo)',
  'UPI (demo, no real payment)',
  'Card (demo, no real payment)',
]

const Checkout = () => {
  const navigate = useNavigate()
  const { user, cartLines, totals, placeOrder, showToast } = useStore()

  const [form, setForm] = useState({
    name: user?.name || '', email: user?.email || '', phone: user?.phone || '',
    address: user?.address || '', city: user?.city || '', pincode: user?.pincode || '',
  })
  const [payment, setPayment] = useState(PAYMENTS[0])
  const [errors, setErrors] = useState({})
  const [placing, setPlacing] = useState(false)

  if (cartLines.length === 0) {
    return (
      <Container className="py-12">
        <PageHeader title="Checkout" />
        <EmptyState icon={ShoppingCart} title="Nothing to checkout" text="Your cart is empty." action={{ to: '/books', label: 'Browse Books' }} />
      </Container>
    )
  }

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const validate = () => {
    const er = {}
    if (form.name.trim().length < 2) er.name = 'Enter your full name.'
    if (!isEmail(form.email)) er.email = 'Enter a valid email address.'
    if (!isPhone(form.phone)) er.phone = 'Enter a valid 10-digit mobile number.'
    if (totals.hasPhysical) {
      if (form.address.trim().length < 5) er.address = 'Enter your full delivery address.'
      if (form.city.trim().length < 2) er.city = 'Enter your city.'
      if (!isPincode(form.pincode)) er.pincode = 'Enter a valid 6-digit pincode.'
    }
    setErrors(er)
    return Object.keys(er).length === 0
  }

  const submit = (e) => {
    e.preventDefault()
    if (placing) return
    if (!validate()) {
      showToast('Please fix the highlighted fields.', 'error')
      return
    }
    setPlacing(true)
    const order = placeOrder({
      customer: {
        name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(),
        address: totals.hasPhysical ? `${form.address.trim()}, ${form.city.trim()} - ${form.pincode.trim()}` : 'Digital order (no delivery)',
      },
      paymentMethod: payment,
    })
    if (!order) {
      setPlacing(false)
      showToast('Could not place the order.', 'error')
      return
    }
    navigate(`/order-confirmation/${order.id}`, { replace: true })
  }

  return (
    <Container className="py-8">
      <PageHeader title="Checkout" subtitle="Enter your details to place a demo order" />
      <div className="mb-6">
        <DemoNotice>
          <strong>Demo checkout.</strong> No real payment is taken and no real order is created. Do not enter real card or banking details.
        </DemoNotice>
      </div>

      <form onSubmit={submit} noValidate className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <section className="rounded-2xl border border-gray-200 p-5 sm:p-6">
            <h2 className="mb-4 text-lg font-semibold">Contact details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name *" error={errors.name} htmlFor="name">
                <input id="name" value={form.name} onChange={set('name')} className={inputClass(errors.name)} autoComplete="name" />
              </Field>
              <Field label="Email *" error={errors.email} htmlFor="email">
                <input id="email" type="email" value={form.email} onChange={set('email')} className={inputClass(errors.email)} autoComplete="email" />
              </Field>
              <Field label="Phone number *" error={errors.phone} htmlFor="phone">
                <input id="phone" inputMode="numeric" maxLength={10} value={form.phone} onChange={set('phone')} className={inputClass(errors.phone)} placeholder="10-digit mobile" autoComplete="tel" />
              </Field>
            </div>
          </section>

          {totals.hasPhysical ? (
            <section className="rounded-2xl border border-gray-200 p-5 sm:p-6">
              <h2 className="mb-4 text-lg font-semibold">Delivery address</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field label="Address *" error={errors.address} htmlFor="address">
                    <textarea id="address" rows={3} value={form.address} onChange={set('address')} className={inputClass(errors.address)} placeholder="House no., street, area" />
                  </Field>
                </div>
                <Field label="City *" error={errors.city} htmlFor="city">
                  <input id="city" value={form.city} onChange={set('city')} className={inputClass(errors.city)} />
                </Field>
                <Field label="Pincode *" error={errors.pincode} htmlFor="pincode">
                  <input id="pincode" inputMode="numeric" maxLength={6} value={form.pincode} onChange={set('pincode')} className={inputClass(errors.pincode)} />
                </Field>
              </div>
            </section>
          ) : (
            <p className="rounded-xl bg-indigo-50 px-4 py-3 text-sm text-indigo-800">
              Your cart has only eBooks, so no delivery address is needed. They will appear in My Library after the demo purchase.
            </p>
          )}

          <section className="rounded-2xl border border-gray-200 p-5 sm:p-6">
            <h2 className="mb-4 text-lg font-semibold">Payment method (demo)</h2>
            <div className="space-y-2">
              {PAYMENTS.map((p) => (
                <label key={p} className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm ${payment === p ? 'border-orange-400 bg-orange-50' : 'border-gray-200'}`}>
                  <input type="radio" name="payment" checked={payment === p} onChange={() => setPayment(p)} className="accent-orange-500" />
                  {p}
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-2xl border border-gray-200 bg-gray-50 p-6 lg:sticky lg:top-24">
          <h2 className="mb-4 text-lg font-bold">Order Summary</h2>
          <ul className="mb-4 max-h-60 space-y-2 overflow-auto border-b border-gray-200 pb-4 text-sm">
            {cartLines.map((l) => (
              <li key={l.type + l.id} className="flex justify-between gap-3">
                <span className="line-clamp-1">{l.item.title} {l.type === 'ebook' ? '(eBook)' : `× ${l.qty}`}</span>
                <span className="shrink-0 font-medium">{formatPrice(l.item.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <OrderSummary totals={totals} />
          <button type="submit" disabled={placing} className="mt-5 w-full rounded-lg bg-orange-500 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:opacity-60">
            Place Demo Order · {formatPrice(totals.total)}
          </button>
          <Link to="/cart" className="mt-3 block text-center text-sm font-medium text-gray-600 hover:text-orange-600">Back to cart</Link>
        </aside>
      </form>
    </Container>
  )
}

export default Checkout
