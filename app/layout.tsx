import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, DM_Sans } from 'next/font/google'
import './globals.css'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const isGithubPages = process.env.GITHUB_PAGES === 'true' || process.env.GITHUB_ACTIONS === 'true'
const basePath = isGithubPages ? '/kreative-hertz' : ''
const siteUrl = isGithubPages ? 'https://gagangowdap.github.io/kreative-hertz' : 'https://kreativehertz.in'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Kreative Hertz | Wealth Architect & Life Strategist | Complexity 2 Simplicity',
    template: '%s | Kreative Hertz'
  },
  description: 'Comprehensive financial advisory, life & health insurance, mutual fund compounding, loan financing, and financial education by Kreative Hertz. Complexity 2 Simplicity.',
  keywords: [
    'Kreative Hertz',
    'Complexity 2 Simplicity',
    'Wealth Architect',
    'Life Strategist',
    'Financial Services India',
    'Life Insurance',
    'Health Insurance',
    'Mutual Funds SIP',
    'Home Loans',
    'Personal Loans',
    'Business Loans',
    'Loan Against Property',
    'Financial Literacy',
    'Karthik R'
  ],
  authors: [{ name: 'Kreative Hertz' }, { name: 'Karthik R' }],
  creator: 'Kreative Hertz',
  publisher: 'Kreative Hertz',
  icons: {
    icon: `${basePath}/logo-icon.png`,
    apple: `${basePath}/logo-icon.png`,
    shortcut: `${basePath}/logo-icon.png`
  },
  openGraph: {
    title: 'Kreative Hertz | Wealth Architect & Life Strategist',
    description: 'Transforming financial complexity into actionable simplicity through ethical protection and disciplined wealth architecture.',
    url: siteUrl,
    siteName: 'Kreative Hertz',
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Kreative Hertz - Wealth Architect & Life Strategist'
      }
    ],
    locale: 'en_IN',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kreative Hertz | Wealth Architect & Life Strategist',
    description: 'Transforming financial complexity into actionable simplicity through ethical protection and disciplined wealth architecture.',
    images: [`${siteUrl}/og-image.png`]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  }
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#073B32',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${plusJakartaSans.variable} ${dmSans.variable}`}>
      <body className="antialiased selection:bg-[#E7F2ED] selection:text-[#073B32] font-sans">
        {children}
      </body>
    </html>
  )
}
