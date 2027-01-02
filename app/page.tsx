import type { Metadata } from 'next'
import Link from 'next/link'
import { FaqAccordion } from '@/components/FaqAccordion'
import { getMensCategories, getMensHub, resolveMensHub, withSize } from '@/sanity/lib/mensWellness'
import '../../components/mens-wellness.css'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const hub = resolveMensHub(await getMensHub())
  return { title: `${hub.eyebrow} | IARM`, description: hub.intro }
}

export default async function MensWellnessPage() {
  const [hubCms, categories] = await Promise.all([getMensHub(), getMensCategories()])
  const hub = resolveMensHub(hubCms)

  return (
    <>
      <section className="page-hero">
        <div className="container mw-hero-grid">
          <div>
            <div className="breadcrumb"><Link href="/">Home</Link> / {hub.eyebrow}</div>
            <span className="badge">{hub.eyebrow}</span>
            <h1 style={{ marginTop: 18 }}>{hub.heading}</h1>
            <p className="mw-lead">{hub.intro}</p>
            <div className="mw-hero-actions">
              <Link href="/contact" className="btn btn-primary">{hub.ctaButton}</Link>
              <a href="#treatments" className="btn btn-ghost">Browse treatments</a>
            </div>
          </div>
          {hub.imageUrl && (
            <div className="mw-hero-media" role="img" aria-label={hub.imageAlt || hub.eyebrow} style={{ backgroundImage: `url(${hub.imageUrl})` }} />
          )}
        </div>
      </section>

      <section className="section mw-note-section">
        <div className="container">
          <div className="mw-note">
            <strong>{hub.privacyTitle}</strong>
            <p>{hub.privacyText}</p>
          </div>
        </div>
      </section>

      <section className="section" id="treatments">
        <div className="container">
          <div className="section-head">
            <div><h2>{hub.categoriesHeading}</h2></div>
            <p>{hub.categoriesIntro}</p>
          </div>
          {categories.length > 0 ? (
            <div className="mw-grid">
              {categories.map((c: any) => {
                const img = withSize(c.imageUrl, 800)
                return (
                  <Link href={`/mens-health/${c.slug}`} className="mw-card" key={c._id}>
                    <div className="mw-card-media" style={img ? { backgroundImage: `url(${img})` } : undefined} role={img ? 'img' : undefined} aria-label={img ? c.imageAlt || c.title : undefined} />
                    <div className="mw-card-body">
                      <h3>{c.title}</h3>
                      {c.short && <p>{c.short}</p>}
                      <span className="mw-card-link">Read more →</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          ) : (
            <p className="muted">Treatment pages will appear here once they are added in Studio (Men&apos;s Wellness category).</p>
          )}
        </div>
      </section>

      <section className="section" style={{ background: 'var(--soft)' }}>
        <div className="container">
          <div className="section-head"><div><h2>{hub.stepsHeading}</h2></div></div>
          <ol className="mw-steps">
            {hub.steps.map((st: { title: string; text: string }, i: number) => (
              <li key={st.title}>
                <span className="mw-step-num">{i + 1}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {hub.faqs.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head"><div><h2>{hub.faqHeading}</h2></div></div>
            <FaqAccordion faqs={hub.faqs} />
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="mw-cta">
            <h2>{hub.ctaHeading}</h2>
            <p>{hub.ctaText}</p>
            <Link href="/contact" className="btn btn-light">{hub.ctaButton}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
