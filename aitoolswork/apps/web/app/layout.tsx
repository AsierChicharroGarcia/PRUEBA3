import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || 'https://aitoolsforwork.com'),
  title: {
    default: 'AI Tools for Work – Honest Reviews by Profession',
    template: '%s | AI Tools for Work',
  },
  description: 'Curated AI tool comparisons for bookkeepers, designers, freelancers and consultants. Find the right tool for your workflow.',
  openGraph: {
    siteName: 'AI Tools for Work',
    locale: 'en_US',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  )
}
