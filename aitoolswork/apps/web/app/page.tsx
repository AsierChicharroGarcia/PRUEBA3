import Link from 'next/link'
import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { PROFESSIONS } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'AI Tools for Work – Honest Reviews by Profession',
  description: 'Find the best AI tools for your profession. In-depth comparisons for bookkeepers, designers, consultants and freelancers. Affiliate links disclosed.',
}

/* ─── Static mock data (replace with DB queries when live) ──────────────── */
const FEATURED_TOOLS = [
  { slug: 'notion-ai',   name: 'Notion AI',   tagline: 'All-in-one workspace with built-in AI writing',      category: 'Productivity',        rating: 4.8, badge: "Editor's Pick",    free: true,  price: '$10/mo', professions: ['Consultants','Designers'],   affiliateUrl: '#' },
  { slug: 'zapier',      name: 'Zapier',       tagline: 'Automate workflows between 6,000+ apps without code', category: 'Automation',          rating: 4.6, badge: 'Best for Teams',   free: true,  price: '$19/mo', professions: ['Freelancers','Agencies'],    affiliateUrl: '#' },
  { slug: 'monday',      name: 'Monday.com',   tagline: 'Project management powered by AI automation',         category: 'Project Management',  rating: 4.5, badge: 'Top Rated',        free: false, price: '$9/mo',  professions: ['Agencies','Consultants'],    affiliateUrl: '#' },
  { slug: 'clickup',     name: 'ClickUp',      tagline: 'Tasks, docs, goals and AI in one platform',           category: 'Productivity',        rating: 4.4, badge: 'Best Value',       free: true,  price: '$7/mo',  professions: ['Freelancers','Agencies'],    affiliateUrl: '#' },
  { slug: 'loom',        name: 'Loom',         tagline: 'AI-powered async video communication for teams',       category: 'Communication',       rating: 4.5, badge: 'Rising Star',      free: true,  price: '$12/mo', professions: ['Consultants','Designers'],   affiliateUrl: '#' },
  { slug: 'airtable',   name: 'Airtable',     tagline: 'Spreadsheet-database hybrid with AI automation',       category: 'Productivity',        rating: 4.3, badge: 'Power Users',      free: true,  price: '$10/mo', professions: ['Agencies','Recruiters'],    affiliateUrl: '#' },
]

const LATEST_POSTS = [
  { slug: 'best-ai-tools-bookkeepers-2025',         title: 'Best AI Tools for Bookkeepers in 2025',               excerpt: 'We tested 14 tools across invoice automation, bank reconciliation and client comms. Here are the ones worth paying for.',  profession: 'Bookkeepers', readTime: '8 min', date: '2025-03-05' },
  { slug: 'zapier-alternatives-accounting-firms',    title: 'Zapier Alternatives for Small Accounting Firms',       excerpt: "Zapier's new pricing hit small firms hard. We compared Make, n8n and Pabbly for real accounting workflows.",               profession: 'Accountants', readTime: '6 min', date: '2025-02-28' },
  { slug: 'notion-ai-vs-coda-ai-designers',          title: 'Notion AI vs Coda AI for Freelance Designers',         excerpt: 'Two great workspace tools with AI built in. One clear winner for creatives billing by the hour.',                         profession: 'Designers',   readTime: '7 min', date: '2025-02-20' },
]

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProfessionGrid />
        <FeaturedTools />
        <LatestPosts />
        <HowItWorks />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}

