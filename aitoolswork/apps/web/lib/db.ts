import mysql from 'mysql2/promise'

// Connection pool – reused across requests in the same process
const pool = mysql.createPool({
  host:              process.env.DB_HOST     || 'localhost',
  port:              Number(process.env.DB_PORT || 3306),
  user:              process.env.DB_USER     || 'root',
  password:          process.env.DB_PASSWORD || '',
  database:          process.env.DB_NAME     || 'aitoolswork',
  waitForConnections: true,
  connectionLimit:   10,
  charset:           'utf8mb4',
})

export default pool

/* ─── Types ──────────────────────────────────────────────────────────────── */

export type PostStatus = 'draft' | 'published' | 'archived'
export type ToolStatus = 'active' | 'inactive'

export interface Post {
  id: number
  slug: string
  title: string
  content: string
  excerpt: string
  meta_description: string
  profession: string
  category: string
  keyword: string
  read_time: string
  featured: boolean
  status: PostStatus
  generated_by_ai: boolean
  published_at: string
  created_at: string
}

export interface Tool {
  id: number
  slug: string
  name: string
  tagline: string
  description: string
  category: string
  professions: string[]   // JSON column, parsed
  rating: number
  affiliate_url: string
  commission_note: string
  pricing: string
  free_tier: boolean
  status: ToolStatus
}

export interface Keyword {
  id: number
  keyword: string
  volume: number
  difficulty: number
  priority: number
  profession: string
  post_id: number | null
  status: 'pending' | 'in_progress' | 'published'
}

export interface YoutubeScript {
  id: number
  title: string
  hook: string
  script: string
  description: string
  tags: string[]
  duration_min: number
  related_post_id: number | null
  status: 'draft' | 'ready' | 'published'
  published_url: string | null
  created_at: string
}

/* ─── Query helpers ──────────────────────────────────────────────────────── */

export async function getPosts(limit = 12, offset = 0): Promise<Post[]> {
  const [rows] = await pool.query(
    `SELECT id, slug, title, excerpt, meta_description, profession, category,
            read_time, featured, published_at
     FROM posts WHERE status = 'published'
     ORDER BY published_at DESC LIMIT ? OFFSET ?`,
    [limit, offset]
  )
  return rows as Post[]
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const [rows] = await pool.query(
    `SELECT * FROM posts WHERE slug = ? AND status = 'published' LIMIT 1`,
    [slug]
  )
  const list = rows as Post[]
  return list[0] ?? null
}

export async function getRelatedPosts(profession: string, excludeSlug: string, limit = 3): Promise<Post[]> {
  const [rows] = await pool.query(
    `SELECT id, slug, title, excerpt, profession, read_time, published_at
     FROM posts WHERE status = 'published' AND profession = ? AND slug != ?
     ORDER BY published_at DESC LIMIT ?`,
    [profession, excludeSlug, limit]
  )
  return rows as Post[]
}

export async function getTools(category?: string, profession?: string): Promise<Tool[]> {
  let q = `SELECT * FROM tools WHERE status = 'active'`
  const p: string[] = []
  if (category) { q += ` AND category = ?`; p.push(category) }
  if (profession) { q += ` AND JSON_CONTAINS(professions, JSON_QUOTE(?))`; p.push(profession) }
  q += ` ORDER BY rating DESC`
  const [rows] = await pool.query(q, p)
  return (rows as Tool[]).map(t => ({
    ...t,
    professions: typeof t.professions === 'string' ? JSON.parse(t.professions) : t.professions,
  }))
}

export async function getToolBySlug(slug: string): Promise<Tool | null> {
  const [rows] = await pool.query(
    `SELECT * FROM tools WHERE slug = ? AND status = 'active' LIMIT 1`, [slug]
  )
  const list = rows as Tool[]
  if (!list[0]) return null
  return {
    ...list[0],
    professions: typeof list[0].professions === 'string'
      ? JSON.parse(list[0].professions)
      : list[0].professions,
  }
}

export async function getKeywords(status?: string): Promise<Keyword[]> {
  let q = `SELECT * FROM keywords`
  const p: string[] = []
  if (status) { q += ` WHERE status = ?`; p.push(status) }
  q += ` ORDER BY priority DESC, volume DESC`
  const [rows] = await pool.query(q, p)
  return rows as Keyword[]
}
