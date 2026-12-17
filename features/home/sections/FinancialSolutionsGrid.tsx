import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionBadge } from '@/components/shared/SectionBadge'
import { FinancialSolutionCard } from '@/features/services/components/FinancialSolutionCard'

export function FinancialSolutionsGrid() {
  const categories = [
    {
      number: '01',
      id: 'insurance',
      title: 'Insurance Advisory',
      eyebrow: 'Risk Transfer & Family Protection',
      countBadge: '5 Core Solutions',
      imageSrc: '/images/insurance-advisory.webp',
      imageAlt: 'Insurance Advisory & Risk Transfer Architecture',
      description:
        'Diagnostic policy audits, zero room-rent capping health covers, and high-coverage pure term life to shield family balance sheets against catastrophic shocks.',
      solutions: [
        { title: 'Life Insurance Architecture', slug: 'life-insurance' },
        { title: 'Health Insurance Audit & Coverage', slug: 'health-insurance' },
        { title: 'Motor & Fleet Insurance Structuring', slug: 'motor-insurance' },
        { title: 'International Travel Protection', slug: 'travel-insurance' },
        { title: 'Business & Commercial Liability Risk', slug: 'business-insurance' }
      ],
      hubHref: '/services/insurance',
      ctaText: 'Explore Insurance Advisory'
    },
    {
      number: '02',
      id: 'investments',
      title: 'Investments & Compounding',
      eyebrow: 'Disciplined Capital Compounding',
      countBadge: '4 Core Solutions',
      imageSrc: '/images/investments-compounding.webp',
      imageAlt: 'Wealth Creation, Compounding & Asset Allocation',
      description:
        'Goal-oriented asset allocation, disciplined mutual fund SIPs, NPS retirement accounts, and unbiased portfolio audits aligned strictly with your risk profile.',
      solutions: [
        { title: 'Mutual Funds & Disciplined SIPs', slug: 'mutual-funds' },
        { title: 'Holistic Wealth Architecture', slug: 'financial-planning' },
        { title: 'Inflation-Adjusted Retirement Architecture', slug: 'retirement-planning' },
        { title: 'Higher Education Wealth Accumulation', slug: 'child-education-fund' }
      ],
      hubHref: '/services/investments',
      ctaText: 'Explore Investments & Compounding'
    },
    {
      number: '03',
      id: 'loans',
      title: 'Loans & Credit Structuring',
      eyebrow: 'Debt Architecture & Refinancing',
      countBadge: '4 Core Solutions',
      imageSrc: '/images/loans-credit-structuring.webp',
      imageAlt: 'Loans, Mortgages & Credit Architecture',
      description:
        'Transparent mortgage origination, balance transfer interest rate reduction hacks, and working capital structuring to minimize lifetime debt costs.',
      solutions: [
        { title: 'Home Loans & Balance Transfer Optimization', slug: 'home-loans' },
        { title: 'Personal Loan Consolidation & Structuring', slug: 'personal-loans' },
        { title: 'Enterprise & Business Expansion Financing', slug: 'business-loans' },
        { title: 'Loan Against Property (LAP) Architecture', slug: 'loan-against-property' }
      ],
      hubHref: '/services/loans',
      ctaText: 'Explore Loans & Credit'
    },
    {
      number: '04',
      id: 'real-estate',
      title: 'Real Estate Due Diligence',
      eyebrow: 'Property Due Diligence & Plots',
      countBadge: '2 Core Solutions',
      imageSrc: '/images/real-estate-due-diligence.webp',
      imageAlt: 'Real Estate Due Diligence & Property Advisory',
      description:
        'Verified residential plots, title deeds scrutiny, and regulatory due diligence in Bengaluru to ensure safe and compliant property ownership.',
      solutions: [
        { title: 'Residential Property & Real Estate Advisory', slug: 'residential-property' },
        { title: 'Commercial & Investment Property Advisory', slug: 'investment-property' }
      ],
      hubHref: '/services/real-estate',
      ctaText: 'Explore Real Estate Advisory'
    }
  ]

  return (
    <section className="section-institutional py-12 sm:py-16 bg-[#FFFFFF] border-b border-[#DCE5E0] scroll-mt-28" id="financial-solutions">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <SectionBadge>Structured Solutions</SectionBadge>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#17211E] font-heading tracking-tight mb-2 sm:mb-3">
              Four Core Financial Disciplines
            </h2>
            <p className="text-sm sm:text-base text-[#4F615A] leading-relaxed">
              Objective, conflict-free guidance spanning protection, compounding, debt financing, and verified property due diligence. All engagements adhere to our strict fiduciary standard.
            </p>
          </div>

          <Link
            href="/services"
            className="hidden md:inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#073B32] hover:text-[#0FA878] transition-colors group shrink-0"
          >
            <span>Explore All 15 Services Directory</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>

        {/* 4-Category Balanced Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {categories.map((cat) => (
            <FinancialSolutionCard
              key={cat.id}
              number={cat.number}
              eyebrow={cat.eyebrow}
              title={cat.title}
              countBadge={cat.countBadge}
              description={cat.description}
              imageSrc={cat.imageSrc}
              imageAlt={cat.imageAlt}
              solutions={cat.solutions}
              hubHref={cat.hubHref}
              ctaText={cat.ctaText}
            />
          ))}
        </div>

        {/* Mobile View All Link */}
        <div className="mt-8 text-center md:hidden">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#073B32] hover:text-[#0FA878] transition-colors"
          >
            <span>Explore All 15 Services Directory</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}
