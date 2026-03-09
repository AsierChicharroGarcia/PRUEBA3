import Link from 'next/link'
import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { TOOL_CATEGORIES, PROFESSIONS } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'All AI Tools – Browse by Category or Profession',
  description: 'Browse 100+ AI tools reviewed for B2B professionals. Filter by category or profession.',
}

const ALL_TOOLS = [
  { slug:'notion-ai',   name:'Notion AI',    tagline:'AI-powered workspace for teams and solo professionals',         category:'Productivity',       professions:['Consultants','Designers','Freelancers'], rating:4.8, price:'$10/mo', free:true,  affiliateUrl:'#', badge:"Editor's Pick" },
  { slug:'zapier',      name:'Zapier',        tagline:'Automate workflows between 6,000+ apps, no code required',      category:'Automation',         professions:['Freelancers','Agencies','Consultants'],  rating:4.6, price:'$19/mo',free:true,  affiliateUrl:'#', badge:'Best for Automation' },
  { slug:'monday',      name:'Monday.com',    tagline:'Visual project management with AI automation built in',         category:'Project Management', professions:['Agencies','Consultants'],                 rating:4.5, price:'$9/mo', free:false, affiliateUrl:'#', badge:'Top Rated' },
  { slug:'clickup',     name:'ClickUp',       tagline:'Everything app for tasks, docs, goals and team AI',             category:'Productivity',       professions:['Freelancers','Agencies'],                 rating:4.4, price:'$7/mo', free:true,  affiliateUrl:'#', badge:'Best Value' },
  { slug:'loom',        name:'Loom',          tagline:'AI-powered async video for teams who hate meetings',             category:'Communication',      professions:['Consultants','Designers','Agencies'],     rating:4.5, price:'$12/mo',free:true,  affiliateUrl:'#', badge:'' },
  { slug:'airtable',   name:'Airtable',      tagline:'Database-spreadsheet hybrid with AI-powered automations',       category:'Productivity',       professions:['Agencies','Recruiters'],                  rating:4.3, price:'$10/mo',free:true,  affiliateUrl:'#', badge:'' },
  { slug:'dext',        name:'Dext',          tagline:'AI receipt capture and bookkeeping automation tool',            category:'Finance',            professions:['Bookkeepers','Accountants'],              rating:4.6, price:'$25/mo',free:false, affiliateUrl:'#', badge:'Best for Bookkeepers' },
  { slug:'make',        name:'Make (Integromat)',tagline:'Visual automation builder for complex multi-step workflows', category:'Automation',         professions:['Agencies','Freelancers'],                 rating:4.5, price:'$9/mo', free:true,  affiliateUrl:'#', badge:'' },
  { slug:'elevenlabs',  name:'ElevenLabs',    tagline:'Hyper-realistic AI voice generation for content creators',     category:'Writing',            professions:['Freelancers','Agencies'],                 rating:4.7, price:'$5/mo', free:true,  affiliateUrl:'#', badge:'Best AI Voice' },
  { slug:'claude',      name:'Claude (Anthropic)',tagline:'Advanced AI assistant for writing, analysis and coding',   category:'Writing',            professions:['Consultants','Designers','Lawyers','Freelancers'], rating:4.9, price:'$20/mo',free:true, affiliateUrl:'#', badge:'Most Capable' },
  { slug:'grammarly',   name:'Grammarly',     tagline:'AI writing assistant for grammar, tone and clarity',           category:'Writing',            professions:['Consultants','Freelancers','Lawyers'],    rating:4.4, price:'$12/mo',free:true,  affiliateUrl:'#', badge:'' },
  { slug:'canva',       name:'Canva AI',      tagline:'Design with AI: generate images, remove backgrounds, resize',  category:'Design',             professions:['Designers','Freelancers','Agencies'],     rating:4.6, price:'$13/mo',free:true,  affiliateUrl:'#', badge:'Best for Non-Designers' },
]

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

export default function ToolsPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="font-display font-extrabold text-4xl text-stone-900 mb-2">All AI Tools</h1>
          <p className="text-stone-500">
            {ALL_TOOLS.length} tools reviewed. <span className="affiliate-note">Affiliate links disclosed</span>
          </p>
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          <span className="text-xs font-medium text-stone-500 self-center mr-1">Filter:</span>
          {TOOL_CATEGORIES.slice(0, 8).map(c => (
            <Link key={c} href={`/tools?category=${c.toLowerCase()}`}
              className="px-3 py-1.5 text-xs font-medium border border-stone-200 rounded-full text-stone-600 hover:border-brand-400 hover:text-brand-700 hover:bg-brand-50 transition-all">
              {c}
            </Link>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ALL_TOOLS.map(t => (
            <div key={t.slug} className="card p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-stone-100 rounded-xl flex items-center justify-center font-bold text-stone-500 text-lg">
                  {t.name[0]}
                </div>
                {t.badge && (
                  <span className="text-xs font-semibold px-2 py-0.5 bg-brand-50 text-brand-700 border border-brand-100 rounded-full">
                    {t.badge}
                  </span>
                )}
              </div>
              <h3 className="font-display font-bold text-stone-900 mb-0.5">{t.name}</h3>
              <p className="text-stone-500 text-xs leading-snug mb-3">{t.tagline}</p>
              <div className="flex items-center gap-2 mb-1">
                <Stars rating={t.rating} />
                <span className="text-xs text-stone-500">{t.rating}</span>
              </div>
              <div className="flex items-center gap-2 mb-4 text-xs text-stone-400">
                <span>{t.category}</span>
                <span>·</span>
                <span>{t.price}</span>
                {t.free && <span className="text-brand-700 bg-brand-50 border border-brand-100 px-1.5 py-0.5 rounded-full">Free tier</span>}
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
      </main>
      <Footer />
    </>
  )
}
