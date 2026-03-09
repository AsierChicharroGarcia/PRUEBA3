import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { getPostBySlug, getRelatedPosts } from '@/lib/db'
import { formatDate } from '@/lib/utils'

/* ─── Static params (for SSG) ───────────────────────────────────────────── */
export async function generateStaticParams() {
  // Returns empty array in dev if DB not connected — pages still work via fallback
  try {
    const { default: pool } = await import('@/lib/db')
    const [rows]: any = await pool.query(`SELECT slug FROM posts WHERE status='published'`)
    return (rows as { slug: string }[]).map(r => ({ slug: r.slug }))
  } catch {
    return []
  }
}

/* ─── Metadata ───────────────────────────────────────────────────────────── */
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  try {
    const post = await getPostBySlug(params.slug)
    if (!post) return {}
    return {
      title: post.title,
      description: post.meta_description,
      openGraph: { title: post.title, description: post.meta_description, type: 'article', publishedTime: post.published_at },
    }
  } catch {
    return {}
  }
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  // Fallback static post for development / preview
  const DEMO: any = {
    title: 'Best AI Tools for Bookkeepers in 2025',
    excerpt: 'We tested 14 tools for bookkeepers. Here are the ones worth paying for.',
    meta_description: 'Best AI tools for bookkeepers 2025 — honest reviews with pros, cons, and affiliate links disclosed.',
    profession: 'Bookkeepers',
    category: 'Productivity',
    read_time: '8 min',
    published_at: '2025-03-05',
    content: `
      <div class="bg-brand-50 border border-brand-100 rounded-xl p-4 mb-6 text-sm text-brand-800">
        <strong>Quick summary:</strong> For most bookkeepers, <strong>Dext + Notion AI</strong> is the best combo. Dext handles receipt capture; Notion AI organises everything else.
      </div>
      <h2>Why bookkeepers need AI tools now</h2>
      <p>Manual data entry is the #1 time drain for bookkeepers. AI tools can eliminate up to 70% of repetitive tasks — letting you focus on advisory work that actually pays more per hour.</p>
      <h2>The 5 best AI tools for bookkeepers</h2>
      <h3>1. Dext (formerly Receipt Bank)</h3>
      <p>The gold standard for receipt capture. Point your phone at a receipt and Dext extracts the data, categorises it and pushes it to your accounting software automatically.</p>
      <ul><li><strong>Price:</strong> From $25/month</li><li><strong>Best for:</strong> High receipt volume clients</li><li><strong>Affiliate commission:</strong> 20% recurring</li></ul>
      <h3>2. Notion AI</h3>
      <p>Notion's built-in AI turns your workspace into a smart assistant. Draft client emails, summarise meetings, and create checklists — all inside your existing workflow.</p>
      <h3>3. Zapier for Bookkeeping Automation</h3>
      <p>Connect your tools without code. Common use case: new invoice in FreshBooks → auto-create task in ClickUp → notify client via Gmail. Set up once, runs forever.</p>
      <h2>Comparison table</h2>
      <table><thead><tr><th>Tool</th><th>Price</th><th>Free tier</th><th>Best for</th></tr></thead>
      <tbody>
        <tr><td>Dext</td><td>$25/mo</td><td>No</td><td>Receipt automation</td></tr>
        <tr><td>Notion AI</td><td>$10/mo</td><td>Yes</td><td>Documentation &amp; comms</td></tr>
        <tr><td>Zapier</td><td>$19/mo</td><td>Yes (100 tasks)</td><td>Workflow automation</td></tr>
      </tbody></table>
      <h2>Our verdict</h2>
      <p>Start with <strong>Notion AI</strong> (free tier) and <strong>Zapier</strong> (free tier). Add Dext when you have more than 50 receipts/month to process. The combination pays for itself within a week of saved manual work.</p>
    `,
  }

  let post: any = DEMO
  let related: any[] = []

  try {
    const dbPost = await getPostBySlug(params.slug)
    if (dbPost) {
      post = dbPost
      related = await getRelatedPosts(post.profession, params.slug)
    }
  } catch { /* use DEMO */ }

  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-12">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-stone-400 mb-6">
          <Link href="/blog" className="hover:text-stone-600">Blog</Link>
          <span>/</span>
          <Link href={`/professions/${post.profession?.toLowerCase()}`} className="hover:text-stone-600 capitalize">
            {post.profession}
          </Link>
        </nav>

        {/* Affiliate disclosure */}
        <div className="affiliate-note mb-5">
          ⚠️ This post contains affiliate links — we may earn a commission at no extra cost to you
        </div>

        {/* Header */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-semibold text-brand-700 bg-brand-50 border border-brand-100 px-2.5 py-1 rounded-full">
              {post.profession}
            </span>
            <span className="text-xs text-stone-400">{post.read_time} read</span>
            <span className="text-xs text-stone-300">·</span>
            <time className="text-xs text-stone-400">{formatDate(post.published_at)}</time>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold leading-tight text-stone-900 mb-4">
            {post.title}
          </h1>
          <p className="text-xl text-stone-500 leading-relaxed">{post.excerpt}</p>
        </header>

        {/* Article body */}
        <article
          className="prose prose-stone max-w-none
            prose-headings:font-display prose-headings:font-bold
            prose-a:text-brand-700 prose-a:no-underline hover:prose-a:underline
            prose-table:text-sm prose-img:rounded-xl prose-code:text-brand-700"
          dangerouslySetInnerHTML={{ __html: post.content || '' }}
        />

        {/* Newsletter CTA */}
        <div className="mt-12 p-6 bg-brand-50 border border-brand-100 rounded-2xl">
          <h3 className="font-display font-bold text-lg text-stone-900 mb-1">Get the weekly digest</h3>
          <p className="text-stone-500 text-sm mb-4">The best AI tools for {post.profession?.toLowerCase()}, curated every week.</p>
          <form action="/api/subscribe" method="POST" className="flex gap-2">
            <input type="hidden" name="source" value={`blog-${params.slug}`} />
            <input type="email" name="email" placeholder="your@email.com" required
              className="flex-1 px-3 py-2 text-sm border border-stone-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-brand-500" />
            <button type="submit"
              className="px-4 py-2 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-lg transition-colors">
              Subscribe
            </button>
          </form>
        </div>

        {/* Related posts */}
        {related.length > 0 && (
          <div className="mt-12">
            <h3 className="font-display font-bold text-lg text-stone-900 mb-4">Related articles</h3>
            <div className="grid gap-3">
              {related.map((r: any) => (
                <Link key={r.slug} href={`/blog/${r.slug}`}
                  className="group card p-4 flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-semibold text-stone-800 group-hover:text-brand-700 transition-colors text-sm leading-snug">{r.title}</h4>
                    <p className="text-xs text-stone-400 mt-1">{r.read_time} read</p>
                  </div>
                  <span className="text-brand-600 text-lg flex-shrink-0">→</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
