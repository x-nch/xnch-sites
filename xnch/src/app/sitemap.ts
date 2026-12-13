import type { MetadataRoute } from 'next'
import { NOTES } from '@/lib/notes'

export const dynamic = 'force-static'

const PATHS = [
  '',
  '/architecture',
  '/services',
  '/services/audit',
  '/services/ai-infra-setup',
  '/services/infra-platform',
  '/services/retainer',
  '/services/websites-digital-marketing',
  '/pricing',
  '/courses',
  '/early-circle',
  '/ai-without-illusions',
  '/nexi',
  '/xnch',
  '/perspectives',
  ...NOTES.map((note) => `/perspectives/${note.slug}`),
  '/projects',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
]

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({
    url: `https://x-nch.com${path}`,
    lastModified: '2026-12-09',
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.7,
  }))
}
