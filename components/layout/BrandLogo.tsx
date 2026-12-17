'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { getAssetPath } from '@/lib/assets'

export interface BrandLogoProps {
  onClick?: () => void
}

export function BrandLogo({ onClick }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="brand-anchor group inline-flex items-center justify-center my-auto"
      onClick={onClick}
      aria-label="Kreative Hertz Home"
    >
      <Image
        src={getAssetPath('/kreative-hertz-logo.png')}
        alt="Kreative Hertz - Complexity 2 Simplicity"
        width={939}
        height={228}
        className="block my-auto translate-y-[6px] h-14 md:h-16 w-auto object-contain object-left"
      />
    </Link>
  )
}

