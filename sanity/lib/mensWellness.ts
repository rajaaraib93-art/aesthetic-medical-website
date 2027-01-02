import { client } from './client'
import { MENS_CATEGORIES_QUERY, MENS_CATEGORY_QUERY, MENS_HUB_QUERY } from './queries'

/** Fetch helpers and default wording for the Men's Wellness pages (/mens-health and /mens-health/<slug>). */

const s = (v: unknown, d: string): string => (typeof v === 'string' && v.trim() ? v.trim() : d)

export const withSize = (url: unknown, width: number): string | undefined =>
  typeof url === 'string' && url ? `${url}?w=${width}&auto=format&q=80` : undefined

const hasSanity = () => Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID)

export async function getMensHub(): Promise<any | null> {
  if (!hasSanity()) return null
  try {
    return (await client.fetch(MENS_HUB_QUERY)) ?? null
  } catch {
    return null
  }
}

export async function getMensCategories(): Promise<any[]> {
  if (!hasSanity()) return []
  try {
    return ((await client.fetch(MENS_CATEGORIES_QUERY)) as any[]) ?? []
  } catch {
    return []
  }
}

export async function getMensCategory(slug: string): Promise<any | null> {
  if (!hasSanity()) return null
  try {
    return (await client.fetch(MENS_CATEGORY_QUERY, { slug })) ?? null
  } catch {
    return null
  }
}

const DEFAULT_STEPS = [
  { title: 'Consult', text: 'A private conversation with a doctor about your concern, your history and what you hope to achieve.' },
  { title: 'Plan', text: 'Your options explained clearly, including what is and is not suitable for you, with costs set out first.' },
  { title: 'Treat', text: 'Careful, comfortable treatment, with aftercare explained in detail.' },
  { title: 'Review', text: 'Follow-up to check your progress and adjust the plan if needed.' },
]

/** Merges the Studio "Men's Wellness page" document over the default wording. */
export function resolveMensHub(c: any) {
  const cms = c ?? {}
  const steps = Array.isArray(cms.steps)
    ? cms.steps.map((x: any) => ({ title: s(x?.title, ''), text: s(x?.text, '') })).filter((x: any) => x.title)
    : []
  const faqs = Array.isArray(cms.faqs)
    ? cms.faqs
        .map((x: any, i: number) => ({ _id: `mens-faq-${i}`, question: s(x?.question, ''), answer: s(x?.answer, '') }))
        .filter((x: any) => x.question && x.answer)
    : []
  return {
    eyebrow: s(cms.eyebrow, "Men's Wellness"),
    heading: s(cms.heading, "Private, doctor-led care for men's wellness."),
    intro: s(
      cms.intro,
      'Confidential consultations with a doctor who listens first, explains your options clearly and recommends only what is right for you.'
    ),
    imageUrl: withSize(cms.imageUrl, 1100),
    imageAlt: s(cms.imageAlt, ''),
    privacyTitle: s(cms.privacyTitle, 'Your privacy comes first'),
    privacyText: s(cms.privacyText, 'Consultations are private and doctor-led. Ask us at any time how your information is handled.'),
    categoriesHeading: s(cms.categoriesHeading, 'Treatments and concerns'),
    categoriesIntro: s(cms.categoriesIntro, 'Choose an area to read more. Every page ends with a simple way to book a private consultation.'),
    stepsHeading: s(cms.stepsHeading, 'How it works'),
    steps: steps.length ? steps : DEFAULT_STEPS,
    faqHeading: s(cms.faqHeading, 'Questions, answered honestly'),
    faqs,
    gate: {
      heading: s(cms.gate?.heading, 'Explicit clinical images'),
      text: s(cms.gate?.text, 'This section contains unretouched clinical photographs. Please confirm that you are over 18 to view them.'),
      confirmLabel: s(cms.gate?.confirmLabel, 'I am over 18, show the photos'),
      leaveLabel: s(cms.gate?.leaveLabel, 'Leave this page'),
    },
    ctaHeading: s(cms.ctaHeading, 'Ready to talk it through?'),
    ctaText: s(cms.ctaText, 'A private consultation with a doctor is the first step. There is no obligation to go ahead.'),
    ctaButton: s(cms.ctaButton, 'Book a private consultation'),
  }
}
