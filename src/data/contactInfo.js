// Public contact details (shown in the footer, Contact page, Privacy / Terms pages).
// Set VITE_CONTACT_EMAIL / VITE_CONTACT_PHONE / VITE_OFFICE_ADDRESS in the frontend .env to override.
const env = import.meta.env
export const CONTACT_EMAIL = (env.VITE_CONTACT_EMAIL || 'mayadharestate@yahoo.com').trim()
export const CONTACT_PHONE = (env.VITE_CONTACT_PHONE || '8725-06-07-08').trim() // shown as 8725-06-07-08
export const PHONE_TEL = 'tel:+91' + CONTACT_PHONE.replace(/\D/g, '').slice(-10) // call button
export const WHATSAPP_PHONE = (env.VITE_WHATSAPP_PHONE || "8728-06-07-08").trim() // shown as 8728-06-07-08
export const WHATSAPP_NUMBER = "91" + WHATSAPP_PHONE.replace(/\D/g, "").slice(-10) // for wa.me links
export const WHATSAPP_URL = "https://wa.me/" + WHATSAPP_NUMBER // WhatsApp button
export const OFFICE_ADDRESS = (env.VITE_OFFICE_ADDRESS || 'G/F, Opp. Vishal Mega Mart, Kharar - Landran Road, Kharar, Punjab').trim()
