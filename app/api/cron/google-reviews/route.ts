import { revalidatePath, revalidateTag } from 'next/cache'
import { REVIEWS_TAG, getGoogleReviews } from '@/lib/googleReviews'

// Called daily by Vercel Cron (see vercel.json). Vercel sends
// "Authorization: Bearer $CRON_SECRET" when CRON_SECRET is set.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  if (secret && request.headers.get('authorization') !== `Bearer ${secret}`) {
    return new Response('Unauthorized', { status: 401 })
  }

  revalidateTag(REVIEWS_TAG, { expire: 0 })
  const data = await getGoogleReviews()
  revalidatePath('/')

  return Response.json({
    ok: Boolean(data),
    rating: data?.rating ?? null,
    total: data?.total ?? null,
    reviews: data?.reviews.length ?? 0,
    refreshedAt: new Date().toISOString(),
  })
}
