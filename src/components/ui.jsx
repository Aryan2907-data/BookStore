import React from 'react'
import { Link } from 'react-router-dom'
import { CircleAlert } from './icons'

export const Container = ({ children, className = '' }) => (
  <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
)

export const Field = ({ label, error, hint, children, htmlFor }) => (
  <div>
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-gray-700">
      {label}
    </label>
    {children}
    {hint && !error && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
    {error && (
      <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-600">
        <CircleAlert size={13} /> {error}
      </p>
    )}
  </div>
)

export const EmptyState = ({ icon: Icon, title, text, action, secondary }) => (
  <div className="flex flex-col items-center rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-6 py-14 text-center">
    {Icon && (
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-orange-500">
        <Icon size={26} />
      </div>
    )}
    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
    {text && <p className="mt-1 max-w-sm text-sm text-gray-500">{text}</p>}
    <div className="mt-5 flex flex-wrap justify-center gap-3">
      {action && (
        <Link to={action.to} className="rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600">
          {action.label}
        </Link>
      )}
      {secondary && (
        <Link to={secondary.to} className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-white">
          {secondary.label}
        </Link>
      )}
    </div>
  </div>
)

export const PageHeader = ({ title, subtitle, children }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
    <div>
      <h1 className="font-serif text-2xl font-bold text-gray-900 sm:text-3xl">{title}</h1>
      {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
    </div>
    {children}
  </div>
)

export const DemoNotice = ({ children }) => (
  <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
    <CircleAlert size={18} className="mt-0.5 shrink-0" />
    <p>{children}</p>
  </div>
)

export const ConfirmModal = ({ title, message, confirmLabel = 'Delete', onConfirm, onCancel }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true">
    <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{message}</p>
      <div className="mt-6 flex justify-end gap-3">
        <button onClick={onCancel} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
          Cancel
        </button>
        <button onClick={onConfirm} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">
          {confirmLabel}
        </button>
      </div>
    </div>
  </div>
)

export const Stars = ({ rating }) => (
  <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-600">
    <svg width="13" height="13" viewBox="0 0 24 24" fill="#f59e0b" aria-hidden="true">
      <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21.1 7 14.2 2 9.3l6.9-1z" />
    </svg>
    {rating ? rating.toFixed(1) : 'New'}
  </span>
)
