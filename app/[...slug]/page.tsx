import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { servicesData, articles } from '@/content'
import { generatePageMetadata } from '@/lib/seo-metadata'
import {
  ServiceJsonLd,
  ArticleJsonLd,
  BreadcrumbJsonLd
} from '@/components/seo/JsonLd'

// Feature Pages
import {
  AboutPage,
  OurStoryPage,
  FounderLeadershipPage,
  OurPhilosophyPage,
  OurApproachPage,
  FaqPage,
  PrivacyPage,
  TermsPage,
  DisclaimerPage
} from '@/features/company'

import {
  ServicesOverviewPage,
  ServiceCategoryPage,
  ProductsLandingPage,
  ServiceDetailPage
} from '@/features/services'

import { WealthArchitectPage } from '@/features/wealth-architect'

import {
  LifeStrategistPage,
  FinancialAwarenessPage,
  CollegeProgrammesPage,
  CorporateProgrammesPage
} from '@/features/life-strategist'

import { CommunityPage } from '@/features/community'

import {
  KnowledgeHubPage,
  KnowledgeArticleDetailPage
} from '@/features/knowledge-hub'

import {
  BookSessionPage,
  ContactPage
} from '@/features/consultation'

export const dynamicParams = false

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string[] }>
}): Promise<Metadata> {
  const resolvedParams = await params
  const slug = resolvedParams?.slug || []
  return generatePageMetadata(slug)
}

export async function generateStaticParams(): Promise<{ slug: string[] }[]> {
  const routeMap = new Map<string, { slug: string[] }>()

  function addRoute(segments: (string | undefined | null)[]) {
    const clean = segments
      .map((s) => (s ? String(s).trim() : ''))
      .filter(Boolean)
    if (clean.length === 0) return
    const key = clean.join('/')

    // Exclude root and system routes handled by explicit files
    const excluded = ['_not-found', 'not-found', '404', 'robots.txt', 'sitemap.xml']
    if (clean.length === 1 && excluded.includes(clean[0])) return

    if (!routeMap.has(key)) {
      routeMap.set(key, { slug: clean })
    }
  }

  // 1. Standalone pages and direct root aliases handled by [...slug]
  const standalonePages = [
    'about',
    'services',
    'products',
    'blog',
    'wealth-architect',
    'life-strategist',
    'strategy',
    'community',
    'learn',
    'earn',
    'knowledge-hub',
    'book-session',
    'contact',
    'faq',
    'privacy',
    'terms',
    'disclaimer',
    // Root-level aliases for direct navigation
    'story',
    'our-story',
    'founder',
    'leadership',
    'philosophy',
    'our-philosophy',
    'approach',
    'our-approach',
    'financial-awareness',
    'college-programmes',
    'college-programs',
    'corporate-programmes',
    'corporate-programs'
  ]
  standalonePages.forEach((page) => addRoute([page]))

  // 2. Service categories: /services/:category
  const serviceCategories = ['insurance', 'investments', 'loans', 'real-estate']
  serviceCategories.forEach((cat) => addRoute(['services', cat]))

  // 3. Service detail pages: /services/:id, /services/:slug, /wealth-architect/:id, /wealth-architect/:slug
  servicesData.forEach((s) => {
    addRoute(['services', s.id])
    addRoute(['services', s.slug])
    addRoute(['wealth-architect', s.id])
    addRoute(['wealth-architect', s.slug])
  })
  // Legacy alias
  addRoute(['services', 'family-health-security'])
  addRoute(['wealth-architect', 'family-health-security'])

  // 4. Articles: /blog/:slug and /knowledge-hub/:slug
  articles.forEach((a) => {
    addRoute(['blog', a.slug])
    addRoute(['knowledge-hub', a.slug])
    if (a.id) {
      addRoute(['blog', a.id])
      addRoute(['knowledge-hub', a.id])
    }
  })

  // 5. Dedicated About subpages: /about/:sub
  const aboutSubpages = [
    'story',
    'our-story',
    'founder',
    'leadership',
    'philosophy',
    'our-philosophy',
    'approach',
    'our-approach',
    'community'
  ]
  aboutSubpages.forEach((sub) => addRoute(['about', sub]))

  // 6. Dedicated Product subpages: /products/:sub
  const productSubpages = [
    'wealth-architect',
    'life-strategist',
    'financial-awareness',
    'college-programmes',
    'college-programs',
    'corporate-programmes',
    'corporate-programs'
  ]
  productSubpages.forEach((sub) => addRoute(['products', sub]))

  return Array.from(routeMap.values())
}

