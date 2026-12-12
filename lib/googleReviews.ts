/**
 * Google reviews for the ACS Academy Business Profile, pulled from the
 * Google Places API (New). Cached for 1h under the `google-reviews` tag;
 * the daily Vercel cron (/api/cron/google-reviews) forces a refresh.
 *
 * Env:
 *   GOOGLE_PLACES_API_KEY  – API key with "Places API (New)" enabled (required)
 *   GOOGLE_PLACE_ID        – Place ID of the Business Profile (optional; if
 *                            missing we look it up by name once a day)
 *
 * Note: Google returns at most 5 reviews per place (its "most relevant" set).
 */

export const REVIEWS_TAG = 'google-reviews'
const DAY = 60 * 60 * 24
const HOUR = 60 * 60
const MIN_STARS = 4 // only show 4–5 star reviews
const SEARCH_QUERY = 'ACS Academy Sterling Plaza Jangali Maharaj Road Deccan Gymkhana Pune'

export type GoogleReview = {
  author: string
  authorUrl?: string
  photo?: string
  rating: number
  text: string
  when: string
  publishTime?: string
}

export type GoogleReviewsData = {
  name: string
  rating: number
  total: number
  mapsUrl: string
  writeReviewUrl: string
  reviews: GoogleReview[]
}

type PlacesReview = {
  rating?: number
  text?: { text?: string }
  originalText?: { text?: string }
  relativePublishTimeDescription?: string
  publishTime?: string
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string }
}

async function findPlaceId(key: string): Promise<string | null> {
  const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': key,
      'X-Goog-FieldMask': 'places.id',
    },
    body: JSON.stringify({ textQuery: SEARCH_QUERY, maxResultCount: 1 }),
    next: { revalidate: DAY, tags: [REVIEWS_TAG] },
  })
  if (!res.ok) return null
  const json = await res.json()
  return json?.places?.[0]?.id ?? null
}

export async function getGoogleReviews(): Promise<GoogleReviewsData | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY
  if (!key) return null

  try {
    const placeId = process.env.GOOGLE_PLACE_ID || (await findPlaceId(key))
    if (!placeId) return null

    const res = await fetch(`https://places.googleapis.com/v1/places/${placeId}?languageCode=en`, {
      headers: {
        'X-Goog-Api-Key': key,
        'X-Goog-FieldMask': 'displayName,rating,userRatingCount,googleMapsUri,reviews',
      },
      next: { revalidate: HOUR, tags: [REVIEWS_TAG] },
    })
    if (!res.ok) {
      console.error('[google-reviews] Places API', res.status, await res.text())
      return null
    }
    const p = await res.json()

    const reviews: GoogleReview[] = ((p.reviews ?? []) as PlacesReview[])
      .map((r) => ({
        author: r.authorAttribution?.displayName ?? 'Google user',
        authorUrl: r.authorAttribution?.uri,
        photo: r.authorAttribution?.photoUri,
        rating: r.rating ?? 0,
        text: (r.originalText?.text || r.text?.text || '').trim(),
        when: r.relativePublishTimeDescription ?? '',
        publishTime: r.publishTime,
      }))
      .filter((r) => r.text.length > 0 && r.rating >= MIN_STARS)
      .sort((a, b) => (b.publishTime ?? '').localeCompare(a.publishTime ?? ''))

    return {
      name: p.displayName?.text ?? 'ACS Academy',
      rating: p.rating ?? 0,
      total: p.userRatingCount ?? 0,
      mapsUrl: p.googleMapsUri ?? `https://www.google.com/maps/place/?q=place_id:${placeId}`,
      writeReviewUrl: `https://search.google.com/local/writereview?placeid=${placeId}`,
      reviews,
    }
  } catch (err) {
    console.error('[google-reviews]', err)
    return null
  }
}
