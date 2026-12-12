'use client'

import { usePathname } from 'next/navigation'

/**
 * Renders its children everywhere EXCEPT on the embedded Sanity Studio (/studio).
 * Used in app/layout.tsx to keep the site header, footer, floating buttons and
 * smooth scroll (Lenis) off the Studio, which has its own layout and scrolling.
 */
export function HideOnStudio({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  if (pathname?.startsWith('/studio')) return null
  return <>{children}</>
}
