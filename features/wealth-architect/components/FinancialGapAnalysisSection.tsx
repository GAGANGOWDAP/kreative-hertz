'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { CheckCircle2, ArrowRight, ChevronRight } from 'lucide-react'
import { gapAnalysisAreas, companyDetails } from '@/content'
import { SectionBadge } from '@/components/shared/SectionBadge'
import { getServiceIcon } from '@/components/shared/ServiceIcon'

export function FinancialGapAnalysisSection() {
  const [activeArea, setActiveArea] = useState(gapAnalysisAreas[0])

  const whatsappNumber = companyDetails.phone.replace(/[^0-9]/g, '')

  return (
    <section className="section-institutional py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E2EBE5] scroll-mt-28" id="gap-analysis">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Title Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <SectionBadge>Diagnostic Stewardship</SectionBadge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#142C3E] font-heading tracking-tight mb-2 sm:mb-3">
              Financial Gap Analysis
            </h2>
            <p className="text-sm sm:text-base text-[#4F615A] leading-relaxed">
              Evaluate your household cashflow surplus, life protection shortfalls, emergency liquidity, and retirement compounding targets against institutional wealth benchmarks.
            </p>
          </div>

          <Link
            href="/wealth-architect#gap-analysis"
            className="hidden md:inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0A5A42] hover:text-[#11A778] transition-colors group shrink-0"
          >
            <span>Complete Audit Methodology</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>

        {/* 5 Structural Audit Pillars */}
        <div>
            {/* Mobile / Tablet Horizontal Pill Bar */}
            <div className="flex lg:hidden overflow-x-auto gap-2 pb-2 scrollbar-none mb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
              {gapAnalysisAreas.map((area) => {
                const isSelected = activeArea.id === area.id
                return (
                  <button
                    key={area.id}
                    onClick={() => setActiveArea(area)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-all shrink-0 ${
                      isSelected
                        ? 'bg-[#0A5A42] text-[#F7FAF8] border-[#0A5A42] shadow-xs'
                        : 'bg-white text-[#4F615A] border-[#CAD9D0] hover:border-[#0A5A42]'
                    }`}
                  >
                    <span>{area.title}</span>
                  </button>
                )
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Navigation List (Desktop) */}
              <div className="hidden lg:block lg:col-span-5 space-y-2">
                {gapAnalysisAreas.map((area) => {
                  const isSelected = activeArea.id === area.id
                  return (
                    <button
                      key={area.id}
                      onClick={() => setActiveArea(area)}
                      className={`w-full text-left p-3.5 xl:p-4 rounded-xl border transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-white border-[#0A5A42] shadow-sm'
                          : 'bg-white/80 border-[#E2EBE5] hover:bg-white hover:border-[#0A5A42]/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            isSelected ? 'bg-[#0A5A42] text-white' : 'bg-[#E8F3ED] text-[#0A5A42]'
                          }`}
                        >
                          {getServiceIcon(area.icon)}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#142C3E]">{area.title}</div>
                          <div className="text-[11px] text-[#0A5A42] font-semibold">{area.subtitle}</div>
                        </div>
                      </div>
                      <ChevronRight size={16} className={isSelected ? 'text-[#0A5A42]' : 'text-[#8C9EA8]'} />
                    </button>
                  )
                })}
              </div>

              {/* Details Card */}
              <div className="lg:col-span-7">
                <div className="institutional-card p-5 sm:p-6 lg:p-7 bg-white rounded-2xl border border-[#E2EBE5] shadow-[0_2px_12px_rgba(20,44,62,0.05)]">
                  <div className="text-[10px] sm:text-[11px] font-bold text-[#0A5A42] uppercase tracking-wider mb-1">
                    {activeArea.subtitle}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#142C3E] mb-2 font-heading">
                    {activeArea.title}
                  </h3>
                  <p className="text-xs text-[#4F615A] leading-relaxed mb-4">
                    {activeArea.description}
                  </p>

                  <div className="border border-[#E2EBE5] rounded-xl p-3.5 sm:p-4 bg-[#F7FAF8] mb-5">
                    <div className="text-[11px] font-bold text-[#0A5A42] uppercase tracking-wider mb-2.5">
                      Verification Checkpoints
                    </div>
                    <div className="space-y-2">
                      {activeArea.checks.map((check, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-[#2B2A29]">
                          <CheckCircle2 size={13} className="text-[#11A778] flex-shrink-0 mt-0.5" />
                          <span>{check}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 items-center">
                    <Link href="/book-session" className="btn-primary text-xs py-2.5 px-4 rounded-xl">
                      <span>Request a Gap Analysis Review</span>
                      <ArrowRight size={13} />
                    </Link>
                    <a
                      href={`https://wa.me/${whatsappNumber}?text=Hello%20Karthik%20R,%20I%20would%20like%20to%20discuss%20a%20gap%20review%20regarding%20${encodeURIComponent(activeArea.title)}.`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary text-xs py-2.5 px-4 rounded-xl"
                    >
                      <span>Inquire via WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
        </div>
      </div>
    </section>
  )
}
