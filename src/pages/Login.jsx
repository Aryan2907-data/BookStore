import React, { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, BookOpen } from '../components/icons'
import { DemoNotice, Field } from '../components/ui'
import { useStore } from '../hooks/useStore'
import { inputClass } from '../utils/format'
import { isEmail } from '../utils/validators'

export const AuthShell = ({ title, subtitle, children }) => (
  <div className="mx-auto grid min-h-[calc(100vh-8rem)] w-full max-w-6xl md:grid-cols-2">
    <div className="hidden flex-col justify-center bg-gradient-to-br from-orange-400 to-orange-600 p-12 text-white md:flex">
      <BookOpen size={44} />
      <h2 className="mt-6 font-serif text-4xl font-bold leading-tight">Buy. Sell. Read.<br />All in one place.</h2>
      <p className="mt-4 max-w-sm text-orange-50">One BookStore account lets you buy books, sell your own, and keep your eBooks in a personal library.</p>
    </div>
    <div className="flex items-center justify-center px-4 py-10 sm:px-10">
      <div className="w-full max-w-md">
        <h1 className="font-serif text-3xl font-bold text-gray-900">{title}</h1>
        <p className="mt-1 text-gray-500">{subtitle}</p>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  </div>
)

const Login = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, login, loginDemo, showToast } = useStore()
  const from = location.state?.from || '/'
  const [form, setForm] = useState({ email: '', password: '' })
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
    if (!isEmail(form.email)) er.email = 'Enter a valid email address.'
    if (!form.password) er.password = 'Enter your password.'
    if (Object.keys(er).length) return setErrors(er)
    const res = login(form.email, form.password)
    if (!res.ok) return setErrors({ form: res.error })
    showToast('Welcome back!')
    navigate(from, { replace: true })
  }

  const demo = () => {
    loginDemo()
    showToast('Logged in as the demo user')
    navigate(from, { replace: true })
  }

  return (
    <AuthShell title="Welcome Back!" subtitle="Login to your account">
      {location.state?.from && (
        <p className="mb-4 rounded-lg bg-orange-50 px-4 py-2.5 text-sm text-orange-700">Please login to continue.</p>
      )}
      <form onSubmit={submit} noValidate className="space-y-4">
        {errors.form && <p role="alert" className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-700">{errors.form}</p>}
        <Field label="Email" error={errors.email} htmlFor="email">
          <input id="email" type="email" value={form.email} onChange={set('email')} placeholder="Enter your email" autoComplete="email" className={inputClass(errors.email)} />
        </Field>
        <Field label="Password" error={errors.password} htmlFor="password">
          <div className="relative">
            <input id="password" type={show ? 'text' : 'password'} value={form.password} onChange={set('password')} placeholder="Enter password" autoComplete="current-password" className={`${inputClass(errors.password)} pr-11`} />
            <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800">
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </Field>
        <button type="submit" className="w-full rounded-lg bg-orange-500 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">Login</button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs text-gray-400"><span className="h-px flex-1 bg-gray-200" />OR<span className="h-px flex-1 bg-gray-200" /></div>
      <button onClick={demo} className="w-full rounded-lg border border-gray-300 py-3 text-sm font-semibold text-gray-700 transition hover:border-orange-400 hover:text-orange-600">
        Use demo account (demo@bookstore.com)
      </button>

      <p className="mt-6 text-center text-sm text-gray-500">
        Don't have an account? <Link to="/signup" state={location.state} className="font-semibold text-orange-500 hover:underline">Sign up</Link>
      </p>
      <div className="mt-5"><DemoNotice>Demo login: accounts are stored only in this browser. Never use a real password.</DemoNotice></div>
    </AuthShell>
  )
}

export default Login
