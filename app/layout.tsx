import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Kanit } from 'next/font/google'
import './globals.css'

const kanit = Kanit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: 'Parv Patel, Machine Learning Engineer',
  description:
    'Final-year Data Science and Engineering student at IIT Palakkad, working on computer vision, deepfake detection, clinical prediction and financial NLP. Looking for a full-time ML role from mid-2027.',
  keywords: [
    'machine learning',
    'FastAPI',
    'PyTorch',
    'computer vision',
    'deep learning',
    'IIT Palakkad',
  ],
  authors: [{ name: 'Parv Patel' }],
  creator: 'Parv Patel',
  metadataBase: new URL('https://parvpatel.me'), // Fallback URL for absolute resolution
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Parv Patel, Machine Learning Engineer',
    description:
      'Final-year Data Science and Engineering student at IIT Palakkad, working on computer vision, deepfake detection, clinical prediction and financial NLP. Looking for a full-time ML role from mid-2027.',
    url: 'https://parvpatel.me',
    siteName: 'Parv Patel Portfolio',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Parv Patel, Machine Learning Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Parv Patel, Machine Learning Engineer',
    description: 'Final-year Data Science and Engineering student at IIT Palakkad, working on computer vision, deepfake detection, clinical prediction and financial NLP. Looking for a full-time ML role from mid-2027.',
    images: ['/og.png'],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#141414' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // JSON-LD structured data for Person Schema
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Parv Patel',
    url: 'https://parvpatel.me',
    sameAs: ['https://github.com/Parvptl', 'https://www.linkedin.com/in/parvptl/'],
    jobTitle: 'Machine Learning Engineer',
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'IIT Palakkad',
    },
    knowsAbout: [
      'Machine Learning',
      'Computer Vision',
      'Deep Learning',
      'FastAPI',
      'PyTorch',
      'Docker',
      'TypeScript',
      'PostgreSQL',
    ],
  }

  return (
    <html lang="en" className={`dark scroll-smooth ${kanit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      {/* suppressHydrationWarning: browser extensions (Grammarly et al.) inject
          attributes onto <body> before hydration. Applies to this element's own
          attributes only — mismatches in children are still reported. */}
      <body
        suppressHydrationWarning
        className={`${kanit.className} antialiased bg-[#0C0C0C] text-[#D7E2EA]`}
      >
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
