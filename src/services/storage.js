// Thin wrapper around localStorage.
// Backend note: swap these calls with fetch()/axios calls to your API next semester.

const PREFIX = 'bookstore_'

export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

/** Returns true if saved, false if storage failed (e.g. quota exceeded). */
export function save(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function remove(key) {
  try {
    localStorage.removeItem(PREFIX + key)
  } catch {
    /* ignore */
  }
}
