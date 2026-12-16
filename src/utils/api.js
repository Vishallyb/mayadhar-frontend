import axios from 'axios'
import { getToken, clearSession } from './auth'
import { toFullUrls, toShortUrls } from './uploadUrls'

// VITE_API_URL may be given with or without the trailing /api — normalise it
const envUrl = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')
if (import.meta.env.PROD && !envUrl) {
  throw new Error('VITE_API_URL must point to the Mayadhar Estate backend in production')
}
const baseURL = envUrl ? (envUrl.endsWith('/api') ? envUrl : envUrl + '/api') : '/api'

// set only when the backend is on another domain; empty locally (Vite proxies /api)
const API_ORIGIN = /^https?:\/\//i.test(baseURL) ? baseURL.replace(/\/api$/, '') : ''

const API = axios.create({
  baseURL,
  timeout: 60000 // Render free tier can take ~50s to wake up
})

API.interceptors.request.use(cfg=>{
  const token = getToken()
  if(token) cfg.headers.Authorization = `Bearer ${token}`
  if(cfg.data) cfg.data = toShortUrls(cfg.data, API_ORIGIN)
  return cfg
})

// Expired / revoked session on an admin page → back to the login screen
API.interceptors.response.use(
  res => { res.data = toFullUrls(res.data, API_ORIGIN); return res },
  err => {
    const onAdminPage = window.location.pathname.startsWith('/admin/')
    const isLogin = err.config?.url?.includes('/admin/login')
    if(err.response?.status === 401 && onAdminPage && !isLogin){
      clearSession()
      const reason = err.response.data?.code === 'TOKEN_EXPIRED' ? 'expired' : 'signedout'
      window.location.replace(`/admin?session=${reason}`)
    }
    return Promise.reject(err)
  }
)

export default API
