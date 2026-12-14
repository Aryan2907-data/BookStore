export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((v || '').trim())
export const isPhone = (v) => /^[6-9]\d{9}$/.test((v || '').trim())
export const isPincode = (v) => /^\d{6}$/.test((v || '').trim())
export const isUrlOrData = (v) => /^(https?:\/\/|data:image\/)/i.test((v || '').trim())
