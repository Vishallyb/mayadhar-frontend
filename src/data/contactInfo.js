// Public contact details. Set VITE_CONTACT_EMAIL / VITE_CONTACT_PHONE / VITE_OFFICE_ADDRESS in the
// frontend .env to override; email is hidden until one is set.
const env = import.meta.env
export const CONTACT_EMAIL = (env.VITE_CONTACT_EMAIL || '').trim()
export const CONTACT_PHONE = (env.VITE_CONTACT_PHONE || '+91 90 90 101 401').trim()
export const OFFICE_ADDRESS = (env.VITE_OFFICE_ADDRESS || 'Chandigarh, Tricity Region (Chandigarh · Mohali · Panchkula), India').trim()
