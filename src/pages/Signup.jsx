import React, { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from '../components/icons'
import { DemoNotice, Field } from '../components/ui'
import { AuthShell } from './Login'
import { useStore } from '../hooks/useStore'
import { inputClass } from '../utils/format'
import { isEmail } from '../utils/validators'

const Signup = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, signup, showToast } = useStore()
  const from = location.state?.from || '/'
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [show, setShow] = useState(false)

  if (user) return <Navigate to={from} replace />

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined, form: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (form.name.trim().length < 2) er.name = 'Enter your full name.'
    if (!isEmail(form.email)) er.email = 'Enter a valid email address.'
    if (form.password.length < 6) er.password = 'Password must be at least 6 characters.'
    if (form.confirm !== form.password) er.confirm = 'Passwords do not match.'
    if (Object.keys(er).length) return setErrors(er)
    const res = signup(form)
    if (!res.ok) return setErrors({ form: res.error })
    showToast('Account created. Welcome to BookStore!')
    navigate(from, { replace: true })
  }

  return (
    <AuthShell title="Create Account" subtitle="Join BookStore today">
      <form onSubmit={submit} noValidate className="space-y-4">
        {errors.form && <p role="alert" className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-700">{errors.form}</p>}
        <Field label="Full name" error={errors.name} htmlFor="name">
          <input id="name" value={form.name} onChange={set('name')} placeholder="Enter your full name" autoComplete="name" className={inputClass(errors.name)} />
        </Field>
        <Field label="Email" error={errors.email} htmlFor="email">
          <input id="email" type="email" value={form.email} onChange={set('email')} placeholder="Enter your email" autoComplete="email" className={inputClass(errors.email)} />
        </Field>
        <Field label="Password" error={errors.password} htmlFor="password" hint="At least 6 characters">
          <div className="relative">
            <input id="password" type={show ? 'text' : 'password'} value={form.password} onChange={set('password')} placeholder="Create a password" autoComplete="new-password" className={`${inputClass(errors.password)} pr-11`} />
            <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800">
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </Field>
        <Field label="Confirm password" error={errors.confirm} htmlFor="confirm">
          <input id="confirm" type={show ? 'text' : 'password'} value={form.confirm} onChange={set('confirm')} placeholder="Re-enter your password" autoComplete="new-password" className={inputClass(errors.confirm)} />
        </Field>
        <button type="submit" className="w-full rounded-lg bg-orange-500 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">Sign Up</button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-500">
        Already have an account? <Link to="/login" state={location.state} className="font-semibold text-orange-500 hover:underline">Login</Link>
      </p>
      <div className="mt-5"><DemoNotice>Demo signup: your account is stored only in this browser (localStorage).</DemoNotice></div>
    </AuthShell>
  )
}

export default Signup
