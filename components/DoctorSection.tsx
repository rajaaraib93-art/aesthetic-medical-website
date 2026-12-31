import { Reveal } from '@/components/Reveal'

type Doctor = { name: string; role: string; qualifications: string; initials: string; image?: string }

export function DoctorSection({ eyebrow, heading, items }: { eyebrow: string; heading: string; items: Doctor[] }) {
  return (
    <section className="section">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <div className="kicker">{eyebrow}</div>
            <h2>{heading}</h2>
          </div>
        </Reveal>
        <Reveal className="doctor-grid" stagger>
          {items.map((d, i) => (
            <article className="doctor-card" key={`${d.name}-${i}`}>
              <div className="doctor-panel">
              <figure className="doctor-figure">
                <div
                  className="doctor-photo"
                  style={d.image ? { backgroundImage: `url(${d.image})` } : undefined}
                  role={d.image ? 'img' : undefined}
                  aria-label={d.image ? d.name : undefined}
                >
                  {!d.image && <span>{d.initials}</span>}
                </div>
              </figure>
              <div className="doctor-body">
                {d.role && <p className="doctor-role">{d.role}</p>}
                <h3 className="doctor-name">{d.name}</h3>
                {d.qualifications && <p className="doctor-cred">{d.qualifications}</p>}
              </div>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
