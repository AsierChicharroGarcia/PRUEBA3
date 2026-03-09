#!/usr/bin/env node
/**
 * AI Content Generator
 * Picks the highest-priority pending keyword → generates SEO post + YouTube script → saves to DB as draft
 *
 * Usage:
 *   node generate-post.mjs
 *   node generate-post.mjs --profession bookkeepers
 *   node generate-post.mjs --keyword "best AI tools for lawyers"
 *
 * Cron (in automation container):
 *   0 8 * * 1-5   node /app/content-gen/generate-post.mjs
 */

import Anthropic from '@anthropic-ai/sdk'
import mysql from 'mysql2/promise'
import * as dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import path from 'path'

dotenv.config({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../.env') })

const ai = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const db = await mysql.createConnection({
  host:     process.env.DB_HOST     || 'db',
  port:     Number(process.env.DB_PORT || 3306),
  user:     process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME     || 'aitoolswork',
  charset:  'utf8mb4',
})

// ── Args ──────────────────────────────────────────────────────────────────────
const args = process.argv.slice(2)
const professionArg = args[args.indexOf('--profession') + 1]
const keywordArg    = args[args.indexOf('--keyword')    + 1]

async function main() {
  let kw

  if (keywordArg) {
    kw = { keyword: keywordArg, profession: professionArg || 'professionals', id: null }
  } else {
    // Fetch highest-priority pending keyword
    let q = `SELECT * FROM keywords WHERE status = 'pending'`
    const p = []
    if (professionArg) { q += ` AND profession = ?`; p.push(professionArg) }
    q += ` ORDER BY priority DESC, volume DESC LIMIT 1`
    const [rows] = await db.query(q, p)

    if (!rows[0]) {
      console.log('⚠️  No pending keywords found. Add some via SQL.')
      await db.end()
      process.exit(0)
    }
    kw = rows[0]
  }

  console.log(`\n🤖 Generating content for: "${kw.keyword}" (${kw.profession})\n`)

  // ── Generate blog post ─────────────────────────────────────────────────────
  const post = await generatePost(kw)
  const slug  = slugify(post.title)

  // Check for duplicate slug
  const [existing] = await db.query(`SELECT id FROM posts WHERE slug = ?`, [slug])
  if (existing.length > 0) {
    console.log(`⚠️  Slug "${slug}" already exists. Skipping.`)
    await db.end()
    return
  }

  const [result] = await db.query(
    `INSERT INTO posts
       (slug, title, content, excerpt, meta_description, profession, category, keyword, read_time, generated_by_ai, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'draft')`,
    [slug, post.title, post.content, post.excerpt, post.metaDescription,
     kw.profession, post.category, kw.keyword, post.readTime]
  )
  const postId = result.insertId
  console.log(`✅ Blog post saved → id: ${postId}  slug: ${slug}`)

  if (kw.id) {
    await db.query(`UPDATE keywords SET status = 'in_progress', post_id = ? WHERE id = ?`, [postId, kw.id])
  }

  // ── Generate YouTube script ────────────────────────────────────────────────
  console.log('\n🎬 Generating YouTube script...\n')
  const script = await generateYouTubeScript(post, kw.profession)

  await db.query(
    `INSERT INTO youtube_scripts (title, hook, script, description, tags, duration_min, related_post_id, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, 'draft')`,
    [script.title, script.hook, script.script, script.description,
     JSON.stringify(script.tags), script.durationMin, postId]
  )
  console.log(`✅ YouTube script saved`)

  console.log(`\n📋 Next steps:`)
  console.log(`   1. Review in DB: SELECT * FROM posts WHERE id = ${postId};`)
  console.log(`   2. Publish:      UPDATE posts SET status='published', published_at=NOW() WHERE id = ${postId};`)
  console.log(`   3. Update KW:    UPDATE keywords SET status='published' WHERE post_id = ${postId};\n`)

  await db.end()
}

// ── Generate blog post with Claude ────────────────────────────────────────────
async function generatePost(kw) {
  const msg = await ai.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4000,
    messages: [{
      role: 'user',
      content: `You are a senior content writer for an AI tools review site targeting English-speaking B2B professionals.

Write a comprehensive, SEO-optimized blog post for this keyword: "${kw.keyword}"
Target audience: ${kw.profession}

Requirements:
- Title: compelling and keyword-rich, under 65 characters
- Length: 1,600-2,000 words of final HTML
- Structure: intro (problem hook), quick summary box, 4-5 tool reviews with pros/cons per tool, comparison table (HTML <table>), FAQ section (2-3 questions), conclusion with CTA
- Tone: honest, technical, no fluff — like a practitioner writing for peers
- Mention real tool names and realistic pricing
- Include affiliate link placeholders like: <a href="AFFILIATE_URL_TOOLNAME" rel="sponsored">Try ToolName free →</a>
- Add a brief affiliate disclosure note at the start

Respond ONLY with valid JSON (no markdown, no backticks):
{
  "title": "...",
  "excerpt": "...(1-2 sentences, under 155 chars)",
  "metaDescription": "...(under 155 chars, contains the keyword)",
  "category": "...(one of: Productivity, Automation, Writing, Finance, Design, Communication)",
  "readTime": "X min",
  "content": "...(full HTML, properly escaped)"
}`
    }]
  })

  const raw = msg.content.find(b => b.type === 'text')?.text || ''
  const clean = raw.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim()
  return JSON.parse(clean)
}

// ── Generate YouTube script with Claude ────────────────────────────────────────
async function generateYouTubeScript(post, profession) {
  const msg = await ai.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 3000,
    messages: [{
      role: 'user',
      content: `You write YouTube scripts for a faceless automation channel targeting ${profession} (English-speaking).

Based on this blog post titled "${post.title}", write a YouTube video script.

Requirements:
- Duration target: 9-12 minutes
- No camera needed — this is a screen recording + text overlay video
- Hook: first 30 seconds must present a painful problem + promise of solution
- Include [B-ROLL: ...] stage directions for what to show on screen
- Sections: Hook / Intro / Tool 1 / Tool 2 / Tool 3 / Comparison / Verdict / CTA
- End CTA: subscribe for weekly AI tools digest + link in description

Respond ONLY with valid JSON (no markdown, no backticks):
{
  "title": "...(YouTube title under 60 chars, high CTR)",
  "hook": "...(first 30 second script verbatim)",
  "script": "...(full script with timestamps every ~2min and [B-ROLL] notes)",
  "description": "...(YouTube description 200-300 words with timestamps and links)",
  "tags": ["tag1","tag2","tag3","tag4","tag5","tag6"],
  "durationMin": 10
}`
    }]
  })

  const raw = msg.content.find(b => b.type === 'text')?.text || ''
  const clean = raw.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim()
  return JSON.parse(clean)
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .substring(0, 200)
}

main().catch(err => {
  console.error('❌ Error:', err.message)
  process.exit(1)
})
