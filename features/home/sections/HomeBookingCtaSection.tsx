import React from 'react'
import Link from 'next/link'
import { ArrowRight, Phone, Mail, ShieldCheck, MessageCircle } from 'lucide-react'
import { companyDetails } from '@/content'

export function HomeBookingCtaSection() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-[#142C3E] text-white overflow-hidden scroll-mt-28" id="consultation-cta">
      {/* Background Decorative Accent Gradients */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#11A778] blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#0A5A42] blur-3xl" />
      </div>

      <div className="relative z-10 container max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A5A42]/70 border border-[#11A778]/40 text-[#E8F3ED] text-xs font-semibold backdrop-blur-xs mb-4 sm:mb-6 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#11A778]" />
          <span className="tracking-wide uppercase font-mono text-[11px]">Confidential Fiduciary Advisory</span>
        </div>

        {/* Commanding Headline */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#F7FAF8] font-heading tracking-tight mb-4 sm:mb-5 max-w-3xl mx-auto leading-tight text-balance">
          Ready for an Objective Financial Assessment?
        </h2>

        {/* Concise Supporting Description */}
        <p className="text-sm sm:text-base md:text-lg text-[#CAD9D0] max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
          Schedule a confidential discovery conversation with Karthik R. Zero sales pressure, no upfront fees, and 100% fiduciary clarity on your insurance coverage, investment allocation, and debt liabilities.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-3.5 sm:gap-4 mb-10 sm:mb-12">
          <Link
            href="/book-session"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#11A778] hover:bg-[#0A5A42] text-white font-bold text-xs sm:text-sm shadow-[0_4px_20px_rgba(17,167,120,0.4)] border border-[#11A778] transition-all group"
          >
            <span>Schedule a Consultation</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>

          <a
            href={companyDetails.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#F7FAF8] font-bold text-xs sm:text-sm border border-white/25 hover:border-[#11A778] backdrop-blur-xs transition-all"
          >
            <MessageCircle size={15} className="text-[#11A778]" />
            <span>Direct WhatsApp Desk</span>
          </a>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-transparent hover:bg-white/5 text-[#CAD9D0] hover:text-white font-semibold text-xs sm:text-sm transition-all"
          >
            <span>View All Contact Details</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* 3 Credibility Indicators Strip */}
        <div className="pt-8 border-t border-white/10 max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2.5 text-xs text-[#E8F3ED]">
            <ShieldCheck size={16} className="text-[#11A778] shrink-0" />
            <span>No Upfront Discovery Fees</span>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-2.5 text-xs text-[#E8F3ED]">
            <ShieldCheck size={16} className="text-[#11A778] shrink-0" />
            <span>Strict Fiduciary Non-Sales Code</span>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-2.5 text-xs text-[#E8F3ED]">
            <ShieldCheck size={16} className="text-[#11A778] shrink-0" />
            <span>100% Confidential Review</span>
          </div>
        </div>
      </div>
    </section>
  )
}
