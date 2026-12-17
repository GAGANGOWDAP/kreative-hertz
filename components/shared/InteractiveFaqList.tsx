'use client'

import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export interface FaqItemProps {
  q: string
  a: string
}

export function InteractiveFaqList({ items }: { items: FaqItemProps[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        return (
          <div
            key={idx}
            className={`border rounded transition-all duration-200 overflow-hidden ${
              isOpen
                ? 'bg-white border-[#073B32] shadow-sm'
                : 'bg-white/80 border-[#DCE5E0] hover:border-[#073B32]/50'
            }`}
          >
            <button
              onClick={() => toggle(idx)}
              className="w-full text-left p-4 md:p-5 flex items-center justify-between gap-4 font-semibold text-sm text-[#17211E] font-heading focus:outline-none"
              aria-expanded={isOpen}
            >
              <span>{item.q}</span>
              <div
                className={`w-7 h-7 rounded flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 bg-[#E7F2ED] text-[#073B32]' : 'bg-[#F6F8F6] text-[#4F615A]'
                }`}
              >
                <ChevronDown size={15} />
              </div>
            </button>
            {isOpen && (
              <div className="px-4 pb-4 md:px-5 md:pb-5 text-xs text-[#4F615A] leading-relaxed border-t border-[#DCE5E0] pt-3">
                {item.a}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

