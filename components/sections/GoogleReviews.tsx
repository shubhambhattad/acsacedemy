import { getGoogleReviews } from '@/lib/googleReviews'
import TrustindexWidget from './TrustindexWidget'

// Trustindex widget ID (the part after loader.js? in their embed code).
// When set, the Trustindex widget is shown instead of the Places API cards.
const TRUSTINDEX_WIDGET_ID = process.env.NEXT_PUBLIC_TRUSTINDEX_WIDGET_ID || '8a35ba7874236648559610414e3'

const PROFILE_FALLBACK =
  'https://www.google.com/maps/search/?api=1&query=ACS+Academy+Sterling+Plaza+Deccan+Gymkhana+Pune'

function Stars({ value }: { value: number }) {
  return (
    <span className="grv-stars" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <i
          key={i}
          className={
            value >= i ? 'fas fa-star' : value >= i - 0.5 ? 'fas fa-star-half-alt' : 'far fa-star'
          }
        />
      ))}
    </span>
  )
}

/** Server component: reviews are fetched from Google and refreshed daily. */
export default async function GoogleReviews() {
  if (TRUSTINDEX_WIDGET_ID) {
    return (
      <section className="google-reviews-sec section" id="google-reviews">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Google Reviews</div>
            <h2 className="section-title split-text">
              What Students Say on <span className="gradient-text">Google</span>
            </h2>
            <p className="section-sub">Real reviews from real students — straight from our Google Business profile</p>
          </div>
          <TrustindexWidget widgetId={TRUSTINDEX_WIDGET_ID} />
        </div>
      </section>
    )
  }

  const data = await getGoogleReviews()

  return (
    <section className="google-reviews-sec section" id="google-reviews">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Google Reviews</div>
          <h2 className="section-title split-text">
            What Students Say on <span className="gradient-text">Google</span>
          </h2>
          <p className="section-sub">Real reviews from real students — straight from our Google Business profile</p>
        </div>

        {data ? (
          <>
            <div className="grv-summary glass-card">
              <div className="grv-summary-left">
                <i className="fab fa-google grv-g" aria-hidden="true" />
                <div>
                  <div className="grv-score">
                    <strong>{data.rating.toFixed(1)}</strong>
                    <Stars value={data.rating} />
                  </div>
                  <p>Based on {data.total.toLocaleString('en-IN')} Google reviews</p>
                </div>
              </div>
              <div className="grv-summary-actions">
                <a href={data.mapsUrl} target="_blank" rel="noopener noreferrer" className="grv-btn ghost">
                  See all reviews
                </a>
                <a href={data.writeReviewUrl} target="_blank" rel="noopener noreferrer" className="grv-btn">
                  <i className="fas fa-pen" /> Write a review
                </a>
              </div>
            </div>

            {data.reviews.length > 0 && (
              <div className="grv-track" role="list">
                {data.reviews.map((r, idx) => (
                  <article className="grv-card" role="listitem" key={`${r.author}-${idx}`}>
                    <header className="grv-card-head">
                      {r.photo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={r.photo} alt="" className="grv-avatar" width={44} height={44} loading="lazy" referrerPolicy="no-referrer" />
                      ) : (
                        <span className="grv-avatar grv-avatar-fallback">{r.author.charAt(0)}</span>
                      )}
                      <div className="grv-meta">
                        {r.authorUrl ? (
                          <a href={r.authorUrl} target="_blank" rel="noopener noreferrer"><strong>{r.author}</strong></a>
                        ) : (
                          <strong>{r.author}</strong>
                        )}
                        <span>{r.when}</span>
                      </div>
                      <i className="fab fa-google grv-card-g" aria-hidden="true" />
                    </header>
                    <Stars value={r.rating} />
                    <p className="grv-text">{r.text}</p>
                  </article>
                ))}
              </div>
            )}
            <p className="grv-note">Live from Google — updated automatically.</p>
          </>
        ) : (
          <div className="grv-summary glass-card grv-empty">
            <div className="grv-summary-left">
              <i className="fab fa-google grv-g" aria-hidden="true" />
              <p>Read what our students say about ACS Academy on Google.</p>
            </div>
            <a href={PROFILE_FALLBACK} target="_blank" rel="noopener noreferrer" className="grv-btn">
              View Google reviews
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
