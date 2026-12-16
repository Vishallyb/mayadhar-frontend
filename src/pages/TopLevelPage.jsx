import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Search from './Search'
import BlogDetail from './BlogDetail'
import PropertyDetail from './PropertyDetailPage'
import API from '../utils/api'
import { getSeoPage } from '../utils/seoPages'

// your-domain.com/<slug> — an SEO page (Admin → SEO Pages) if one uses this address,
// else a property, else a blog article. The backend keeps the three sets of addresses apart.
export default function TopLevelPage() {
  const { slug } = useParams()
  const [found, setFound] = useState({ slug: null })

  useEffect(() => {
    let alive = true
    const done = (result) => alive && setFound({ slug, ...result })
    getSeoPage(slug).then((page) => {
      if (page) return done({ page })
      return API.get(`/properties/${encodeURIComponent(slug)}`).then(() => done({ property: true }), () => done({}))
    })
    return () => { alive = false }
  }, [slug])

  if (found.slug !== slug) return <div style={{ minHeight: '100vh' }} />
  if (found.page) return <Search key={slug} seoPage={found.page} />
  return found.property ? <PropertyDetail /> : <BlogDetail />
}
