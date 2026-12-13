import type { Metadata } from 'next'
import './globals.css'
import { Analytics } from '@/components/Analytics'

export const metadata: Metadata = {
  metadataBase: new URL('https://x-nch.com'),
  title: {
    default: 'XNCH Systems - Deterministic control planes for production AI',
    template: '%s - XNCH Systems',
  },
  description:
    'XNCH Systems designs, deploys, and operates governed agent runtimes and GPU inference infrastructure. Fixed-scope audits, platform builds, and reliability retainers for engineering teams.',
  openGraph: {
    type: 'website',
    siteName: 'XNCH Systems',
    title: 'XNCH Systems - Deterministic control planes for production AI',
    description:
      'Governed agent runtimes, policy-gated execution, and GPU inference infrastructure. Fixed-scope audits, platform builds, and reliability retainers.',
    url: 'https://x-nch.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="xnch-paper-texture">{children}<Analytics /></body>
    </html>
  )
}