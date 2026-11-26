'use client'

import React from 'react'
import Link from 'next/link'
import {
  Compass,
  BookOpen,
  ShieldCheck,
  Wallet,
  Landmark,
  TrendingUp,
  Award,
  ArrowRight
} from 'lucide-react'
import { SectionBadge } from '@/components/shared/SectionBadge'

export function SevenPillarsSection() {
  const pillars = [
    {
      number: '01',
      title: 'Moral & Mindset',
      category: 'Foundation',
      icon: Compass,
      desc: 'Ethical money psychology, delayed gratification, and aligning financial habits with long-term family principles.'
    },
    {
      number: '02',
      title: 'Financial Literacy',
      category: 'Foundation',
      icon: BookOpen,
      desc: 'Decoding fine print, identifying hidden loan interest drains, and avoiding speculative gambling traps.'
    },
    {
      number: '03',
      title: 'Risk & Protection',
      category: 'Defense',
      icon: ShieldCheck,
      desc: 'Pure term life coverage and uncapped health insurance to ring-fence household balance sheets against shocks.'
    },
    {
      number: '04',
      title: 'Emergency Liquidity',
      category: 'Defense',
      icon: Wallet,
      desc: 'Maintaining 6 months of living expenses in liquid, risk-free instruments before speculative investment.'
    },
    {
      number: '05',
      title: 'Debt Freedom',
      category: 'Optimization',
      icon: Landmark,
      desc: 'Accelerating mortgage reduction, refinancing high-interest debt, and eliminating revolving credit cards.'
    },
    {
      number: '06',
      title: 'Disciplined Compounding',
      category: 'Growth',
      icon: TrendingUp,
      desc: 'Automating low-cost mutual fund SIPs and NPS pension compounding aligned strictly with life goals.'
    },
    {
      number: '07',
      title: 'Legacy & Preservation',
      category: 'Stewardship',
      icon: Award,
      desc: 'Intergenerational wealth transfer, verified real estate due diligence, and ethical family stewardship.'
    }
  ]

  return (
    <section className="section-institutional py-16 sm:py-20 lg:py-24 bg-[#F7FAF8] border-b border-[#E2EBE5] scroll-mt-28" id="seven-pillars">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <SectionBadge>Foundational Literacy</SectionBadge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#142C3E] font-heading tracking-tight mb-2 sm:mb-3">
              The 7 Pillars of Personal Finance
            </h2>
            <p className="text-sm sm:text-base text-[#4F615A] leading-relaxed">
              Sustainable wealth accumulation follows a sequential architecture: mastering behavioral psychology, ring-fencing family vulnerabilities, and automating disciplined capital compounding.
            </p>
          </div>

          <Link
            href="/life-strategist"
            className="hidden md:inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0A5A42] hover:text-[#11A778] transition-colors group shrink-0"
          >
            <span>Explore Complete Curriculum</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>

        {/* Compact 7-Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8 sm:mb-10">
          {pillars.map((p, idx) => {
            const Icon = p.icon
            const isLastOnDesktop = idx === 6
            return (
              <div
                key={p.number}
                className={`bg-white rounded-2xl border border-[#E2EBE5] hover:border-[#0A5A42]/35 p-5 flex flex-col justify-between shadow-[0_2px_8px_rgba(20,44,62,0.03)] hover:shadow-[0_12px_24px_rgba(20,44,62,0.07)] transition-all duration-300 group ${
                  isLastOnDesktop ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono font-bold text-[#0A5A42] bg-[#E8F3ED] px-2.5 py-0.5 rounded-full border border-[#0A5A42]/10">
                      PILLAR {p.number}
                    </span>
                    <span className="text-[10px] font-bold text-[#8C9EA8] uppercase tracking-wider">
                      {p.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-[#E8F3ED] text-[#0A5A42] flex items-center justify-center shrink-0 group-hover:bg-[#0A5A42] group-hover:text-white transition-colors duration-200">
                      <Icon size={16} />
                    </div>
                    <h3 className="text-base font-bold text-[#142C3E] font-heading group-hover:text-[#0A5A42] transition-colors">
                      {p.title}
                    </h3>
                  </div>

                  <p className="text-xs text-[#4F615A] leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom Curriculum Callout */}
        <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E2EBE5] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div>
            <h4 className="text-sm sm:text-base font-bold text-[#142C3E] font-heading mb-1">
              Master the 7 Pillars in Your Household or Campus
            </h4>
            <p className="text-xs text-[#4F615A]">
              Explore our structured 30–40 hour personal financial literacy curriculum or consult directly with our Life Strategist.
            </p>
          </div>
          <Link
            href="/life-strategist"
            className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#0A5A42] hover:bg-[#11A778] text-white font-bold text-xs sm:text-sm transition-all duration-200 shadow-xs shrink-0 group/btn"
          >
            <span>Explore Life Strategist Curriculum</span>
            <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </section>
  )
}
