import type { Metadata } from 'next'
import { Instrument_Sans } from 'next/font/google'
import './globals.css'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { FloatingCta } from '@/components/FloatingCta'
import { HideOnStudio } from '@/components/HideOnStudio'
import { SmoothScroll } from '@/components/SmoothScroll'
import { getServices, groupByCategory, toNavServices } from '@/lib/services'
import { getHomePage } from '@/sanity/lib/homePage'
import { getSiteSettings } from '@/sanity/lib/settings'

// Font used on the doctor cards (matches the reference design). Exposed as the CSS variable --font-instrument.
const instrumentSans = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument', display: 'swap' })

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const title = `${settings.siteName} | Aesthetic & Regenerative Medicine`
  const description = settings.heroText
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: settings.siteName,
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  }
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const settings = await getSiteSettings()
  const navServices = toNavServices(await getServices())
  const groups = groupByCategory(navServices)
  const home = await getHomePage()
  return (
    <html lang="en" className={instrumentSans.variable}>
      <body>
        <HideOnStudio><SmoothScroll /></HideOnStudio>
        <div className="site-shell">
          <HideOnStudio>
            <SiteHeader siteName={settings.siteName} phone={settings.phone} groups={groups} announcement={home?.announcement?.trim() || undefined} />
          </HideOnStudio>
          <main>{children}</main>
          <HideOnStudio>
            <SiteFooter siteName={settings.siteName} phone={settings.phone} email={settings.email} whatsapp={settings.whatsapp} services={navServices} />
          </HideOnStudio>
        </div>
        <HideOnStudio>
          <FloatingCta whatsapp={settings.whatsapp} phone={settings.phone} siteName={settings.siteName} />
        </HideOnStudio>
      </body>
    </html>
  )
}
