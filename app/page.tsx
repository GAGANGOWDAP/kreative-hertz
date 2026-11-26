import React from 'react'
import type { Metadata } from 'next'
import { PageShell } from '@/components/layout/PageShell'
import { generatePageMetadata } from '@/lib/seo-metadata'
import { OrganizationJsonLd } from '@/components/seo/JsonLd'
import {
  HeroSection,
  TrustIndicatorsSection,
  FinancialSolutionsGrid,
  TwoDisciplinesOverview,
  HowWeWorkSection,
  HomeBookingCtaSection
} from '@/features/home'
import {
  FinancialGapAnalysisSection,
  SevenPillarsSection
} from '@/features/wealth-architect'
import { KnowledgeHubHomeSection } from '@/features/knowledge-hub'

export const metadata: Metadata = generatePageMetadata(['home'])

export default function HomePage() {
  return (
    <PageShell>
      {/* STRUCTURED DATA FOR SEARCH ENGINES */}
      <OrganizationJsonLd />

      {/* SECTION 01: HERO */}
      <HeroSection />

      {/* SECTION 02: TRUST INDICATORS */}
      <TrustIndicatorsSection />

      {/* SECTION 03: FINANCIAL SOLUTIONS (4 CORE CATEGORIES) */}
      <FinancialSolutionsGrid />

      {/* SECTION 04: WEALTH ARCHITECT & LIFE STRATEGIST */}
      <TwoDisciplinesOverview />

      {/* SECTION 05: HOW WE WORK (PRESERVED ZIGZAG DESIGN) */}
      <HowWeWorkSection />

      {/* SECTION 06: FINANCIAL GAP ANALYSIS */}
      <FinancialGapAnalysisSection />

      {/* SECTION 07: SEVEN FINANCIAL PILLARS */}
      <SevenPillarsSection />

      {/* SECTION 08: KNOWLEDGE HUB (3 FEATURED ARTICLES) */}
      <KnowledgeHubHomeSection />

      {/* SECTION 09: CONSULTATION CALL TO ACTION */}
      <HomeBookingCtaSection />
    </PageShell>
  )
}
