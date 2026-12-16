import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { getAssetPath } from '@/lib/assets'
import { PageShell } from '@/components/layout/PageShell'
import { SectionBadge } from '@/components/shared/SectionBadge'
import { HeroBackground } from '@/components/shared/HeroBackground'
import {
  ArrowRight, ArrowLeft, ShieldCheck, CheckCircle2, Phone, Mail,
  HelpCircle, Award, Users, Compass, Briefcase, ChevronRight,
  ChevronLeft, Clock, MapPin, AlertCircle, Home, Check
} from 'lucide-react'
import {
  companyDetails, servicesData, strategyPillars, gapAnalysisAreas,
  personalFinanceAwareness, collegeProgramModules, communityEcosystem,
  articles, ServiceItem, KnowledgeArticle
} from '@/content'
import { ServicesExplorer } from '@/features/services/components/ServicesExplorer'
import { FinancialSolutionCard } from '@/features/services/components/FinancialSolutionCard'
import { FinancialGapAnalysisSection } from '@/features/wealth-architect'
import { ServiceIcon } from '@/components/shared/ServiceIcon'

export function ServicesOverviewPage() {
  const categories = [
    {
      number: '01',
      title: 'Insurance Advisory',
      slug: 'insurance',
      badge: 'Risk Transfer',
      count: '5 Core Solutions',
      imageSrc: '/images/insurance-advisory.webp',
      imageAlt: 'Insurance Advisory & Risk Transfer Architecture',
      desc: 'Pure risk transfer structuring covering term life, family health, motor, travel, and commercial risks without investment traps.',
      services: servicesData.filter((s) => s.category === 'Insurance')
    },
    {
      number: '02',
      title: 'Investments & Compounding',
      slug: 'investments',
      badge: 'Wealth Architecture',
      count: '4 Core Solutions',
      imageSrc: '/images/investments-compounding.webp',
      imageAlt: 'Wealth Creation, Compounding & Asset Allocation',
      desc: 'Goal-oriented asset allocation across diversified mutual funds, step-up SIPs, inflation-adjusted retirement, and child education funds.',
      services: servicesData.filter((s) => s.category === 'Investments' || s.category === 'Investments & Wealth Creation')
    },
    {
      number: '03',
      title: 'Loans & Credit Structuring',
      slug: 'loans',
      badge: 'Debt Architecture',
      count: '4 Core Solutions',
      imageSrc: '/images/loans-credit-structuring.webp',
      imageAlt: 'Loans, Mortgages & Credit Architecture',
      desc: 'External benchmark-linked home loans, balance transfer refinancing, credit card consolidation, and business working capital.',
      services: servicesData.filter((s) => s.category === 'Loans' || s.category === 'Loans & Credit Solutions')
    },
    {
      number: '04',
      title: 'Real Estate Due Diligence',
      slug: 'real-estate',
      badge: 'Buyer Representation',
      count: '2 Core Solutions',
      imageSrc: '/images/real-estate-due-diligence.webp',
      imageAlt: 'Real Estate Due Diligence & Property Advisory',
      desc: 'Conflict-free buyer advisory, Karnataka RERA verification, realistic rental yield audits, and title deed scrutiny.',
      services: servicesData.filter((s) => s.category === 'Real Estate')
    }
  ]

  return (
    <PageShell>
      {/* 1. Hero */}
      <section className="relative overflow-hidden py-14 sm:py-20 bg-[#0A382A] border-b border-[#0A5A42]/30">
        <HeroBackground
          imageSrc="/images/hero-services.jpg"
          alt="Comprehensive Financial Advisory Services & Wealth Architecture"
          variant="dark"
        />
        <div className="relative z-10 container max-w-6xl mx-auto flex flex-col justify-center px-4 sm:px-6">
          <div className="max-w-2xl lg:max-w-xl xl:max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A5A42]/80 border border-[#11A778]/50 text-[#F7FAF8] text-xs font-semibold backdrop-blur-xs mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#11A778]" />
              <span>Financial Advisory Services</span>
            </div>
            <h1 className="h1 mb-3 font-heading text-[#F7FAF8]">Comprehensive Financial Services</h1>
            <p className="text-xs font-mono font-bold text-[#11A778] uppercase tracking-wider mb-4">
              Understand · Analyse · Strategise
            </p>
            <p className="text-base text-[#E8F3ED] leading-relaxed max-w-xl mb-6">
              Explore 15 institutional financial solutions organized into four transparent practice areas. Every service is provided under a fiduciary standard of objective clarity.
            </p>
            <div className="flex flex-wrap gap-3 items-center">
              <Link
                href="/book-session"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#11A778] hover:bg-[#0A5A42] text-white font-semibold text-xs shadow-[0_4px_16px_rgba(17,167,120,0.35)] border border-[#11A778] transition-all group"
              >
                <span>Book Discovery Session</span>
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#F7FAF8]/10 hover:bg-[#F7FAF8]/20 text-[#F7FAF8] font-semibold text-xs border border-[#F7FAF8]/40 backdrop-blur-xs transition-all"
              >
                <span>About Our Fiduciary Model</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Four Main Categories Grid */}
      <section className="section-institutional bg-[#F7FAF8]">
        <div className="container">
          <div className="section-title-wrap max-w-3xl mb-8">
            <SectionBadge>Practice Divisions</SectionBadge>
            <h2 className="h2 mb-2 font-heading">Explore by Category</h2>
            <p className="text-sm text-[#4F615A]">
              Click into any category to view its dedicated overview, methodologies, and individual service specifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-12">
            {categories.map((cat) => (
              <FinancialSolutionCard
                key={cat.slug}
                number={cat.number}
                eyebrow={cat.badge}
                title={cat.title}
                countBadge={cat.count}
                description={cat.desc}
                imageSrc={cat.imageSrc}
                imageAlt={cat.imageAlt}
                solutions={cat.services}
                hubHref={`/services/${cat.slug}`}
                ctaText={`Explore ${cat.title} Hub`}
              />
            ))}
          </div>

          {/* Interactive Filterable Explorer */}
          <div className="pt-8 border-t border-[#E2EBE5]">
            <div className="section-title-wrap max-w-3xl mb-6">
              <SectionBadge>Searchable Directory</SectionBadge>
              <h2 className="h2 mb-2 font-heading">All 15 Financial Services</h2>
              <p className="text-sm text-[#4F615A]">
                Use the directory below to search by keyword or filter across all offerings.
              </p>
            </div>
            <ServicesExplorer />
          </div>
        </div>
      </section>

      {/* 3. Diagnostic Section */}
      <FinancialGapAnalysisSection />

      {/* 4. Closing Action */}
      <section className="section-institutional bg-[#FFFFFF] border-t border-[#E2EBE5]">
        <div className="container max-w-3xl text-center flex flex-col items-center">
          <h2 className="h2 mb-3 font-heading text-center">Need Assistance Navigating Solutions?</h2>
          <p className="text-xs text-[#4F615A] mb-6 max-w-xl mx-auto text-center">
            Schedule a diagnostic consultation with Karthik R to evaluate which solutions fit your family or business balance sheet.
          </p>
          <Link href="/book-session" className="btn-primary text-xs py-3 px-6 mx-auto">
            <span>Book a Consultation</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </PageShell>
  )
}

// Dedicated Category Landing Page: /services/:category
