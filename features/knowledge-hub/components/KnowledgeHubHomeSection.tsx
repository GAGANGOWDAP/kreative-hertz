'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { getAssetPath } from '@/lib/assets'
import { ArrowRight, Clock, ChevronRight } from 'lucide-react'
import { articles } from '@/content'
import { SectionBadge } from '@/components/shared/SectionBadge'

export function KnowledgeHubHomeSection() {
  // Show strictly 3 featured research articles on the homepage
  const featuredArticles = articles.slice(0, 3)
  const leadArticle = featuredArticles[0]
  const secondaryArticles = featuredArticles.slice(1, 3)

  return (
    <section className="section-institutional py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E2EBE5] scroll-mt-28" id="knowledge-hub">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <SectionBadge>Institutional Research</SectionBadge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#142C3E] font-heading tracking-tight mb-2 sm:mb-3">
              Knowledge Hub &amp; Research
            </h2>
            <p className="text-sm sm:text-base text-[#4F615A] leading-relaxed">
              Objective, conflict-free analyses exploring insurance fine print, loan spread calculations, systematic compounding mathematics, and household financial defense.
            </p>
          </div>

          <Link
            href="/knowledge-hub"
            className="hidden md:inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0A5A42] hover:text-[#11A778] transition-colors group shrink-0"
          >
            <span>View All Research Articles</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>

        {/* 3 Featured Articles: Editorial Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-8 sm:mb-10">
          {/* Left: Lead Featured Editorial (7 cols) */}
          <div className="lg:col-span-7 bg-[#F7FAF8] rounded-2xl border border-[#E2EBE5] hover:border-[#0A5A42]/35 p-5 sm:p-6 shadow-[0_2px_8px_rgba(20,44,62,0.03)] hover:shadow-[0_12px_28px_rgba(20,44,62,0.08)] transition-all duration-300 flex flex-col justify-between group">
            <div>
              {/* Image banner */}
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-[#E8F3ED] border border-[#E2EBE5] mb-4">
                <Image
                  src={getAssetPath(leadArticle.image || '/services/financial-planning.jpg')}
                  alt={leadArticle.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 z-10">
                  <span className="bg-[#0A5A42]/90 backdrop-blur-xs text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border border-white/20">
                    Lead Blueprint
                  </span>
                </div>
              </div>

              {/* Metadata */}
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="text-[10px] font-mono font-bold text-[#0A5A42] bg-[#E8F3ED] px-2.5 py-0.5 rounded-full border border-[#0A5A42]/10 uppercase">
                  {leadArticle.category}
                </span>
                <span className="text-xs text-[#4F615A] flex items-center gap-1">
                  <Clock size={12} className="text-[#11A778]" />
                  {leadArticle.readTime || leadArticle.read}
                </span>
                <span className="text-xs text-[#8C9EA8]">•</span>
                <span className="text-xs text-[#4F615A]">
                  {leadArticle.publishedDate || leadArticle.date}
                </span>
              </div>

              {/* Title & Excerpt */}
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold font-heading text-[#142C3E] group-hover:text-[#0A5A42] transition-colors leading-snug mb-2.5">
                <Link href={`/knowledge-hub/${leadArticle.slug}`}>
                  {leadArticle.title}
                </Link>
              </h3>
              <p className="text-xs sm:text-sm text-[#4F615A] leading-relaxed mb-4 line-clamp-3">
                {leadArticle.excerpt}
              </p>
            </div>

            <div className="pt-4 border-t border-[#E2EBE5] flex items-center justify-between">
              <span className="text-xs text-[#4F615A]">
                By {leadArticle.author} · Fiduciary Practice
              </span>
              <Link
                href={`/knowledge-hub/${leadArticle.slug}`}
                className="inline-flex items-center gap-1.5 py-2 px-4 rounded-xl bg-[#0A5A42] hover:bg-[#11A778] text-white font-bold text-xs transition-all shadow-xs"
              >
                <span>Read Blueprint</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Right: 2 Secondary Featured Articles (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {secondaryArticles.map((art) => (
              <div
                key={art.slug}
                className="bg-[#F7FAF8] rounded-2xl border border-[#E2EBE5] hover:border-[#0A5A42]/35 p-5 shadow-[0_2px_8px_rgba(20,44,62,0.03)] hover:shadow-[0_12px_28px_rgba(20,44,62,0.08)] transition-all duration-300 flex flex-col justify-between group flex-1"
              >
                <div>
                  <div className="flex gap-4 mb-3">
                    {/* Thumbnail Image */}
                    <div className="w-24 h-20 sm:w-28 sm:h-22 rounded-xl overflow-hidden relative shrink-0 bg-[#E8F3ED] border border-[#E2EBE5]">
                      <Image
                        src={getAssetPath(art.image || '/services/financial-planning.jpg')}
                        alt={art.title}
                        fill
                        sizes="120px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Metadata & Title */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-[9.5px] font-mono font-bold text-[#0A5A42] bg-[#E8F3ED] px-2 py-0.5 rounded-full border border-[#0A5A42]/10 uppercase">
                          {art.category}
                        </span>
                        <span className="text-[11px] text-[#4F615A] flex items-center gap-1">
                          <Clock size={11} className="text-[#11A778]" />
                          {art.readTime || art.read}
                        </span>
                      </div>

                      <h4 className="text-xs sm:text-sm font-bold text-[#142C3E] group-hover:text-[#0A5A42] transition-colors leading-snug font-heading line-clamp-2">
                        <Link href={`/knowledge-hub/${art.slug}`}>
                          {art.title}
                        </Link>
                      </h4>
                    </div>
                  </div>

                  <p className="text-xs text-[#4F615A] leading-relaxed line-clamp-2 mb-3">
                    {art.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E2EBE5] flex items-center justify-between text-xs font-semibold text-[#0A5A42] group-hover:text-[#11A778] transition-colors">
                  <span className="text-[11px] text-[#8C9EA8] font-normal">
                    {art.publishedDate || art.date}
                  </span>
                  <Link href={`/knowledge-hub/${art.slug}`} className="inline-flex items-center gap-1">
                    <span>Read Article</span>
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA to View All Articles */}
        <div className="p-6 rounded-2xl bg-[#F7FAF8] border border-[#E2EBE5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h4 className="text-sm sm:text-base font-bold text-[#142C3E] font-heading mb-1">
              Explore the Complete Knowledge Hub Library
            </h4>
            <p className="text-xs text-[#4F615A]">
              Browse deep-dive publications covering insurance audit traps, step-up SIP compounding math, and mortgage balance transfer refinancing.
            </p>
          </div>
          <Link
            href="/knowledge-hub"
            className="inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl bg-white hover:bg-[#E8F3ED] text-[#0A5A42] border border-[#CAD9D0] font-bold text-xs sm:text-sm transition-all duration-200 shadow-xs shrink-0"
          >
            <span>View All Research Articles</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}
