'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { getAssetPath } from '@/lib/assets'
import { ArrowRight, ChevronRight, CheckCircle2 } from 'lucide-react'
import { SectionBadge } from '@/components/shared/SectionBadge'

export function TwoDisciplinesOverview() {
  const [activeTab, setActiveTab] = useState<'wealth' | 'life'>('wealth')

  const disciplines = [
    {
      id: 'wealth',
      badge: 'DISCIPLINE 01 · WEALTH ARCHITECT',
      title: 'Wealth Architect',
      tagline: 'Diagnostic Architecture & Fiduciary Execution',
      motto: ['Understand', 'Analyse', 'Strategise'],
      description:
        'Evaluating individual financial situations, auditing existing insurance and investment contracts, identifying critical liabilities, and structuring goal-aligned wealth solutions.',
      image: '/images/hero-architecture.jpg',
      link: '/wealth-architect',
      ctaText: 'Explore Wealth Architecture',
      isPrimaryCta: true,
      capabilities: [
        {
          title: 'Structured Planning',
          subtitle: 'Holistic wealth creation & cashflow engineering'
        },
        {
          title: 'Portfolio Strategy',
          subtitle: 'Disciplined mutual fund SIPs, NPS & bonds'
        },
        {
          title: 'Risk Protection',
          subtitle: 'Human Life Value term cover & uncapped health'
        },
        {
          title: 'Asset Management',
          subtitle: 'Institutional home loans & verified real estate'
        }
      ]
    },
    {
      id: 'life',
      badge: 'DISCIPLINE 02 · LIFE STRATEGIST',
      title: 'Life Strategist',
      tagline: 'Financial Literacy & Money Psychology',
      motto: ['Learn', 'Plan', 'Grow'],
      description:
        'Demystifying the language of personal finance. We educate students, young earners, and families on money psychology, evaluating fine print, and avoiding speculative traps.',
      image: '/pathways/pathway-develop-myself.jpg',
      link: '/life-strategist',
      ctaText: 'Explore Life Strategy',
      isPrimaryCta: false,
      capabilities: [
        {
          title: 'Financial Literacy',
          subtitle: 'Diagnostic fine print reading & credit discipline'
        },
        {
          title: 'Personal Discipline',
          subtitle: 'Money psychology & delayed gratification habits'
        },
        {
          title: 'Responsible Decisions',
          subtitle: 'Ethical family protection before speculative yield'
        },
        {
          title: 'Campus & Family Growth',
          subtitle: '30–40 Hr campus curriculums & 7 literacy pillars'
        }
      ]
    }
  ]

  return (
    <section className="section-institutional py-16 sm:py-20 lg:py-24 bg-[#F7FAF8] border-b border-[#E2EBE5] scroll-mt-28" id="disciplines">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div className="section-title-wrap max-w-3xl mb-8 sm:mb-10">
          <SectionBadge>Brand Architecture</SectionBadge>
          <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#142C3E] font-heading tracking-tight mb-2 sm:mb-3">
            Two Integrated Disciplines
          </h2>
          <p className="text-sm sm:text-base text-[#4F615A] leading-relaxed">
            Kreative Hertz approaches personal finance through two complementary dimensions: diagnostic wealth architecture and educational life strategy.
          </p>
        </div>

        {/* Mobile / Tablet Tab Switcher */}
        <div className="flex lg:hidden rounded-xl bg-[#E8F3ED] p-1 mb-6 max-w-xs mx-auto border border-[#CAD9D0]">
          <button
            type="button"
            onClick={() => setActiveTab('wealth')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all text-center ${
              activeTab === 'wealth'
                ? 'bg-[#0A5A42] text-[#F7FAF8] shadow-xs'
                : 'text-[#4F615A] hover:text-[#142C3E]'
            }`}
          >
            Wealth Architect
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('life')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all text-center ${
              activeTab === 'life'
                ? 'bg-[#0A5A42] text-[#F7FAF8] shadow-xs'
                : 'text-[#4F615A] hover:text-[#142C3E]'
            }`}
          >
            Life Strategist
          </button>
        </div>

        {/* Editorial Disciplines Grid: Side-by-side on lg+, tab-toggled on mobile/tablet */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {disciplines.map((d) => {
            const isVisible =
              (d.id === 'wealth' && activeTab === 'wealth') ||
              (d.id === 'life' && activeTab === 'life')
            return (
              <div
                key={d.id}
                className={`group flex flex-col bg-white rounded-2xl border border-[#E2EBE5] shadow-[0_2px_12px_rgba(20,44,62,0.04)] hover:shadow-[0_16px_36px_rgba(20,44,62,0.09)] hover:border-[#0A5A42]/35 transition-all duration-300 overflow-hidden ${
                  isVisible ? 'flex' : 'hidden lg:flex'
                }`}
              >
                {/* Visual Photographic Header with Editorial Badge */}
                <div className="relative aspect-[24/10] lg:aspect-[24/9] w-full overflow-hidden bg-[#E8F3ED]">
                  <Image
                    src={getAssetPath(d.image)}
                    alt={d.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 group-hover:brightness-[1.03] transition-all duration-500 ease-out"
                  />
                  {/* Subtle grounding vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142C3E]/60 via-[#142C3E]/20 to-transparent pointer-events-none" />

                  {/* Frosted Pillar Pill Badge */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#142C3E]/85 backdrop-blur-md text-[10px] sm:text-[11px] font-bold tracking-wider text-[#F7FAF8] uppercase border border-white/20 shadow-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#11A778]" />
                      {d.badge}
                    </span>
                  </div>
                </div>

                {/* Card Interior Details */}
                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between bg-white">
                  <div>
                    {/* Tagline & Title */}
                    <span className="text-[11px] font-bold text-[#0A5A42] uppercase tracking-wider block mb-1">
                      {d.tagline}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#142C3E] mb-2 font-heading leading-tight group-hover:text-[#0A5A42] transition-colors">
                      {d.title}
                    </h3>

                    {/* Tri-part Motto Pill */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E8F3ED] text-[#0A5A42] text-xs font-bold mb-4 border border-[#0A5A42]/10">
                      {d.motto.map((m, idx) => (
                        <React.Fragment key={idx}>
                          {idx > 0 && <span className="text-[#11A778]">·</span>}
                          <span>{m}</span>
                        </React.Fragment>
                      ))}
                    </div>

                    {/* Concise Editorial Description */}
                    <p className="text-xs sm:text-sm text-[#4F615A] leading-relaxed mb-5">
                      {d.description}
                    </p>

                    {/* 2x2 Structured Capabilities Matrix */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                      {d.capabilities.map((cap, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl border border-[#E2EBE5] bg-[#F7FAF8] hover:border-[#0A5A42]/25 transition-colors"
                        >
                          <div className="flex items-center gap-1.5 mb-1">
                            <CheckCircle2 size={13} className="text-[#11A778] shrink-0" />
                            <strong className="block text-[#142C3E] text-xs font-bold font-heading truncate">
                              {cap.title}
                            </strong>
                          </div>
                          <p className="text-[11px] text-[#4F615A] leading-relaxed pl-4">
                            {cap.subtitle}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Distinctive Action CTA */}
                  {d.isPrimaryCta ? (
                    <Link
                      href={d.link}
                      className="mt-auto inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#0A5A42] hover:bg-[#11A778] text-[#F7FAF8] font-bold text-xs sm:text-sm transition-all duration-200 shadow-xs group/btn"
                    >
                      <span>{d.ctaText}</span>
                      <ArrowRight size={15} className="group-hover/btn:translate-x-1 transition-transform duration-200" />
                    </Link>
                  ) : (
                    <Link
                      href={d.link}
                      className="mt-auto inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#FFFFFF] hover:bg-[#E8F3ED] text-[#0A5A42] border-2 border-[#0A5A42] font-bold text-xs sm:text-sm transition-all duration-200 shadow-xs group/btn"
                    >
                      <span>{d.ctaText}</span>
                      <ChevronRight size={15} className="group-hover/btn:translate-x-1 transition-transform duration-200" />
                    </Link>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
