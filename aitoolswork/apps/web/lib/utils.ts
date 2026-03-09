import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  })
}

export function slugify(str: string) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export const PROFESSIONS = [
  { slug: 'bookkeepers',  label: 'Bookkeepers',  emoji: '📒', description: 'Invoice processing, reconciliation and client billing AI' },
  { slug: 'designers',    label: 'Designers',     emoji: '🎨', description: 'Creative AI tools for freelance and agency designers' },
  { slug: 'consultants',  label: 'Consultants',   emoji: '💼', description: 'AI for proposals, research and client management' },
  { slug: 'freelancers',  label: 'Freelancers',   emoji: '💻', description: 'All-in-one AI tools for independent professionals' },
  { slug: 'accountants',  label: 'Accountants',   emoji: '🧮', description: 'Tax, compliance and financial reporting AI' },
  { slug: 'agencies',     label: 'Agencies',      emoji: '🏢', description: 'AI to scale agency operations and client delivery' },
  { slug: 'lawyers',      label: 'Lawyers',       emoji: '⚖️', description: 'Legal research, contract review and document AI' },
  { slug: 'recruiters',   label: 'Recruiters',    emoji: '🔍', description: 'AI for sourcing, screening and candidate outreach' },
]

export const TOOL_CATEGORIES = [
  'Productivity', 'Automation', 'Writing', 'Design', 'Finance',
  'Communication', 'Project Management', 'Analytics', 'HR & Recruiting', 'Legal',
]