/* ─── Hero ───────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 px-4">
      {/* bg blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-brand-100 blur-3xl opacity-50" />
        <div className="absolute -bottom-32 -left-16 w-[320px] h-[320px] rounded-full bg-cyan-100 blur-3xl opacity-40" />
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand-700 bg-brand-50 border border-brand-200 rounded-full px-4 py-1.5 mb-6">
          <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-pulse" />
          New tools reviewed every week
        </div>

        <h1 className="font-display text-5xl md:text-7xl font-extrabold leading-[1.07] tracking-tight text-stone-900 mb-5">
          The right AI tools
          <br />
          <span className="text-gradient">for your profession</span>
        </h1>

        <p className="text-lg md:text-xl text-stone-500 max-w-xl mx-auto leading-relaxed mb-8">
          Stop testing random AI tools. We review the ones that actually work for
          <strong className="text-stone-700"> B2B professionals</strong> — with real workflows and honest affiliate disclosures.
        </p>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {PROFESSIONS.slice(0, 6).map(p => (
            <Link key={p.slug} href={`/professions/${p.slug}`}
              className="px-4 py-2 bg-white border border-stone-200 text-sm text-stone-600 rounded-full hover:border-brand-400 hover:text-brand-700 hover:bg-brand-50 transition-all capitalize">
              {p.emoji} {p.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/tools"
            className="px-7 py-3.5 bg-brand-600 text-white font-semibold rounded-xl hover:bg-brand-700 transition-colors text-sm shadow-sm">
            Browse all tools →
          </Link>
          <Link href="/compare"
            className="px-7 py-3.5 bg-white border border-stone-200 text-stone-700 font-semibold rounded-xl hover:bg-stone-50 transition-colors text-sm">
            Compare tools
          </Link>
        </div>

        <p className="mt-7 text-xs text-stone-400">
          Trusted by 3,000+ professionals · <span className="text-amber-600">All affiliate links disclosed</span>
        </p>
      </div>
    </section>
  )
}

/* ─── Profession grid ───────────────────────────────────────────────────── */
function ProfessionGrid() {
  return (
    <section className="py-16 px-4 bg-stone-50">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="Browse by profession" sub="Hand-picked tools for your specific workflow" href="/professions" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PROFESSIONS.map(p => (
            <Link key={p.slug} href={`/professions/${p.slug}`}
              className="group bg-white border border-stone-200 rounded-2xl p-4 hover:border-brand-300 hover:shadow-md hover:shadow-brand-50 transition-all">
              <div className="text-3xl mb-2">{p.emoji}</div>
              <div className="font-semibold text-sm text-stone-800 group-hover:text-brand-700 transition-colors">{p.label}</div>
              <div className="text-xs text-stone-400 mt-0.5 leading-snug">{p.description.split(' ').slice(0, 5).join(' ')}…</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Featured tools ─────────────────────────────────────────────────────── */
function FeaturedTools() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="Featured tools" sub={<>Top picks by our team. <Link href="/affiliate-disclosure" className="text-amber-600 hover:underline text-sm">Affiliate links disclosed ↗</Link></>} href="/tools" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURED_TOOLS.map(t => (
            <div key={t.slug} className="card p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-stone-100 rounded-xl flex items-center justify-center font-bold text-stone-500 text-lg">
                  {t.name[0]}
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 bg-brand-50 text-brand-700 border border-brand-100 rounded-full">
                  {t.badge}
                </span>
              </div>
              <h3 className="font-display font-bold text-stone-900 mb-0.5">{t.name}</h3>
              <p className="text-stone-500 text-sm leading-snug mb-3">{t.tagline}</p>

              <div className="flex items-center gap-2 mb-1">
                <Stars rating={t.rating} />
                <span className="text-xs text-stone-500">{t.rating}</span>
                <span className="text-xs text-stone-300">·</span>
                <span className="text-xs text-stone-400">{t.category}</span>
              </div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs text-stone-400">{t.price}</span>
                {t.free && <span className="text-xs text-brand-700 bg-brand-50 px-1.5 py-0.5 rounded-full border border-brand-100">Free tier</span>}
              </div>

              <div className="flex gap-2">
                <a href={t.affiliateUrl} target="_blank" rel="noopener sponsored"
                  className="flex-1 py-2 text-xs font-semibold text-center text-white bg-brand-600 hover:bg-brand-700 rounded-lg transition-colors">
                  Try free →
                </a>
                <Link href={`/tools/${t.slug}`}
                  className="px-3 py-2 text-xs font-medium border border-stone-200 text-stone-600 hover:bg-stone-50 rounded-lg transition-colors">
                  Review
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Latest posts ───────────────────────────────────────────────────────── */
function LatestPosts() {
  return (
    <section className="py-16 px-4 bg-stone-50">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="Latest reviews" sub="In-depth comparisons updated regularly" href="/blog" />
        <div className="grid sm:grid-cols-3 gap-4">
          {LATEST_POSTS.map(p => (
            <Link key={p.slug} href={`/blog/${p.slug}`}
              className="group card p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-medium text-stone-600 bg-stone-100 px-2 py-0.5 rounded-full">{p.profession}</span>
                <span className="text-xs text-stone-400">{p.readTime} read</span>
              </div>
              <h3 className="font-display font-bold text-stone-900 group-hover:text-brand-700 transition-colors leading-snug mb-2">
                {p.title}
              </h3>
              <p className="text-stone-500 text-sm leading-relaxed line-clamp-3">{p.excerpt}</p>
              <div className="mt-4 pt-4 border-t border-stone-100 flex justify-between items-center">
                <time className="text-xs text-stone-400">{p.date}</time>
                <span className="text-xs text-brand-700 font-medium group-hover:underline">Read →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── How it works ───────────────────────────────────────────────────────── */
function HowItWorks() {
  const steps = [
    { n: '01', title: 'Choose your profession', body: 'Pick your role and we show only the tools relevant to your workflow — no generic lists.' },
    { n: '02', title: 'Read honest reviews',    body: 'Every tool is tested in real workflows. We cover pros, cons, pricing and who it\'s actually for.' },
    { n: '03', title: 'Try with our link',      body: 'Most tools have free trials. We earn a small commission if you upgrade — disclosed on every page.' },
  ]
  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="How it works" sub="Honest, profession-first tool discovery" />
        <div className="grid sm:grid-cols-3 gap-6">
          {steps.map(s => (
            <div key={s.n} className="flex gap-4">
              <div className="w-10 h-10 bg-brand-50 border border-brand-200 rounded-xl flex items-center justify-center font-display font-bold text-brand-600 text-sm flex-shrink-0">
                {s.n}
              </div>
              <div>
                <h3 className="font-semibold text-stone-900 mb-1">{s.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Newsletter ─────────────────────────────────────────────────────────── */
function Newsletter() {
  return (
    <section className="py-16 px-4 bg-stone-50">
      <div className="max-w-xl mx-auto text-center">
        <div className="bg-white border border-stone-200 rounded-3xl p-10 shadow-sm">
          <div className="text-3xl mb-3">📬</div>
          <h2 className="font-display font-bold text-2xl text-stone-900 mb-2">The AI tools digest</h2>
          <p className="text-stone-500 text-sm mb-6">Best new tools by profession, every week. No spam.</p>
          <form action="/api/subscribe" method="POST" className="flex gap-2">
            <input type="email" name="email" placeholder="your@email.com" required
              className="flex-1 px-4 py-2.5 text-sm border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 bg-stone-50" />
            <button type="submit"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-xl transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </form>
          <p className="text-xs text-stone-400 mt-3">Free forever. Unsubscribe anytime.</p>
        </div>
      </div>
    </section>
  )
}

/* ─── Shared UI ──────────────────────────────────────────────────────────── */
function SectionHeader({ title, sub, href }: { title: string; sub?: React.ReactNode; href?: string }) {
  return (
    <div className="flex items-end justify-between mb-7">
      <div>
        <h2 className="font-display font-bold text-2xl md:text-3xl text-stone-900">{title}</h2>
        {sub && <p className="text-stone-500 text-sm mt-1">{sub}</p>}
      </div>
      {href && (
        <Link href={href} className="text-sm text-brand-700 font-medium hover:underline hidden sm:block">
          View all →
        </Link>
      )}
    </div>
  )
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <svg key={i} className={`w-3 h-3 ${i <= Math.round(rating) ? 'text-amber-400' : 'text-stone-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  )
}
