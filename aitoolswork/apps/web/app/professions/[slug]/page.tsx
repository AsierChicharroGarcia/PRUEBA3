import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { PROFESSIONS } from '@/lib/utils'

export async function generateStaticParams() {
  return PROFESSIONS.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const prof = PROFESSIONS.find(p => p.slug === params.slug)
  if (!prof) return {}
  return {
    title: `Best AI Tools for ${prof.label} in 2025`,
    description: `${prof.description}. Honest reviews with pricing, pros, cons and affiliate disclosures.`,
  }
}

const PROFESSION_TOOLS: Record<string, any[]> = {
  bookkeepers: [
    { slug:'dext',       name:'Dext',         rating:4.6, price:'$25/mo', badge:'Best Overall',  desc:'Receipt capture and data extraction automation' },
    { slug:'zapier',     name:'Zapier',        rating:4.6, price:'$19/mo', badge:'',              desc:'Automate invoice-to-task and client notification flows' },
    { slug:'notion-ai',  name:'Notion AI',     rating:4.8, price:'$10/mo', badge:'',              desc:'Organise client files and draft communications with AI' },
  ],
  designers: [
    { slug:'canva',      name:'Canva AI',      rating:4.6, price:'$13/mo', badge:'Best for Most', desc:'AI image generation, background removal and brand kits' },
    { slug:'notion-ai',  name:'Notion AI',     rating:4.8, price:'$10/mo', badge:'',              desc:'Project briefs, client proposals and documentation' },
    { slug:'loom',       name:'Loom',          rating:4.5, price:'$12/mo', badge:'',              desc:'Record design walkthroughs and async client reviews' },
  ],
  freelancers: [
    { slug:'notion-ai',  name:'Notion AI',     rating:4.8, price:'$10/mo', badge:'Best All-in-One', desc:'CRM, project management and AI writing in one place' },
    { slug:'zapier',     name:'Zapier',         rating:4.6, price:'$19/mo', badge:'',               desc:'Automate client onboarding and invoice delivery' },
    { slug:'clickup',    name:'ClickUp',        rating:4.4, price:'$7/mo',  badge:'Best Value',      desc:'Task management with built-in AI writing assistant' },
  ],
  consultants: [
    { slug:'notion-ai',  name:'Notion AI',     rating:4.8, price:'$10/mo', badge:'Top Pick',    desc:'AI-assisted proposals, reports and knowledge management' },
    { slug:'loom',       name:'Loom',           rating:4.5, price:'$12/mo', badge:'',            desc:'Async video for client updates without calls' },
    { slug:'monday',     name:'Monday.com',     rating:4.5, price:'$9/mo',  badge:'',            desc:'Client project tracking with automation' },
  ],
  accountants: [
    { slug:'dext',       name:'Dext',           rating:4.6, price:'$25/mo', badge:'Best Overall', desc:'Receipt and invoice processing with accounting integrations' },
    { slug:'zapier',     name:'Zapier',          rating:4.6, price:'$19/mo', badge:'',             desc:'Connect accounting software to client communication tools' },
    { slug:'grammarly',  name:'Grammarly',       rating:4.4, price:'$12/mo', badge:'',             desc:'Professional tone in all client-facing communications' },
  ],
  agencies: [
    { slug:'monday',     name:'Monday.com',     rating:4.5, price:'$9/mo',  badge:'Best Overall', desc:'Client project management with automation workflows' },
    { slug:'airtable',  name:'Airtable',       rating:4.3, price:'$10/mo', badge:'',             desc:'Client CRM and campaign tracking database' },
    { slug:'make',       name:'Make',           rating:4.5, price:'$9/mo',  badge:'Best Value',   desc:'Complex multi-step automation for client delivery' },
  ],
  lawyers: [
    { slug:'claude',     name:'Claude',         rating:4.9, price:'$20/mo', badge:'Best AI',      desc:'Contract review, legal research and document drafting' },
    { slug:'notion-ai',  name:'Notion AI',      rating:4.8, price:'$10/mo', badge:'',             desc:'Case notes, client communications and internal wiki' },
    { slug:'grammarly',  name:'Grammarly',      rating:4.4, price:'$12/mo', badge:'',             desc:'Precision writing for legal documents and client emails' },
  ],
  recruiters: [
    { slug:'airtable',  name:'Airtable',       rating:4.3, price:'$10/mo', badge:'Best ATS Alt', desc:'Candidate pipeline management with automations' },
    { slug:'loom',       name:'Loom',           rating:4.5, price:'$12/mo', badge:'',             desc:'Record job walkthroughs and interview prep videos' },
    { slug:'zapier',     name:'Zapier',         rating:4.6, price:'$19/mo', badge:'',             desc:'Auto-send candidate emails when pipeline stage changes' },
  ],
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="text-xs text-stone-500">{'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))} {rating}</span>
  )
}

export default function ProfessionPage({ params }: { params: { slug: string } }) {
  const prof = PROFESSIONS.find(p => p.slug === params.slug)
  if (!prof) notFound()

  const tools = PROFESSION_TOOLS[params.slug] || []

  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-12">

        {/* Header */}
        <div className="mb-10">
          <Link href="/professions" className="text-xs text-stone-400 hover:text-stone-600 mb-4 inline-block">← All professions</Link>
          <div className="flex items-center gap-4">
            <div className="text-5xl">{prof.emoji}</div>
            <div>
              <h1 className="font-display font-extrabold text-4xl text-stone-900">
                Best AI Tools for {prof.label}
              </h1>
              <p className="text-stone-500 mt-1">{prof.description}</p>
            </div>
          </div>
        </div>

        {/* Tools */}
        <div className="affiliate-note mb-6">⚠️ This page contains affiliate links</div>

        <div className="space-y-4 mb-12">
          {tools.map((t, i) => (
            <div key={t.slug} className="card p-5 flex flex-col sm:flex-row gap-4">
              <div className="flex items-center gap-3 sm:w-48 flex-shrink-0">
                <div className="w-10 h-10 bg-stone-100 rounded-xl flex items-center justify-center font-bold text-stone-500">
                  {i + 1}
                </div>
                <div>
                  <div className="font-display font-bold text-stone-900">{t.name}</div>
                  <Stars rating={t.rating} />
                </div>
              </div>
              <div className="flex-1">
                <p className="text-stone-500 text-sm leading-relaxed">{t.desc}</p>
                {t.badge && (
                  <span className="inline-block mt-2 text-xs font-semibold text-brand-700 bg-brand-50 border border-brand-100 px-2 py-0.5 rounded-full">
                    {t.badge}
                  </span>
                )}
              </div>
              <div className="flex sm:flex-col gap-2 sm:w-36 flex-shrink-0">
                <Link href={`/tools/${t.slug}`}
                  className="flex-1 sm:flex-none px-3 py-2 text-xs font-semibold text-center text-white bg-brand-600 hover:bg-brand-700 rounded-lg transition-colors">
                  Try free →
                </Link>
                <div className="text-xs text-stone-400 text-center">From {t.price}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Related blog posts */}
        <div className="border-t border-stone-100 pt-10">
          <h2 className="font-display font-bold text-xl text-stone-900 mb-4">Guides for {prof.label}</h2>
          <Link href={`/blog?profession=${params.slug}`}
            className="inline-flex items-center gap-2 text-brand-700 font-medium hover:underline">
            View all {prof.label.toLowerCase()} guides →
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
