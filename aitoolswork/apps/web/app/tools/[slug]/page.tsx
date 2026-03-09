import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const TOOLS: Record<string, any> = {
  'notion-ai': {
    name: 'Notion AI', category: 'Productivity', rating: 4.8, price: '$10/mo', free: true,
    affiliateUrl: '#', commission: '50% first year',
    tagline: 'AI-powered workspace for teams and solo professionals',
    description: 'Notion AI supercharges the already-powerful Notion workspace with an AI assistant that writes, summarises, translates and brainstorms directly inside your notes and databases.',
    pros: ['Deeply integrated with Notion databases', 'Great for drafting client communications', 'Summarises meeting notes instantly', 'Available on all plan tiers (paid add-on)'],
    cons: ['Requires existing Notion subscription', 'AI credits consumed per use', 'Not ideal for advanced coding tasks'],
    verdict: 'The best AI tool for professionals already using Notion as their operating system. The AI layer makes it 3x more powerful for knowledge work.',
    pricing: [
      { plan: 'Free', price: '$0/mo', features: ['Basic Notion features', 'No AI included'] },
      { plan: 'Plus + AI', price: '$16/mo', features: ['Unlimited pages', 'AI writing assistant', 'Unlimited file uploads'] },
      { plan: 'Business + AI', price: '$18/mo', features: ['Everything in Plus', 'Advanced permissions', 'Audit log'] },
    ],
    professions: ['Consultants', 'Designers', 'Freelancers', 'Agencies'],
  },
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const tool = TOOLS[params.slug]
  if (!tool) return {}
  return {
    title: `${tool.name} Review – Is It Worth It in 2025?`,
    description: `Honest review of ${tool.name} for B2B professionals. Pricing, pros, cons and best alternatives.`,
  }
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[1,2,3,4,5].map(i => (
        <svg key={i} className={`w-4 h-4 ${i <= Math.round(rating) ? 'text-amber-400' : 'text-stone-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  )
}

export default function ToolPage({ params }: { params: { slug: string } }) {
  const tool = TOOLS[params.slug]
  if (!tool) notFound()

  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-12">

        {/* Breadcrumb */}
        <nav className="text-xs text-stone-400 mb-6 flex gap-1.5">
          <Link href="/tools" className="hover:text-stone-600">Tools</Link>
          <span>/</span>
          <span className="text-stone-600">{tool.name}</span>
        </nav>

        <div className="affiliate-note mb-5">
          ⚠️ This review contains affiliate links — we earn a commission if you sign up
        </div>

        {/* Tool header */}
        <div className="flex flex-col md:flex-row gap-6 mb-10 p-6 bg-white border border-stone-200 rounded-2xl">
          <div className="w-16 h-16 bg-stone-100 rounded-2xl flex items-center justify-center font-display font-bold text-2xl text-stone-500 flex-shrink-0">
            {tool.name[0]}
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap gap-2 mb-2">
              <h1 className="font-display font-extrabold text-3xl text-stone-900">{tool.name}</h1>
              <span className="self-center text-xs font-medium text-brand-700 bg-brand-50 border border-brand-100 px-2.5 py-1 rounded-full">{tool.category}</span>
            </div>
            <p className="text-stone-500 mb-3">{tool.tagline}</p>
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-1.5">
                <Stars rating={tool.rating} />
                <span className="font-semibold text-stone-700">{tool.rating}</span>
                <span className="text-stone-400 text-sm">/ 5</span>
              </div>
              <span className="text-stone-300">|</span>
              <span className="text-sm text-stone-500">From {tool.price}</span>
              {tool.free && <span className="text-xs text-brand-700 bg-brand-50 border border-brand-100 px-2 py-0.5 rounded-full">Free tier available</span>}
            </div>
          </div>
          <div className="flex flex-col gap-2 md:min-w-[160px]">
            <a href={tool.affiliateUrl} target="_blank" rel="noopener sponsored"
              className="px-5 py-3 text-sm font-semibold text-center text-white bg-brand-600 hover:bg-brand-700 rounded-xl transition-colors">
              Try {tool.name} →
            </a>
            <p className="text-xs text-center text-stone-400">We earn {tool.commission}</p>
          </div>
        </div>

        {/* Description */}
        <section className="mb-8">
          <h2 className="font-display font-bold text-xl text-stone-900 mb-3">What is {tool.name}?</h2>
          <p className="text-stone-600 leading-relaxed">{tool.description}</p>
        </section>

        {/* Pros & Cons */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="bg-brand-50 border border-brand-100 rounded-2xl p-5">
            <h3 className="font-semibold text-brand-800 mb-3">✅ Pros</h3>
            <ul className="space-y-2">
              {tool.pros.map((p: string) => (
                <li key={p} className="text-sm text-stone-700 flex gap-2">
                  <span className="text-brand-500 flex-shrink-0">•</span>{p}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
            <h3 className="font-semibold text-red-800 mb-3">❌ Cons</h3>
            <ul className="space-y-2">
              {tool.cons.map((c: string) => (
                <li key={c} className="text-sm text-stone-700 flex gap-2">
                  <span className="text-red-400 flex-shrink-0">•</span>{c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Verdict */}
        <div className="bg-stone-900 text-white rounded-2xl p-6 mb-8">
          <h3 className="font-display font-bold text-lg mb-2">🏆 Our verdict</h3>
          <p className="text-stone-300 leading-relaxed">{tool.verdict}</p>
        </div>

        {/* Pricing */}
        <section className="mb-8">
          <h2 className="font-display font-bold text-xl text-stone-900 mb-4">Pricing</h2>
          <div className="grid sm:grid-cols-3 gap-3">
            {tool.pricing.map((p: any, i: number) => (
              <div key={p.plan} className={`rounded-2xl p-5 border ${i === 1 ? 'border-brand-300 bg-brand-50' : 'border-stone-200 bg-white'}`}>
                <div className="font-semibold text-stone-900 mb-0.5">{p.plan}</div>
                <div className="font-display font-bold text-2xl text-stone-900 mb-3">{p.price}</div>
                <ul className="space-y-1.5">
                  {p.features.map((f: string) => (
                    <li key={f} className="text-xs text-stone-600 flex gap-1.5"><span className="text-brand-500">✓</span>{f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Best for */}
        <section className="mb-8">
          <h2 className="font-display font-bold text-xl text-stone-900 mb-3">Best for</h2>
          <div className="flex flex-wrap gap-2">
            {tool.professions.map((p: string) => (
              <Link key={p} href={`/professions/${p.toLowerCase()}`}
                className="px-4 py-2 bg-white border border-stone-200 text-sm text-stone-600 rounded-full hover:border-brand-300 hover:text-brand-700 transition-all">
                {p}
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 p-6 bg-brand-600 rounded-2xl">
          <div className="flex-1">
            <h3 className="font-display font-bold text-white text-lg mb-1">Ready to try {tool.name}?</h3>
            <p className="text-brand-100 text-sm">Start free — no credit card needed for the basic plan.</p>
          </div>
          <a href={tool.affiliateUrl} target="_blank" rel="noopener sponsored"
            className="self-start px-6 py-3 bg-white text-brand-700 font-semibold rounded-xl hover:bg-brand-50 transition-colors text-sm">
            Get started →
          </a>
        </div>
      </main>
      <Footer />
    </>
  )
}
