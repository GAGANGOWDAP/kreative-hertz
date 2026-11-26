import React from 'react'
import { ShieldCheck, Award, FileCheck2, Layers } from 'lucide-react'

export function TrustIndicatorsSection() {
  const indicators = [
    {
      title: 'Fiduciary Standard',
      desc: '100% Conflict-Free. We educate first before recommending any financial product.',
      icon: ShieldCheck
    },
    {
      title: 'Established 2022',
      desc: 'Founded by Karthik R in Bengaluru, serving families and professionals across India.',
      icon: Award
    },
    {
      title: 'Regulatory Compliance',
      desc: 'Strict adherence to IRDAI & AMFI ethical standards across all advisory domains.',
      icon: FileCheck2
    },
    {
      title: 'Complete Spectrum',
      desc: 'Four interconnected disciplines: Insurance, Investments, Loans, and Real Estate.',
      icon: Layers
    }
  ]

  return (
    <section className="bg-[#FFFFFF] border-b border-[#E2EBE5] py-6 sm:py-8" id="trust-indicators">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#E2EBE5]">
          {indicators.map((ind, idx) => {
            const Icon = ind.icon
            return (
              <div
                key={ind.title}
                className={`flex items-start gap-3.5 ${
                  idx > 0 ? 'pt-4 sm:pt-0 sm:pl-6 lg:pl-6' : ''
                }`}
              >
                <div className="w-9 h-9 rounded-lg bg-[#E8F3ED] text-[#0A5A42] flex items-center justify-center shrink-0 mt-0.5">
                  <Icon size={18} />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#142C3E] font-heading mb-0.5">
                    {ind.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-[#4F615A] leading-relaxed">
                    {ind.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
