import Link from 'next/link'

const COLS = [
  {
    title: 'Explore',
    links: [
      ['/tools', 'All Tools'],
      ['/compare', 'Compare Tools'],
      ['/blog', 'Blog'],
      ['/professions', 'By Profession'],
    ],
  },
  {
    title: 'Top Professions',
    links: [
      ['/professions/bookkeepers', 'Bookkeepers'],
      ['/professions/designers', 'Designers'],
      ['/professions/freelancers', 'Freelancers'],
      ['/professions/consultants', 'Consultants'],
      ['/professions/accountants', 'Accountants'],
    ],
  },
  {
    title: 'Legal',
    links: [
      ['/affiliate-disclosure', 'Affiliate Disclosure'],
      ['/privacy', 'Privacy Policy'],
      ['/contact', 'Contact'],
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-3 w-fit">
              <div className="w-7 h-7 bg-brand-600 rounded-lg flex items-center justify-center">
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8.5L6 11.5L13 4.5" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="font-display font-bold text-stone-900">AIToolsWork</span>
            </Link>
            <p className="text-sm text-stone-500 leading-relaxed max-w-[220px]">
              Honest AI tool reviews for B2B professionals. We disclose all affiliate links.
            </p>
          </div>

          {/* Cols */}
          {COLS.map(col => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="text-sm text-stone-600 hover:text-stone-900 transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-stone-100 pt-6 flex flex-col sm:flex-row justify-between items-start gap-2">
          <p className="text-xs text-stone-400">
            © {new Date().getFullYear()} AIToolsWork. Some links earn us a commission — at no extra cost to you.
          </p>
          <p className="text-xs text-stone-400">Built for B2B professionals worldwide.</p>
        </div>
      </div>
    </footer>
  )
}
