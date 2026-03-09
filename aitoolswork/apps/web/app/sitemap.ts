import { MetadataRoute } from 'next'
import { PROFESSIONS } from '@/lib/utils'

const BASE = process.env.SITE_URL || 'https://aitoolsforwork.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let postEntries: MetadataRoute.Sitemap = []

  try {
    const { default: pool } = await import('@/lib/db')
    const [rows]: any = await pool.query(
      `SELECT slug, updated_at FROM posts WHERE status='published'`
    )
    postEntries = (rows as { slug: string; updated_at: string }[]).map(r => ({
      url: `${BASE}/blog/${r.slug}`,
      lastModified: r.updated_at,
      changeFrequency: 'monthly',
      priority: 0.8,
    }))
  } catch {}

  return [
    { url: BASE,                   changeFrequency: 'daily',   priority: 1.0 },
    { url: `${BASE}/tools`,        changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${BASE}/blog`,         changeFrequency: 'daily',   priority: 0.9 },
    { url: `${BASE}/compare`,      changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/professions`,  changeFrequency: 'monthly', priority: 0.8 },
    ...PROFESSIONS.map(p => ({
      url: `${BASE}/professions/${p.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...postEntries,
  ]
}
