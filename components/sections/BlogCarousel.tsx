'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import 'swiper/swiper-bundle.css'

interface BlogPost {
  _id: string
  title: string
  slug: string
  category: string
  author: string
  readTime: string
  publishedAt: string
  excerpt: string
  imageUrl?: string
}

interface BlogCarouselProps {
  initialPosts?: BlogPost[]
}

export default function BlogCarousel({ initialPosts = [] }: BlogCarouselProps) {
  const swiperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let sw: any
    import('swiper/bundle').then(({ Swiper }) => {
      sw = new Swiper('#blogCarouselSwiper', {
        slidesPerView: 1,
        spaceBetween: 24,
        loop: false,
        autoplay: { delay: 5000, disableOnInteraction: false },
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { prevEl: '.swiper-button-prev', nextEl: '.swiper-button-next' },
        breakpoints: {
          640: { slidesPerView: 1.5 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        },
      })
    })
    return () => sw?.destroy?.()
  }, [])

  if (!initialPosts || initialPosts.length === 0) {
    return null
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <section className="home-blog-sec" id="home-blog">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Latest Updates</div>
          <h2 className="section-title">
            Our Educational <span className="gradient-text">Insights</span>
          </h2>
          <p className="section-sub">Stay ahead of the curve with guidance from our top mentors.</p>
        </div>

        <div className="swiper-container-blog">
          <div className="swiper" id="blogCarouselSwiper" ref={swiperRef}>
            <div className="swiper-wrapper">
              {initialPosts.map((post) => (
                <div key={post._id} className="swiper-slide">
                  <div className="blog-related-card" style={{ height: '100%' }}>
                    {/* Blog Image */}
                    <div className="blog-related-img">
                      {post.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={post.imageUrl}
                          alt={post.title}
                          loading="lazy"
                        />
                      ) : (
                        <div className="blog-related-fallback-img">
                          <i className="fas fa-graduation-cap" />
                        </div>
                      )}
                    </div>

                    {/* Blog Card Info */}
                    <div className="blog-related-info">
                      <span className="blog-related-cat">{post.category}</span>
                      <h4 className="blog-related-headline">
                        <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                          {post.title}
                        </Link>
                      </h4>
                      <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed mt-2" style={{ color: 'var(--muted-foreground)' }}>
                        {post.excerpt}
                      </p>
                      <div className="blog-related-meta" style={{ marginTop: '20px' }}>
                        <span>{formatDate(post.publishedAt)}</span>
                        <Link href={`/blog/${post.slug}`} style={{ fontWeight: '700', color: 'var(--color-acs-blue)', textDecoration: 'none' }}>
                          Read Article →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="swiper-pagination"></div>
            <button className="swiper-button-prev" aria-label="Previous"></button>
            <button className="swiper-button-next" aria-label="Next"></button>
          </div>
        </div>
      </div>
    </section>
  )
}
