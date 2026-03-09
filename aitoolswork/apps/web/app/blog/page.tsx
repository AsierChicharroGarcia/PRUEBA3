import Link from 'next/link'
import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { getPosts } from '@/lib/db'

export const metadata: Metadata = {
  title: 'Blog – AI Tool Reviews & Comparisons',
  description: 'In-depth AI tool reviews, comparisons and tutorials for B2B professionals.',
}

export const revalidate = 3600 // revalidate every hour

export default async function BlogPage() {
  let posts = []
  try {
    posts = await getPosts(50)
  } catch {
    // DB not available in dev without connection — show placeholder
  }

  const PLACEHOLDER = [
    { slug: 'best-ai-tools-bookkeepers-2025',       title: 'Best AI Tools for Bookkeepers in 2025',         excerpt: 'We tested 14 tools across invoice automation, bank reconciliation and client comms.',     profession: 'Bookkeepers', readTime: '8 min', published_at: '2025-03-05', featured: true },
    { slug: 'zapier-alternatives-accounting-firms',  title: 'Zapier Alternatives for Small Accounting Firms', excerpt: "Zapier's pricing has changed. We compared Make, n8n and Pabbly for accounting workflows.", profession: 'Accountants', readTime: '6 min', published_at: '2025-02-28', featured: false },
    { slug: 'notion-ai-vs-coda-ai-designers',        title: 'Notion AI vs Coda AI for Freelance Designers',   excerpt: 'Two powerful AI workspaces. One winner for creatives billing by the hour.',                profession: 'Designers',   readTime: '7 min', published_at: '2025-02-20', featured: false },
    { slug: 'how-to-automate-client-onboarding-ai',  title: 'How to Automate Client Onboarding with AI',      excerpt: 'Step-by-step guide to building a zero-touch onboarding pipeline for consulting firms.',   profession: 'Consultants', readTime: '9 min', published_at: '2025-02-15', featured: true },
    { slug: 'best-ai-invoice-tools-self-employed',   title: 'Best AI Invoice Tools for the Self-Employed',    excerpt: 'From FreshBooks to Dext — we tested every AI invoicing tool for UK and US freelancers.',  profession: 'Freelancers', readTime: '7 min', published_at: '2025-02-10', featured: false },
    { slug: 'make-vs-zapier-freelancers',             title: 'Make vs Zapier for Freelancers in 2025',          excerpt: 'Both automate workflows. But they have very different price points and learning curves.',   profession: 'Freelancers', readTime: '6 min', published_at: '2025-02-05', featured: false },
  ]

  const displayPosts = posts.length > 0 ? posts : PLACEHOLDER

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-10">
          <h1 className="font-display font-extrabold text-4xl text-stone-900 mb-2">Blog</h1>
          <p className="text-stone-500">In-depth AI tool reviews, updated weekly.</p>
        </div>

        {/* Featured */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {displayPosts.filter((p: any) => p.featured).map((p: any) => (
            <Link key={p.slug} href={`/blog/${p.slug}`}
              className="group card p-6 bg-gradient-to-br from-brand-50 to-white border-brand-100">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-semibold text-brand-700 bg-brand-100 px-2 py-0.5 rounded-full">Featured</span>
                <span className="text-xs text-stone-400">{p.readTime} read</span>
              </div>
              <h2 className="font-display font-bold text-xl text-stone-900 group-hover:text-brand-700 transition-colors leading-snug mb-2">
                {p.title}
              </h2>
              <p className="text-stone-500 text-sm leading-relaxed line-clamp-2">{p.excerpt}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-stone-400">{p.profession} · {p.published_at?.slice(0,10) || p.date}</span>
                <span className="text-xs text-brand-700 font-medium">Read →</span>
              </div>
            </Link>
          ))}
        </div>

        {/* All posts grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayPosts.filter((p: any) => !p.featured).map((p: any) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group card p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full">{p.profession}</span>
                <span className="text-xs text-stone-400">{p.readTime} read</span>
              </div>
              <h3 className="font-display font-bold text-stone-900 group-hover:text-brand-700 transition-colors leading-snug mb-2">
                {p.title}
              </h3>
              <p className="text-stone-500 text-xs leading-relaxed line-clamp-3">{p.excerpt}</p>
              <time className="block mt-3 text-xs text-stone-400">{p.published_at?.slice(0,10) || p.date}</time>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
