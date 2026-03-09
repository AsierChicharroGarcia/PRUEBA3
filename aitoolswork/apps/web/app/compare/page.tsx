import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Compare AI Tools – Side-by-Side Reviews',
  description: 'Compare AI tools side by side. Pricing, features, pros and cons for B2B professionals.',
}

const COMPARISONS = [
  { slug:'notion-ai-vs-coda-ai', a:'Notion AI', b:'Coda AI', profession:'Designers & Consultants', verdict:'Notion AI' },
  { slug:'zapier-vs-make',        a:'Zapier',   b:'Make',     profession:'Freelancers & Agencies',   verdict:'Tie' },
  { slug:'zapier-vs-n8n',         a:'Zapier',   b:'n8n',      profession:'Tech-savvy professionals',  verdict:'n8n (for devs)' },
  { slug:'clickup-vs-monday',     a:'ClickUp',  b:'Monday',   profession:'Agencies & Teams',          verdict:'Monday' },
  { slug:'claude-vs-chatgpt',     a:'Claude',   b:'ChatGPT',  profession:'All professionals',         verdict:'Claude' },
]

export default function ComparePage() {
  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-12">
        <div className="mb-10">
          <h1 className="font-display font-extrabold text-4xl text-stone-900 mb-2">Compare AI Tools</h1>
          <p className="text-stone-500">Side-by-side comparisons to help you pick the right tool.</p>
        </div>

        <div className="grid gap-4">
          {COMPARISONS.map(c => (
            <Link key={c.slug} href={`/compare/${c.slug}`}
              className="group card p-5 flex items-center gap-4">
              <div className="flex items-center gap-3 flex-1">
                <div className="w-10 h-10 bg-stone-100 rounded-xl flex items-center justify-center font-bold text-stone-500">{c.a[0]}</div>
                <span className="font-semibold text-stone-500">vs</span>
                <div className="w-10 h-10 bg-stone-100 rounded-xl flex items-center justify-center font-bold text-stone-500">{c.b[0]}</div>
                <div className="ml-2">
                  <div className="font-display font-bold text-stone-900 group-hover:text-brand-700 transition-colors">
                    {c.a} vs {c.b}
                  </div>
                  <div className="text-xs text-stone-400">{c.profession}</div>
                </div>
              </div>
              <div className="hidden sm:block text-right flex-shrink-0">
                <div className="text-xs text-stone-400 mb-0.5">Our pick</div>
                <div className="text-sm font-semibold text-brand-700">{c.verdict}</div>
              </div>
              <span className="text-stone-400 group-hover:text-brand-600 transition-colors">→</span>
            </Link>
          ))}
        </div>

        <div className="mt-10 p-6 bg-stone-50 border border-stone-200 rounded-2xl text-center">
          <p className="text-stone-600 text-sm mb-3">Can't find the comparison you need?</p>
          <a href="mailto:compare@aitoolsforwork.com"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline">
            Request a comparison →
          </a>
        </div>
      </main>
      <Footer />
    </>
  )
}
