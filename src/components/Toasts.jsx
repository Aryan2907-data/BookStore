import React from 'react'
import { CircleCheck, CircleAlert, X } from './icons'
import { useStore } from '../hooks/useStore'

const Toasts = () => {
  const { toasts, dismissToast } = useStore()
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2" aria-live="polite">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 text-sm shadow-lg ${
            t.type === 'error' ? 'border-red-200 bg-red-50 text-red-800' : 'border-emerald-200 bg-white text-gray-800'
          }`}
        >
          {t.type === 'error' ? (
            <CircleAlert size={18} className="mt-0.5 shrink-0 text-red-500" />
          ) : (
            <CircleCheck size={18} className="mt-0.5 shrink-0 text-emerald-500" />
          )}
          <span className="flex-1">{t.message}</span>
          <button onClick={() => dismissToast(t.id)} aria-label="Dismiss" className="text-gray-400 hover:text-gray-700">
            <X size={15} />
          </button>
        </div>
      ))}
    </div>
  )
}

export default Toasts
