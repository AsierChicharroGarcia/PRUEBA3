import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'

// GET /api/posts?status=draft&limit=10
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const status = searchParams.get('status') || 'published'
  const limit  = Number(searchParams.get('limit') || 10)

  // Simple API key check
  const apiKey = req.headers.get('x-api-key')
  if (apiKey !== process.env.INTERNAL_API_KEY) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const [rows] = await pool.query(
      `SELECT id, slug, title, profession, status, published_at, created_at
       FROM posts WHERE status = ? ORDER BY created_at DESC LIMIT ?`,
      [status, limit]
    )
    return NextResponse.json({ posts: rows })
  } catch (err) {
    return NextResponse.json({ error: 'DB error' }, { status: 500 })
  }
}

// POST /api/posts/:id/publish
export async function PATCH(req: NextRequest) {
  const apiKey = req.headers.get('x-api-key')
  if (apiKey !== process.env.INTERNAL_API_KEY) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await req.json()
  try {
    await pool.query(
      `UPDATE posts SET status='published', published_at=NOW() WHERE id=?`, [id]
    )
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'DB error' }, { status: 500 })
  }
}
