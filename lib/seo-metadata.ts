import type { Metadata } from 'next'
import { servicesData, articles } from '@/content'

const isGithubPages = process.env.GITHUB_PAGES === 'true' || process.env.GITHUB_ACTIONS === 'true'
export const siteUrl = isGithubPages
  ? 'https://gagangowdap.github.io/kreative-hertz'
  : 'https://kreativehertz.in'
export const basePath = isGithubPages ? '/kreative-hertz' : ''

export interface SeoConfig {
  title: string
  description: string
  keywords: string[]
  canonicalPath: string
  ogType?: 'website' | 'article'
  image?: string
}

const defaultImage = `${siteUrl}/logo-full.png`

export const staticPageSeoMap: Record<string, SeoConfig> = {
  home: {
    title: 'Financial Advisor in Bengaluru | Financial Advisor Bangalore | Kreative Hertz',
    description:
      'Kreative Hertz is a fiduciary financial advisor in Bengaluru (Bangalore) founded by Karthik R. Financial planning services in Bengaluru and financial advisory services in India across insurance audits, mutual fund SIPs, and debt optimization.',
    keywords: [
      'Financial Advisor in Bengaluru',
      'Wealth Architect Bengaluru',
      'Life Strategist Bengaluru',
      'Objective Financial Planning India',
      'Fiduciary Financial Advisory Bengaluru',
      'Mutual Fund SIP Planning Bengaluru',
      'Term Insurance Advisor Bengaluru',
      'Real Estate Due Diligence Bengaluru'
    ],
    canonicalPath: '/',
    ogType: 'website'
  },
  about: {
    title: 'About Kreative Hertz | Financial Advisory Firm in Bengaluru',
    description:
      'Learn about Kreative Hertz, a financial advisory firm in Bengaluru established in June 2022 by Karthik R. Dedicated to objective wealth architecture, ethical protection, and financial advisory services in India.',
    keywords: [
      'About Kreative Hertz',
      'Karthik R Financial Advisor',
      'Fiduciary Practice Bengaluru',
      'Financial Consultancy Story',
      'Objective Money Advice India'
    ],
    canonicalPath: '/about/',
    ogType: 'website'
  },
  services: {
    title: 'Financial Planning Services in Bengaluru | 15 Core Solutions | Kreative Hertz',
    description:
      'Explore 15 objective financial solutions across Insurance, Investments, Loans, and Real Estate due diligence. All engagements adhere to our strict fiduciary suitability standard.',
    keywords: [
      'Financial Planning Services Bengaluru',
      'Wealth Management Services',
      'Insurance Advisory Bengaluru',
      'Home Loan Advisory Bengaluru',
      'Portfolio Compounding India'
    ],
    canonicalPath: '/services/',
    ogType: 'website'
  },
  'services-insurance': {
    title: 'Insurance Advisory Services in Bengaluru | Pure Term & Health | Kreative Hertz',
    description:
      'Diagnostic insurance audits, uncapped health insurance without room-rent restrictions, pure term life covers, and critical illness safeguards in Bengaluru.',
    keywords: [
      'Insurance Advisory Services Bengaluru',
      'Pure Term Life Insurance Bengaluru',
      'Health Insurance Room Rent Cap Audit',
      'Family Risk Protection India',
      'Critical Illness Policy Review'
    ],
    canonicalPath: '/services/insurance/',
    ogType: 'website'
  },
  'services-investments': {
    title: 'Mutual Fund & Wealth Compounding Advisor in Bengaluru | Kreative Hertz',
    description:
      'Goal-aligned asset allocation, disciplined mutual fund SIP planning, NPS retirement structuring, and conflict-free portfolio health audits in Bengaluru.',
    keywords: [
      'Mutual Fund Investment Advisor Bengaluru',
      'SIP Planning Bengaluru',
      'NPS Retirement Account Advisory',
      'Asset Allocation Strategy India',
      'Portfolio Rebalancing Bengaluru'
    ],
    canonicalPath: '/services/investments/',
    ogType: 'website'
  },
  'services-loans': {
    title: 'Loan Advisory & Mortgage Refinancing in Bengaluru | Kreative Hertz',
    description:
      'Home loan origination, balance transfer interest rate reduction hacks, loan against property, and working capital debt structuring in Bengaluru.',
    keywords: [
      'Home Loan Advisory Bengaluru',
      'Mortgage Balance Transfer Bengaluru',
      'Loan Against Property Structuring',
      'Debt Optimization Advisor',
      'Lowest Home Loan Interest Spread'
    ],
    canonicalPath: '/services/loans/',
    ogType: 'website'
  },
  'services-real-estate': {
    title: 'Real Estate Due Diligence & Property Advisory Bengaluru | Kreative Hertz',
    description:
      'Institutional due diligence for residential plots, title deeds verification, encumbrance scrutiny, and BDA/RERA compliance in Bengaluru.',
    keywords: [
      'Real Estate Due Diligence Bengaluru',
      'Residential Plot Verification Bengaluru',
      'Title Deeds Encumbrance Audit',
      'BDA RERA Property Verification',
      'Property Advisory Bengaluru'
    ],
    canonicalPath: '/services/real-estate/',
    ogType: 'website'
  },
  'wealth-architect': {
    title: 'Wealth Advisor & Wealth Manager Bangalore | Financial Planner Bangalore | Kreative Hertz',
    description:
      'Wealth management in Bengaluru and investment advisor Bangalore services by Karthik R. Structured portfolio evaluation, 5 Structural Audit Pillars, and mutual fund SIP planning.',
    keywords: [
      'Wealth Architect Bengaluru',
      'Financial Gap Analysis Calculator',
      'Human Life Value Multiplier India',
      'Diagnostic Financial Audit',
      'Fee Only Financial Consultant'
    ],
    canonicalPath: '/wealth-architect/',
    ogType: 'website'
  },
  'life-strategist': {
    title: 'Personal Financial Advisor Bangalore | Personal Financial Planning | Kreative Hertz',
    description:
      'Personal financial advisor Bangalore and financial consultant in Bangalore for families and students. Demystifying money psychology, ethical financial habits, and debt discipline.',
    keywords: [
      'Life Strategist Bengaluru',
      '7 Pillars of Personal Finance',
      'Financial Literacy for College Students',
      'Money Psychology Habits',
      'Financial Education Curriculum'
    ],
    canonicalPath: '/life-strategist/',
    ogType: 'website'
  },
  'knowledge-hub': {
    title: 'Knowledge Hub & Financial Research Blueprints | Kreative Hertz',
    description:
      'Objective research blueprints exploring insurance fine print, step-up SIP compounding mathematics, loan interest spread audits, and family financial defense.',
    keywords: [
      'Financial Advisory Research India',
      'Insurance Fine Print Analysis',
      'SIP Compounding Mathematics',
      'Home Loan Balance Transfer Hack',
      'Financial Education Blueprints'
    ],
    canonicalPath: '/knowledge-hub/',
    ogType: 'website'
  },
  'book-session': {
    title: 'Financial Planning Consultation | Financial Advisor Consultation in Bengaluru | Kreative Hertz',
    description:
      'Book a confidential financial planning consultation with wealth management consultant Karthik R in Bengaluru. Zero sales pressure, no upfront diagnostic fees, and 100% fiduciary clarity.',
    keywords: [
      'Book Financial Consultation Bengaluru',
      'Financial Advisory Appointment',
      'Karthik R Consultation',
      'Confidential Portfolio Audit'
    ],
    canonicalPath: '/book-session/',
    ogType: 'website'
  },
  contact: {
    title: 'Financial Advisor Consultation in Bengaluru | Financial Consultant in Bangalore | Kreative Hertz',
    description:
      'Schedule a financial advisor consultation in Bengaluru with Karthik R at Kreative Hertz. Telephone: +91 94828 97253, Email: fulfil@kreativehertz.in, or message our direct WhatsApp desk.',
    keywords: [
      'Contact Kreative Hertz',
      'Financial Advisor Phone Bengaluru',
      'Kreative Hertz Office Bengaluru',
      'WhatsApp Financial Desk'
    ],
    canonicalPath: '/contact/',
    ogType: 'website'
  },
  faq: {
    title: 'Frequently Asked Questions | Advisory Practice & Fees | Kreative Hertz',
    description:
      'Direct answers regarding our fiduciary standard, fee structure, Financial Gap Analysis, life and health insurance audits, and investment methodology.',
    keywords: [
      'Kreative Hertz FAQ',
      'Financial Advisory Fees India',
      'Fiduciary Standard Questions',
      'Gap Analysis FAQ'
    ],
    canonicalPath: '/faq/',
    ogType: 'website'
  },
  privacy: {
    title: 'Privacy Policy | Data Protection & Confidentiality | Kreative Hertz',
    description:
      'Our commitment to safeguarding client financial records, policy documents, and personal identity with institutional privacy standards.',
    keywords: ['Privacy Policy Kreative Hertz', 'Client Data Protection', 'Financial Confidentiality'],
    canonicalPath: '/privacy/',
    ogType: 'website'
  },
  terms: {
    title: 'Terms & Conditions | Advisory Engagement Terms | Kreative Hertz',
    description:
      'Terms of service, client advisory engagement boundaries, and regulatory compliance standards governing Kreative Hertz advisory services.',
    keywords: ['Terms of Service Kreative Hertz', 'Advisory Terms', 'Client Agreement'],
    canonicalPath: '/terms/',
    ogType: 'website'
  },
  disclaimer: {
    title: 'Regulatory Disclosures & Disclaimers | IRDAI & AMFI Notice | Kreative Hertz',
    description:
      'Mandatory statutory disclosures regarding mutual fund market risks, insurance solicitations, and institutional credit approvals in accordance with Indian regulations.',
    keywords: ['Regulatory Disclaimer', 'IRDAI Disclosure', 'Mutual Fund Risk Warning', 'AMFI Compliance'],
    canonicalPath: '/disclaimer/',
    ogType: 'website'
  }
}

