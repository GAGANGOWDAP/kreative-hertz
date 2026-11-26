import React from 'react'
import { siteUrl } from '@/lib/seo-metadata'
import { companyDetails, ServiceItem, KnowledgeArticle } from '@/content'

export function OrganizationJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['FinancialService', 'LocalBusiness', 'ProfessionalService'],
    '@id': `${siteUrl}/#organization`,
    name: 'Kreative Hertz',
    alternateName: 'Kreative Hertz Advisory',
    slogan: 'Complexity 2 Simplicity',
    url: `${siteUrl}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/logo-full.png`,
      width: 1024,
      height: 1024
    },
    image: `${siteUrl}/images/hero-family.jpg`,
    description:
      'Fiduciary financial advisory and life strategy consultancy founded by Karthik R in Bengaluru, Karnataka. Specializing in life and health insurance audits, mutual fund SIP compounding, loan debt refinancing, and personal financial literacy.',
    telephone: companyDetails.phone,
    email: companyDetails.email,
    founder: {
      '@type': 'Person',
      name: 'Karthik R',
      jobTitle: 'Founder & Principal Consultant',
      description: 'Wealth Architect and Life Strategist advising families and professionals in Bengaluru.'
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: companyDetails.address.city,
      addressRegion: companyDetails.address.state,
      addressCountry: 'IN'
    },
    priceRange: '₹₹',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:30',
        closes: '19:00'
      }
    ],
    areaServed: [
      {
        '@type': 'City',
        name: 'Bengaluru'
      },
      {
        '@type': 'State',
        name: 'Karnataka'
      },
      {
        '@type': 'Country',
        name: 'India'
      }
    ],
    knowsAbout: [
      'Wealth Architecture',
      'Life Strategy',
      'Pure Term Life Insurance',
      'Uncapped Health Insurance',
      'Mutual Fund SIP Planning',
      'National Pension System (NPS)',
      'Home Loan Balance Transfer',
      'Real Estate Due Diligence',
      'Financial Gap Analysis'
    ]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function ServiceJsonLd({ service }: { service: ServiceItem }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${siteUrl}/services/${service.id}/#service`,
    name: service.title,
    description: service.shortDesc || service.fullDesc,
    provider: {
      '@type': 'FinancialService',
      name: 'Kreative Hertz',
      url: `${siteUrl}/`
    },
    serviceType: service.category,
    areaServed: {
      '@type': 'City',
      name: 'Bengaluru'
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: service.title,
      itemListElement: service.highlights.map((h, i) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: h
        }
      }))
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function ArticleJsonLd({ article }: { article: KnowledgeArticle }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${siteUrl}/knowledge-hub/${article.slug}/#article`,
    headline: article.title,
    description: article.excerpt || article.summary,
    image: article.image ? `${siteUrl}${article.image}` : `${siteUrl}/logo-full.png`,
    author: {
      '@type': 'Person',
      name: article.author || 'Karthik R',
      jobTitle: 'Wealth Architect'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Kreative Hertz',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo-full.png`
      }
    },
    datePublished: '2026-01-15T09:00:00+05:30',
    dateModified: '2026-01-15T09:00:00+05:30',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/knowledge-hub/${article.slug}/`
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function FaqJsonLd({ faqs }: { faqs: { q: string; a: string }[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a
      }
    }))
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; url: string }[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${siteUrl}${item.url}`
    }))
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
