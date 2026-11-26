import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { getAssetPath } from '@/lib/assets'
import { ArrowRight } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="section-hero-fullscreen bg-[#0A382A] border-b border-[#0A5A42]/30">
      {/* Full-width authentic Indian family & wealth architecture photograph */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
        <Image
          src={getAssetPath('/images/hero-family.jpg')}
          alt="Indian family with financial growth architecture and Rupee symbol"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[80%_center] sm:object-[82%_center] md:object-[85%_center] lg:object-[85%_center] xl:object-right"
        />
        {/* Subtle single directional gradient overlay:
            - Mobile & Tablet (< 1024px): Top-to-bottom soft gradient provides 100% crisp contrast for headline and actions while keeping family portraits clear below.
            - Desktop (>= 1024px): Left-to-right gradient anchors the editorial text area while leaving the entire right visual (family, Rupee symbol, skyline & growth curve) completely luminous and natural. */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#07241A]/95 via-[#07241A]/85 via-50% to-[#07241A]/35 lg:bg-gradient-to-r lg:from-[#07241A]/95 lg:via-[#07241A]/70 lg:to-transparent"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-20 sm:h-24 bg-gradient-to-t from-[#07241A]/80 via-[#07241A]/30 to-transparent"
        />
      </div>

      {/* Hero Content (Relative Z-10) */}
      <div className="relative z-10 container max-w-6xl mx-auto py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
        {/* Main Hero Content Area positioned on the LEFT side */}
        <div className="max-w-2xl lg:max-w-xl xl:max-w-2xl flex flex-col justify-center">
          {/* Level 1: Institutional Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A5A42]/80 border border-[#11A778]/40 text-[#F7FAF8] text-xs font-semibold backdrop-blur-xs mb-4 sm:mb-5 self-start shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#11A778] animate-pulse" />
            <span className="tracking-wide uppercase font-mono text-[11px]">Institutional Financial Advisory</span>
          </div>

          {/* Editorial Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[50px] xl:text-[54px] font-bold text-[#F7FAF8] font-heading tracking-[-0.02em] leading-[1.15] mb-4 sm:mb-5 text-balance">
            Structured Wealth Architecture. <br className="hidden sm:inline" />
            <span className="text-[#11A778]">Objective Financial Guidance.</span>
          </h1>

          {/* Level 2: Editorial Description */}
          <p className="text-sm sm:text-base lg:text-[16.5px] text-[#E8F3ED] leading-relaxed max-w-xl mb-6 sm:mb-8 font-normal">
            From identifying critical gaps in insurance and asset allocation to structuring transparent debt financing and personal financial education, Kreative Hertz converts financial complexity into clear, durable strategies.
          </p>

          {/* Level 3: Action Buttons */}
          <div className="flex flex-wrap gap-3 sm:gap-4 items-center">
            <Link
              href="/book-session"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#11A778] hover:bg-[#0A5A42] text-white font-semibold text-xs sm:text-sm shadow-[0_4px_16px_rgba(17,167,120,0.35)] border border-[#11A778] transition-all group"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link
              href="#financial-solutions"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#F7FAF8]/10 hover:bg-[#F7FAF8]/20 text-[#F7FAF8] font-semibold text-xs sm:text-sm border border-[#F7FAF8]/35 hover:border-[#11A778] backdrop-blur-xs transition-all"
            >
              <span>Explore Financial Solutions</span>
            </Link>
            <Link
              href="/contact"
              className="text-xs sm:text-sm font-semibold text-[#E8F3ED] hover:text-[#11A778] flex items-center gap-1.5 px-3 py-2 transition-colors"
            >
              <span>Contact Advisor</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