export default async function Subpage({
  params
}: {
  params: Promise<{ slug: string[] }>
}) {
  const resolvedParams = await params
  const slug = resolvedParams?.slug || []
  const primarySlug = slug[0] || ''
  const secondarySlug = slug[1] || ''

  // Breadcrumbs generator
  const breadcrumbs: { name: string; url: string }[] = [{ name: 'Home', url: '/' }]
  if (primarySlug) {
    const formattedPrimary = primarySlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    breadcrumbs.push({ name: formattedPrimary, url: `/${primarySlug}/` })
  }
  if (secondarySlug) {
    const formattedSecondary = secondarySlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    breadcrumbs.push({ name: formattedSecondary, url: `/${primarySlug}/${secondarySlug}/` })
  }

  // Category routes under /services/:category (insurance, investments, loans, real-estate)
  if (
    primarySlug === 'services' &&
    secondarySlug &&
    ['insurance', 'investments', 'loans', 'real-estate'].includes(secondarySlug)
  ) {
    return (
      <>
        <BreadcrumbJsonLd items={breadcrumbs} />
        <ServiceCategoryPage categorySlug={secondarySlug} />
      </>
    )
  }

  // Dynamic Service Detail: /services/:id or /wealth-architect/:id
  if ((primarySlug === 'services' || primarySlug === 'wealth-architect') && secondarySlug) {
    const targetId = secondarySlug === 'family-health-security' ? 'health-insurance' : secondarySlug
    const service = servicesData.find((s) => s.id === targetId || s.slug === targetId)
    if (!service) {
      notFound()
    }
    return (
      <>
        <BreadcrumbJsonLd
          items={[
            { name: 'Home', url: '/' },
            { name: 'Services', url: '/services/' },
            { name: service.title, url: `/services/${service.id}/` }
          ]}
        />
        <ServiceJsonLd service={service} />
        <ServiceDetailPage service={service} />
      </>
    )
  }

  // Dynamic Article Detail: /knowledge-hub/:slug or /blog/:slug
  if ((primarySlug === 'knowledge-hub' || primarySlug === 'blog') && secondarySlug) {
    const article = articles.find((a) => a.slug === secondarySlug || a.id === secondarySlug)
    if (!article) {
      notFound()
    }
    return (
      <>
        <BreadcrumbJsonLd
          items={[
            { name: 'Home', url: '/' },
            { name: 'Knowledge Hub', url: '/knowledge-hub/' },
            { name: article.title, url: `/knowledge-hub/${article.slug}/` }
          ]}
        />
        <ArticleJsonLd article={article} />
        <KnowledgeArticleDetailPage article={article} />
      </>
    )
  }

  // Dedicated About Subpages: /about/:sub
  if (primarySlug === 'about' && secondarySlug) {
    const pageComponent = (() => {
      if (secondarySlug === 'story' || secondarySlug === 'our-story') return <OurStoryPage />
      if (secondarySlug === 'founder' || secondarySlug === 'leadership') return <FounderLeadershipPage />
      if (secondarySlug === 'philosophy' || secondarySlug === 'our-philosophy') return <OurPhilosophyPage />
      if (secondarySlug === 'approach' || secondarySlug === 'our-approach') return <OurApproachPage />
      if (secondarySlug === 'community') return <CommunityPage />
      return null
    })()

    if (pageComponent) {
      return (
        <>
          <BreadcrumbJsonLd items={breadcrumbs} />
          {pageComponent}
        </>
      )
    }
  }

  // Dedicated Product Subpages: /products/:sub
  if (primarySlug === 'products' && secondarySlug) {
    const pageComponent = (() => {
      if (secondarySlug === 'wealth-architect') return <WealthArchitectPage />
      if (secondarySlug === 'life-strategist') return <LifeStrategistPage />
      if (secondarySlug === 'financial-awareness') return <FinancialAwarenessPage />
      if (secondarySlug === 'college-programmes' || secondarySlug === 'college-programs')
        return <CollegeProgrammesPage />
      if (secondarySlug === 'corporate-programmes' || secondarySlug === 'corporate-programs')
        return <CorporateProgrammesPage />
      return null
    })()

    if (pageComponent) {
      return (
        <>
          <BreadcrumbJsonLd items={breadcrumbs} />
          {pageComponent}
        </>
      )
    }
  }

  // Direct root aliases for company & product pages
  if (primarySlug && !secondarySlug) {
    if (primarySlug === 'story' || primarySlug === 'our-story') {
      return (
        <>
          <BreadcrumbJsonLd items={breadcrumbs} />
          <OurStoryPage />
        </>
      )
    }
    if (primarySlug === 'founder' || primarySlug === 'leadership') {
      return (
        <>
          <BreadcrumbJsonLd items={breadcrumbs} />
          <FounderLeadershipPage />
        </>
      )
    }
    if (primarySlug === 'philosophy' || primarySlug === 'our-philosophy') {
      return (
        <>
          <BreadcrumbJsonLd items={breadcrumbs} />
          <OurPhilosophyPage />
        </>
      )
    }
    if (primarySlug === 'approach' || primarySlug === 'our-approach') {
      return (
        <>
          <BreadcrumbJsonLd items={breadcrumbs} />
          <OurApproachPage />
        </>
      )
    }
    if (primarySlug === 'financial-awareness') {
      return (
        <>
          <BreadcrumbJsonLd items={breadcrumbs} />
          <FinancialAwarenessPage />
        </>
      )
    }
    if (primarySlug === 'college-programmes' || primarySlug === 'college-programs') {
      return (
        <>
          <BreadcrumbJsonLd items={breadcrumbs} />
          <CollegeProgrammesPage />
        </>
      )
    }
    if (primarySlug === 'corporate-programmes' || primarySlug === 'corporate-programs') {
      return (
        <>
          <BreadcrumbJsonLd items={breadcrumbs} />
          <CorporateProgrammesPage />
        </>
      )
    }
  }

  // Static Pages
  const staticPageComponent = (() => {
    if (primarySlug === 'about' && !secondarySlug) return <AboutPage />
    if ((primarySlug === 'wealth-architect' || primarySlug === 'services') && !secondarySlug)
      return <ServicesOverviewPage />
    if (primarySlug === 'products' && !secondarySlug) return <ProductsLandingPage />
    if ((primarySlug === 'life-strategist' || primarySlug === 'strategy') && !secondarySlug)
      return <LifeStrategistPage />
    if ((primarySlug === 'community' || primarySlug === 'learn' || primarySlug === 'earn') && !secondarySlug)
      return <CommunityPage />
    if ((primarySlug === 'knowledge-hub' || primarySlug === 'blog') && !secondarySlug)
      return <KnowledgeHubPage />
    if (primarySlug === 'book-session' && !secondarySlug) return <BookSessionPage />
    if (primarySlug === 'contact' && !secondarySlug) return <ContactPage />
    if (primarySlug === 'faq' && !secondarySlug) return <FaqPage />
    if (primarySlug === 'privacy' && !secondarySlug) return <PrivacyPage />
    if (primarySlug === 'terms' && !secondarySlug) return <TermsPage />
    if (primarySlug === 'disclaimer' && !secondarySlug) return <DisclaimerPage />
    return null
  })()

  if (staticPageComponent) {
    return (
      <>
        <BreadcrumbJsonLd items={breadcrumbs} />
        {staticPageComponent}
      </>
    )
  }

  // 404 for unhandled routes
  notFound()
}
