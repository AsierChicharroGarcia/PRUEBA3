import Link from 'next/link'
import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { PROFESSIONS } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'AI Tools by Profession – Find Tools for Your Role',
  description: 'Browse AI tools curated for your specific profession. Bookkeepers, designers, consultants, freelancers and more.',
}

export default function ProfessionsPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-10">
          <h1 className="font-display font-extrabold text-4xl text-stone-900 mb-2">Tools by Profession</h1>
          <p className="text-stone-500">No generic lists. Every tool is reviewed for your specific workflow.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROFESSIONS.map(p => (
            <Link key={p.slug} href={`/professions/${p.slug}`}
              className="group card p-6 flex flex-col">
              <div className="text-4xl mb-3">{p.emoji}</div>
              <h2 className="font-display font-bold text-lg text-stone-900 group-hover:text-brand-700 transition-colors mb-1">
                {p.label}
              </h2>
              <p className="text-stone-500 text-sm leading-relaxed flex-1">{p.description}</p>
              <span className="mt-4 text-xs text-brand-700 font-medium group-hover:underline">View tools →</span>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
