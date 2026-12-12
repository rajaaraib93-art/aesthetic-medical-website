import { getInstagramPosts } from '../lib/instagram'
import './instagram-feed.css'

export type InstagramSettings = {
  enabled?: boolean
  heading?: string
  intro?: string
  handle?: string // without the @
  profileUrl?: string
  count?: number // 6 or 8
}

const DEFAULTS = {
  heading: 'Follow us on Instagram',
  intro: 'Recent results, treatments and moments from the clinic.',
  handle: 'doc_areeb_',
}

function shorten(text: string, max = 110) {
  const clean = text.replace(/\s+/g, ' ').trim()
  return clean.length > max ? clean.slice(0, max - 1).trimEnd() + '…' : clean
}

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default async function InstagramFeed({ settings }: { settings?: InstagramSettings }) {
  if (settings?.enabled === false) return null

  const handle = (settings?.handle || DEFAULTS.handle).replace(/^@/, '').trim()
  const profileUrl = settings?.profileUrl || `https://www.instagram.com/${handle}/`
  const heading = settings?.heading || DEFAULTS.heading
  const intro = settings?.intro || DEFAULTS.intro
  const count = settings?.count === 6 ? 6 : 8

  const posts = await getInstagramPosts(count)

  return (
    <section className="section ig-section" id="instagram">
      <div className="container">
        <div className="section-head">
          <div>
            <h2>{heading}</h2>
          </div>
          <p>{intro}</p>
        </div>

        {posts.length > 0 ? (
          <>
            <div className={`ig-grid ig-cols-${count === 6 ? 3 : 4}`}>
              {posts.map((post) => (
                <a
                  key={post.id}
                  className="ig-tile"
                  href={post.permalink}
                  target="_blank"
                  rel="noopener"
                  aria-label={post.caption ? `View on Instagram: ${shorten(post.caption, 80)}` : 'View this post on Instagram'}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.imageUrl}
                    alt={post.caption ? shorten(post.caption, 100) : 'Instagram post from IARM'}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <span className="ig-badge" aria-hidden="true">
                    <InstagramIcon size={16} />
                  </span>
                  {post.isVideo && (
                    <span className="ig-video" aria-hidden="true">
                      <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 1l9 5-9 5z" fill="currentColor" /></svg>
                    </span>
                  )}
                </a>
              ))}
            </div>
            <div className="ig-follow">
              <a className="btn btn-primary" href={profileUrl} target="_blank" rel="noopener">
                <InstagramIcon size={18} /> Follow @{handle}
              </a>
            </div>
          </>
        ) : (
          // Fallback: token missing/expired or Instagram unreachable. Never show an empty box.
          <a className="ig-profile-card" href={profileUrl} target="_blank" rel="noopener">
            <span className="ig-profile-icon"><InstagramIcon size={28} /></span>
            <span>
              <strong>@{handle}</strong>
              <span className="ig-profile-sub">See our latest posts on Instagram</span>
            </span>
          </a>
        )}
      </div>
    </section>
  )
}
