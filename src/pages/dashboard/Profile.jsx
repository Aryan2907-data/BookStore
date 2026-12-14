import React, { useState } from 'react'
import { Field, PageHeader } from '../../components/ui'
import { useStore } from '../../hooks/useStore'
import { formatDate, inputClass } from '../../utils/format'
import { isPhone, isPincode } from '../../utils/validators'

const Profile = () => {
  const { user, updateProfile, showToast, myOrders, myListings, myLibrary, wishlistCount } = useStore()
  const [form, setForm] = useState({
    name: user.name, phone: user.phone || '', address: user.address || '', city: user.city || '', pincode: user.pincode || '',
  })
  const [errors, setErrors] = useState({})

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (form.name.trim().length < 2) er.name = 'Enter your name.'
    if (form.phone && !isPhone(form.phone)) er.phone = 'Enter a valid 10-digit mobile number.'
    if (form.pincode && !isPincode(form.pincode)) er.pincode = 'Pincode must be 6 digits.'
    setErrors(er)
    if (Object.keys(er).length) return
    updateProfile({ name: form.name.trim(), phone: form.phone.trim(), address: form.address.trim(), city: form.city.trim(), pincode: form.pincode.trim() })
    showToast('Profile updated')
  }

  const stats = [
    ['Orders', myOrders.length], ['Listings', myListings.length], ['eBooks owned', myLibrary.length], ['Wishlist', wishlistCount],
  ]

  return (
    <div>
      <PageHeader title="My Profile" subtitle={`Member since ${formatDate(user.joinedAt)}`} />
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map(([l, n]) => (
          <div key={l} className="rounded-xl bg-orange-50 p-4 text-center">
            <p className="text-2xl font-bold text-gray-900">{n}</p>
            <p className="text-xs text-gray-500">{l}</p>
          </div>
        ))}
      </div>

      <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border border-gray-200 p-5 sm:p-7">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" error={errors.name} htmlFor="pname">
            <input id="pname" value={form.name} onChange={set('name')} className={inputClass(errors.name)} />
          </Field>
          <Field label="Email (cannot be changed)" htmlFor="pemail">
            <input id="pemail" value={user.email} disabled className={`${inputClass(false)} bg-gray-100 text-gray-500`} />
          </Field>
          <Field label="Phone" error={errors.phone} htmlFor="pphone">
            <input id="pphone" inputMode="numeric" maxLength={10} value={form.phone} onChange={set('phone')} className={inputClass(errors.phone)} />
          </Field>
          <Field label="City" htmlFor="pcity">
            <input id="pcity" value={form.city} onChange={set('city')} className={inputClass(false)} />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Address" htmlFor="paddr">
              <textarea id="paddr" rows={3} value={form.address} onChange={set('address')} className={inputClass(false)} />
            </Field>
          </div>
          <Field label="Pincode" error={errors.pincode} htmlFor="ppin">
            <input id="ppin" inputMode="numeric" maxLength={6} value={form.pincode} onChange={set('pincode')} className={inputClass(errors.pincode)} />
          </Field>
        </div>
        <button type="submit" className="rounded-lg bg-orange-500 px-7 py-3 text-sm font-semibold text-white hover:bg-orange-600">Save Changes</button>
      </form>
    </div>
  )
}

export default Profile
