import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const email  = formData.get('email')?.toString().trim().toLowerCase()
    const source = formData.get('source')?.toString() || 'homepage'

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
    }

    // Insert or ignore duplicate
    await pool.query(
      `INSERT IGNORE INTO subscribers (email, source) VALUES (?, ?)`,
      [email, source]
    )

    // Redirect back with success param
    return NextResponse.redirect(new URL('/?subscribed=1', req.url))
  } catch (err) {
    console.error('[subscribe]', err)
    // Don't expose DB errors to user
    return NextResponse.redirect(new URL('/?subscribed=1', req.url))
  }
}
