// The database stores uploads as short paths (/api/images/:id, /api/files/:id). When the backend is on
// another domain (live site), the browser needs the full address; saving turns it back into the short path.

const isPlain = (v) => v && typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype

const mapStrings = (v, fn) => {
  if (typeof v === 'string') return fn(v)
  if (Array.isArray(v)) return v.map((x) => mapStrings(x, fn))
  if (isPlain(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, mapStrings(x, fn)]))
  return v // FormData, Blob, numbers …
}

// matches a short path on its own or inside HTML / CSS (src="/api/images/…", url(/api/images/…))
const SHORT = /(^|["'(=\s,])\/api\/(images|files)\//g

export const toFullUrls = (data, origin) =>
  origin ? mapStrings(data, (s) => s.replace(SHORT, `$1${origin}/api/$2/`)) : data

export const toShortUrls = (data, origin) =>
  origin ? mapStrings(data, (s) => s.split(`${origin}/api/images/`).join('/api/images/').split(`${origin}/api/files/`).join('/api/files/')) : data
