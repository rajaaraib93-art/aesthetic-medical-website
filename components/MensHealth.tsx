import { Reveal } from '@/components/Reveal'
import { MagneticLink } from '@/components/MagneticLink'
import './mens-wellness.css'

type Props = {
  eyebrow: string
  lines: string[]
  text: string
  cta: { label: string; href: string }
  imageUrl?: string
  imageAlt?: string
}

/** Homepage feature just below the hero: image on the left, heading, text and button on the right. */
export function MensHealth({ eyebrow, lines, text, cta, imageUrl, imageAlt }: Props) {
  return (
    <section className="section mw-feature" id="mens-wellness">
      <Reveal className="container mw-feature-grid">
        <div
          className={`mw-feature-media${imageUrl ? '' : ' is-empty'}`}
          style={imageUrl ? { backgroundImage: `url(${imageUrl})` } : undefined}
          role={imageUrl ? 'img' : undefined}
          aria-label={imageUrl ? imageAlt || eyebrow : undefined}
        />
        <div className="mw-feature-copy">
          <div className="kicker">{eyebrow}</div>
          <h2>
            {lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </h2>
          <p>{text}</p>
          <MagneticLink href={cta.href} className="btn btn-primary">{cta.label} →</MagneticLink>
        </div>
      </Reveal>
    </section>
  )
}
