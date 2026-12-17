import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { getAssetPath } from '@/lib/assets'

export interface SolutionItem {
  id?: string
  title: string
  slug: string
}

export interface FinancialSolutionCardProps {
  number: string // e.g. "01", "02", "03", "04"
  eyebrow: string // e.g. "Risk Transfer & Family Protection"
  title: string // e.g. "Insurance Advisory"
  countBadge: string // e.g. "5 Core Solutions"
  description: string
  imageSrc: string // e.g. "/images/insurance-advisory.webp"
  imageAlt: string
  solutions: SolutionItem[]
  hubHref: string // e.g. "/services/insurance"
  ctaText?: string
  priorityImage?: boolean
}

export function FinancialSolutionCard({
  number,
  eyebrow,
  title,
  countBadge,
  description,
  imageSrc,
  imageAlt,
  solutions,
  hubHref,
  ctaText,
  priorityImage = false
}: FinancialSolutionCardProps) {
  return (
    <div className="group relative flex flex-col justify-between h-full bg-[#FFFFFF] rounded-2xl border border-[#DCE5E0] hover:border-[#073B32] transition-all duration-300 shadow-[0_2px_8px_rgba(20,44,62,0.03)] hover:shadow-[0_12px_28px_rgba(10,90,66,0.08)] hover:-translate-y-1 overflow-hidden">
      {/* 1. Custom Generated Category Image at Top (Sleek Banner) */}
      <div className="relative w-full h-36 sm:h-44 overflow-hidden bg-[#17211E]/5">
        <Image
          src={getAssetPath(imageSrc)}
          alt={imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 560px"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          priority={priorityImage}
        />
        {/* Subtle bottom vignette to seamlessly transition image into card body */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#17211E]/25 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Card Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* 2 & 3. Category Number, Eyebrow Label & Count Badge */}
          <div className="flex items-center justify-between gap-2 mb-2 sm:mb-2.5">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="inline-flex items-center justify-center font-mono text-[10px] font-bold text-[#073B32] bg-[#E7F2ED] px-1.5 py-0.5 rounded border border-[#073B32]/15 shrink-0">
                {number}
              </span>
              <span className="text-[10px] font-mono font-bold text-[#0FA878] uppercase tracking-wider truncate">
                {eyebrow}
              </span>
            </div>
            <span className="text-[10px] font-semibold text-[#073B32] bg-[#E7F2ED] px-2 py-0.5 rounded-full border border-[#DCE5E0]/60 shrink-0">
              {countBadge}
            </span>
          </div>

          {/* 4. Prominent Category Heading */}
          <h3 className="text-[19px] sm:text-[20px] font-semibold text-[#17211E] font-heading mb-1.5 group-hover:text-[#073B32] transition-colors leading-snug">
            {title}
          </h3>

          {/* 5. Short Supporting Description */}
          <p className="text-xs sm:text-[13px] text-[#4F615A] leading-relaxed mb-3 font-body line-clamp-2">
            {description}
          </p>

          {/* 6 & 7. Included Solutions List */}
          <div className="border-t border-[#DCE5E0] pt-2.5 mb-3.5">
            <div className="text-[9px] font-bold text-[#17211E] uppercase tracking-wider mb-1.5">
              Included Solutions:
            </div>
            <div className="space-y-1">
              {solutions.map((svc) => {
                const itemKey = `solution-${number}-${svc.id || svc.slug}`
                return (
                  <Link
                    key={itemKey}
                    href={`/services/${svc.slug}`}
                    className="group/row flex items-center justify-between text-xs text-[#17211E] hover:text-[#073B32] py-1 px-2 rounded-md hover:bg-[#F6F8F6] transition-colors border-b border-[#F6F8F6] last:border-b-0 focus-visible:ring-2 focus-visible:ring-[#073B32] focus-visible:outline-none"
                  >
                    <span className="flex items-center gap-1.5 min-w-0">
                      <CheckCircle2 size={12} className="text-[#0FA878] shrink-0" />
                      <span className="font-medium truncate group-hover/row:translate-x-0.5 transition-transform duration-150">
                        {svc.title}
                      </span>
                    </span>
                    <ArrowRight
                      size={11}
                      className="text-[#8C9EA8] group-hover/row:text-[#073B32] group-hover/row:translate-x-0.5 transition-all duration-150 shrink-0 ml-1.5"
                    />
                  </Link>
                )
              })}
            </div>
          </div>
        </div>

        {/* 8. Full-width Explore CTA at Bottom */}
        <Link
          href={hubHref}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border border-[#073B32] bg-[#E7F2ED] text-[#073B32] hover:bg-[#073B32] hover:text-white font-semibold text-xs transition-all duration-200 shadow-xs group/btn mt-auto focus-visible:ring-2 focus-visible:ring-[#073B32] focus-visible:outline-none"
        >
          <span>{ctaText || `Explore ${title} Hub`}</span>
          <ArrowRight
            size={13}
            className="group-hover/btn:translate-x-1 transition-transform duration-200 shrink-0"
          />
        </Link>
      </div>
    </div>
  )
}