export function generatePageMetadata(slug: string[]): Metadata {
  const primary = slug[0] || 'home'
  const secondary = slug[1]

  // Category page: /services/:category
  if (primary === 'services' && secondary && ['insurance', 'investments', 'loans', 'real-estate'].includes(secondary)) {
    const configKey = `services-${secondary}`
    const config = staticPageSeoMap[configKey] || staticPageSeoMap['services']
    return buildMetadata(config)
  }

  // Service Detail page: /services/:id or /wealth-architect/:id
  if ((primary === 'services' || primary === 'wealth-architect') && secondary) {
    const targetId = secondary === 'family-health-security' ? 'health-insurance' : secondary
    const service = servicesData.find((s) => s.id === targetId)
    if (service) {
      const config: SeoConfig = {
        title: `${service.title} in Bengaluru | ${service.category} | Kreative Hertz`,
        description: service.shortDesc || `${service.title} advisory by Kreative Hertz in Bengaluru. ${service.tagline}`,
        keywords: [
          `${service.title} Bengaluru`,
          `${service.category} Advisory India`,
          ...service.highlights.slice(0, 3)
        ],
        canonicalPath: `/services/${service.id}/`,
        ogType: 'website'
      }
      return buildMetadata(config)
    }
  }

  // Knowledge Hub Article: /knowledge-hub/:slug or /blog/:slug
  if ((primary === 'knowledge-hub' || primary === 'blog') && secondary) {
    const article = articles.find((a) => a.slug === secondary)
    if (article) {
      const config: SeoConfig = {
        title: `${article.title} | Research Blueprint | Kreative Hertz`,
        description: article.excerpt || article.summary,
        keywords: [
          article.title,
          `${article.category} Research India`,
          'Financial Literacy Blueprint',
          'Karthik R Research'
        ],
        canonicalPath: `/knowledge-hub/${article.slug}/`,
        ogType: 'article',
        image: article.image ? `${siteUrl}${article.image}` : defaultImage
      }
      return buildMetadata(config)
    }
  }

  // Static / Standalone Page
  const staticConfig = staticPageSeoMap[primary]
  if (staticConfig) {
    return buildMetadata(staticConfig)
  }

  // Fallback for subpages (e.g. /about/founder, /products/financial-awareness)
  const formattedTitle = secondary
    ? `${secondary.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())} | ${primary.toUpperCase()} | Kreative Hertz`
    : `${primary.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())} | Kreative Hertz`

  return buildMetadata({
    title: formattedTitle,
    description: `Explore ${formattedTitle} at Kreative Hertz. Complexity 2 Simplicity in Bengaluru, Karnataka.`,
    keywords: ['Kreative Hertz', primary, secondary || ''],
    canonicalPath: `/${slug.join('/')}/`,
    ogType: 'website'
  })
}

function buildMetadata(config: SeoConfig): Metadata {
  const canonicalUrl = `${siteUrl}${config.canonicalPath}`
  const imageUrl = config.image || defaultImage

  return {
    title: {
      absolute: config.title
    },
    description: config.description,
    keywords: config.keywords,
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title: config.title,
      description: config.description,
      url: canonicalUrl,
      siteName: 'Kreative Hertz',
      locale: 'en_IN',
      type: config.ogType || 'website',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: config.title
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: config.title,
      description: config.description,
      images: [imageUrl]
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
}
