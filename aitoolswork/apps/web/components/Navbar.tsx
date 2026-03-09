'use client'
import Link from 'next/link'
import { useState } from 'react'

const NAV = [
  { href: '/tools',       label: 'Tools' },
  { href: '/compare',     label: 'Compare' },
  { href: '/blog',        label: 'Blog' },
  { href: '/professions', label: 'By Profession' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-stone-50/90 backdrop-blur-sm border-b border-stone-100">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center shadow-sm group-hover:bg-brand-700 transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 8.5L6 11.5L13 4.5" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-display font-bold text-[17px] text-stone-900 tracking-tight">
            AITools<span className="text-brand-600">Work</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-0.5">
          {NAV.map(n => (
            <Link key={n.href} href={n.href}
              className="px-3.5 py-2 text-sm font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors">
              {n.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/newsletter"
            className="px-4 py-2 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-xl transition-colors shadow-sm">
            Free newsletter →
          </Link>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(o => !o)} className="md:hidden p-2" aria-label="Menu">
          <div className={`w-5 h-0.5 bg-stone-700 mb-1.5 transition-all duration-200 ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-5 h-0.5 bg-stone-700 mb-1.5 transition-all duration-200 ${open ? 'opacity-0' : ''}`} />
          <div className={`w-5 h-0.5 bg-stone-700 transition-all duration-200 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-stone-100 bg-white px-4 py-3 space-y-1">
          {NAV.map(n => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50 rounded-lg">
              {n.label}
            </Link>
          ))}
          <Link href="/newsletter" onClick={() => setOpen(false)}
            className="block mt-2 px-3 py-2.5 text-sm font-semibold text-white bg-brand-600 rounded-xl text-center">
            Free newsletter →
          </Link>
        </div>
      )}
    </header>
  )
}
