// Server-side helper: fetches the latest posts from the clinic's Instagram Business account.
// Uses the "Instagram API with Unified Login" (graph.facebook.com), the only option for new Meta apps.
// The token lives in the Vercel env var INSTAGRAM_ACCESS_TOKEN (never in Sanity, never in the browser).
// Optional: INSTAGRAM_USER_ID. If it is not set, the account id is looked up automatically.
// Results are cached for one hour; Instagram image links are signed and expire, so we never store them.

export type InstagramPost = {
  id: string
  permalink: string
  imageUrl: string
  caption: string
  isVideo: boolean
}

type RawMedia = {
  id: string
  caption?: string
  media_type?: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM'
  media_url?: string
  thumbnail_url?: string
  permalink?: string
}

const API = 'https://graph.facebook.com/v26.0'

async function getAccountId(token: string): Promise<string | null> {
  if (process.env.INSTAGRAM_USER_ID) return process.env.INSTAGRAM_USER_ID
  const res = await fetch(`${API}/me/assigned_instagram_accounts?access_token=${encodeURIComponent(token)}`, {
    next: { revalidate: 86400 },
  })
  if (!res.ok) return null
  const json = (await res.json()) as { data?: { id: string }[] }
  return json.data?.[0]?.id ?? null
}

export async function getInstagramPosts(limit = 8): Promise<InstagramPost[]> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN
  if (!token) return []

  try {
    const igId = await getAccountId(token)
    if (!igId) return []

    const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink'
    // Ask for a few extra in case some items have no usable image.
    const url =
      `${API}/${igId}/media?fields=${fields}` +
      `&limit=${Math.min(limit + 4, 24)}&access_token=${encodeURIComponent(token)}`

    const res = await fetch(url, { next: { revalidate: 3600 } })
    if (!res.ok) return [] // expired/invalid token, rate limit, etc.
    const json = (await res.json()) as { data?: RawMedia[] }

    return (json.data ?? [])
      .map((m): InstagramPost | null => {
        const isVideo = m.media_type === 'VIDEO'
        const imageUrl = isVideo ? m.thumbnail_url : m.media_url
        if (!imageUrl || !m.permalink) return null
        return {
          id: m.id,
          permalink: m.permalink,
          imageUrl,
          caption: m.caption ?? '',
          isVideo,
        }
      })
      .filter((p): p is InstagramPost => p !== null)
      .slice(0, limit)
  } catch {
    return []
  }
}
