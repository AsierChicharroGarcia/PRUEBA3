#!/usr/bin/env node
/**
 * SEO Rank Tracker — reads Google Search Console API and stores rankings in MySQL
 *
 * Usage:  node tracker.mjs
 * Cron:   0 9 * * 1   (Mondays at 9am)
 */

import { google } from 'googleapis'
import mysql from 'mysql2/promise'
import * as dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import path from 'path'

dotenv.config({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../.env') })

const db = await mysql.createConnection({
  host:     process.env.DB_HOST     || 'db',
  port:     Number(process.env.DB_PORT || 3306),
  user:     process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'aitoolswork',
})

const SITE_URL = process.env.SITE_URL || 'https://aitoolsforwork.com'

async function main() {
  console.log(`\n🔍 SEO Rank Tracker — ${new Date().toISOString()}\n`)

  // ── Auth ─────────────────────────────────────────────────────────────────
  const keyFile = process.env.GSC_KEY_FILE || '/app/gsc-key.json'
  const auth = new google.auth.GoogleAuth({
    keyFile,
    scopes: ['https://www.googleapis.com/auth/webmasters.readonly'],
  })
  const sc = google.searchconsole({ version: 'v1', auth })

  // ── Get all in-progress or published keywords ──────────────────────────────
  const [keywords] = await db.query(
    `SELECT * FROM keywords WHERE status IN ('in_progress','published') ORDER BY priority DESC`
  )

  if (!keywords.length) {
    console.log('No keywords to track yet. Generate some content first.')
    await db.end()
    return
  }

  const today       = new Date().toISOString().slice(0, 10)
  const sevenAgo    = new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10)

  let tracked = 0, improved = 0, notRanking = 0

  for (const kw of keywords) {
    try {
      const res = await sc.searchanalytics.query({
        siteUrl: SITE_URL,
        requestBody: {
          startDate: sevenAgo,
          endDate: today,
          dimensions: ['query', 'page'],
          dimensionFilterGroups: [{
            filters: [{ dimension: 'query', operator: 'equals', expression: kw.keyword }]
          }],
          rowLimit: 1,
        },
      })

      const row = res.data.rows?.[0]
      if (!row) { console.log(`  ---- | Not ranking yet | ${kw.keyword.substring(0, 55)}`); notRanking++; continue }

      const rank        = Math.round(row.position)
      const url         = row.keys[1] || ''
      const impressions = row.impressions || 0
      const clicks      = row.clicks || 0

      // Previous rank
      const [prev] = await db.query(
        `SELECT rank FROM rank_history WHERE keyword_id = ? ORDER BY checked_at DESC LIMIT 1`, [kw.id]
      )
      const prevRank = prev[0]?.rank
      const delta    = prevRank ? prevRank - rank : 0

      await db.query(
        `INSERT INTO rank_history (keyword_id, rank, url, impressions, clicks) VALUES (?, ?, ?, ?, ?)`,
        [kw.id, rank, url, impressions, clicks]
      )

      const arrow = delta > 0 ? `↑${delta}` : delta < 0 ? `↓${Math.abs(delta)}` : '→'
      console.log(`  ${arrow.padStart(5)} | #${String(rank).padEnd(4)} | ${kw.keyword.substring(0, 50)}`)

      if (delta > 0) improved++
      tracked++

    } catch (err) {
      console.error(`  Error for "${kw.keyword}": ${err.message}`)
    }

    // Rate limit
    await new Promise(r => setTimeout(r, 500))
  }

  console.log(`\n📊 Summary: ${tracked} tracked, ${improved} improved, ${notRanking} not ranking yet`)

  // ── Top movers report ──────────────────────────────────────────────────────
  const [movers] = await db.query(`
    SELECT k.keyword, k.profession,
           r1.rank AS current_rank,
           r2.rank AS prev_rank,
           (COALESCE(r2.rank, 100) - r1.rank) AS delta
    FROM keywords k
    JOIN rank_history r1 ON r1.keyword_id = k.id
    LEFT JOIN rank_history r2
      ON r2.keyword_id = k.id
      AND r2.checked_at = (
        SELECT MAX(checked_at) FROM rank_history
        WHERE keyword_id = k.id AND checked_at < r1.checked_at
      )
    WHERE r1.checked_at = (SELECT MAX(checked_at) FROM rank_history WHERE keyword_id = k.id)
    ORDER BY delta DESC LIMIT 5
  `)

  if (movers.length) {
    console.log('\n🏆 Top movers:')
    movers.forEach(m => {
      const d = m.delta > 0 ? `+${m.delta}` : String(m.delta)
      console.log(`  ${d.padStart(5)} | #${m.current_rank} → ${m.keyword.substring(0, 45)}`)
    })
  }

  console.log()
  await db.end()
}

main().catch(err => {
  console.error('❌', err.message)
  process.exit(1)
})
