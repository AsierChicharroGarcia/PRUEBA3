import { MetadataRoute } from 'next'

const BASE = process.env.SITE_URL || 'https://aitoolsforwork.com'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/admin/'] },
    sitemap: `${BASE}/sitemap.xml`,
  }
}
