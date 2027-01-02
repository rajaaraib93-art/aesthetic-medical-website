import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { AgeGate } from '@/components/AgeGate'
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider'
import { FaqAccordion } from '@/components/FaqAccordion'
import { getMensCategory, getMensHub, resolveMensHub, withSize } from '@/sanity/lib/mensWellness'
import '../../../components/mens-wellness.css'

export const revalidate = 60

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const cat = await getMensCategory(slug)
  if (!cat) return { title: "Men's Wellness | IARM" }
  return { title: `${cat.title} | Men's Wellness | IARM`, description: cat.short || undefined }
}

export default async function MensCategoryPage({ params }: Props) {
  const { slug } = await params
  const [cat, hubCms] = await Promise.all([getMensCategory(slug), getMensHub()])
  if (!cat) notFound()
  const hub = resolveMensHub(hubCms)

  const paragraphs: string[] = String(cat.body ?? '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
  const highlights: string[] = (cat.highlights ?? []).filter((h: unknown): h is string => typeof h === 'string' && h.trim() !== '')
  const steps: { title: string; text: string }[] = Array.isArray(cat.steps) && cat.steps.length
    ? cat.steps.map((x: any) => ({ title: String(x?.title ?? ''), text: String(x?.text ?? '') })).filter((x: { title: string; text: string }) => x.title)
    : hub.steps
  const faqs = (cat.faqs ?? [])
    .map((x: any, i: number) => ({ _id: `cat-faq-${i}`, question: String(x?.question ?? ''), answer: String(x?.answer ?? '') }))
    .filter((x: any) => x.question && x.answer)
  // Only pairs with both photos and written consent ticked are ever shown.
  const pairs = (cat.gallery ?? [])
    .filter((p: any) => p?.consent === true && p.beforeUrl && p.afterUrl)
    .map((p: any) => ({ before: withSize(p.beforeUrl, 900), after: withSize(p.afterUrl, 900), caption: String(p.caption ?? '') }))
  const img = withSize(cat.imageUrl, 1200)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/mens-health">{hub.eyebrow}</Link> / {cat.title}
          </div>
          <span className="badge">{hub.eyebrow}</span>
          <h1 style={{ marginTop: 18 }}>{cat.title}</h1>
          {cat.short && <p style={{ maxWidth: 760, fontSize: 19 }}>{cat.short}</p>}
        </div>
      </section>

      <section className="section">
        <div className="container detail-hero">
          <article>
            {img && <div className="mw-detail-media" role="img" aria-label={cat.imageAlt || cat.title} style={{ backgroundImage: `url(${img})` }} />}
            {paragraphs.length > 0 && (
              <div className="mw-body">
                {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            )}
            {highlights.length > 0 && (
              <div className="feature-list">
                {highlights.map((h) => (
                  <div key={h}><span className="check">✓</span><span>{h}</span></div>
                ))}
              </div>
            )}
            <div className="mw-more">
              <div className="kicker">{hub.stepsHeading}</div>
              <div className="feature-list">
                {steps.map((st, i) => (
                  <div key={st.title}>
                    <span className="check">{i + 1}</span>
                    <span><strong>{st.title}</strong><br /><span className="muted">{st.text}</span></span>
                  </div>
                ))}
              </div>
            </div>
          </article>
          <aside className="detail-aside">
            <div className="kicker">{hub.privacyTitle}</div>
            <h3>{hub.ctaHeading}</h3>
            <p>{hub.privacyText}</p>
            <Link href="/contact" className="btn btn-primary" style={{ width: '100%' }}>{hub.ctaButton}</Link>
            <hr />
            <small className="muted">This page does not constitute medical advice.</small>
          </aside>
        </div>
      </section>

      {pairs.length > 0 && (
        <section className="section" style={{ background: 'var(--soft)' }}>
          <div className="container">
            <div className="section-head">
              <div><h2>{String(cat.galleryHeading || '').trim() || 'Before and after'}</h2></div>
              {cat.galleryIntro && <p>{cat.galleryIntro}</p>}
            </div>
            <AgeGate
              heading={hub.gate.heading}
              text={hub.gate.text}
              confirmLabel={hub.gate.confirmLabel}
              leaveLabel={hub.gate.leaveLabel}
              leaveHref="/mens-health"
            >
              <div className="ba-grid">
                {pairs.map((p: { before?: string; after?: string; caption: string }, i: number) => (
                  <figure className="ba-item" key={i}>
                    <BeforeAfterSlider before={p.before} after={p.after} alt={p.caption || `Before and after ${i + 1}`} />
                    {p.caption && <figcaption className="ba-caption">{p.caption}</figcaption>}
                  </figure>
                ))}
              </div>
              <p className="muted" style={{ fontSize: 13, marginTop: 14 }}>Individual results vary. Photographs are shown with the patient&apos;s written consent.</p>
            </AgeGate>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head"><div><h2>{hub.faqHeading}</h2></div></div>
            <FaqAccordion faqs={faqs} />
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="mw-cta">
            <h2>{hub.ctaHeading}</h2>
            <p>{hub.ctaText}</p>
            <Link href="/contact" className="btn btn-light">{hub.ctaButton}</Link>
            <p style={{ marginTop: 18, marginBottom: 0 }}><Link href="/mens-health" style={{ color: '#fff', textDecoration: 'underline' }}>All {hub.eyebrow} treatments</Link></p>
          </div>
        </div>
      </section>
    </>
  )
}
