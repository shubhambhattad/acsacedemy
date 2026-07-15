'use client'

import { useState } from 'react'
import Link from 'next/link'
import { blogs as fallbackBlogs } from '@/data/blogs'

interface BlogProps {
  initialPosts?: any[]
}

const CATEGORY_STYLES: Record<string, { color: string; icon: string }> = {
  Banking: { color: 'blue', icon: 'fa-university' },
  MBA: { color: 'green', icon: 'fa-briefcase' },
  SSC: { color: 'blue', icon: 'fa-shield-alt' },
  Defence: { color: 'green', icon: 'fa-medal' },
  'Current Affairs': { color: 'blue', icon: 'fa-chart-line' },
  Tips: { color: 'green', icon: 'fa-lightbulb' },
}

function getCategoryStyle(category: string) {
  return CATEGORY_STYLES[category] || { color: 'blue', icon: 'fa-university' }
}

function formatDate(dateString: string) {
  if (!dateString) return ''
  if (/^[A-Za-z]/.test(dateString)) return dateString
  
  try {
    const date = new Date(dateString)
    if (isNaN(date.getTime())) return dateString
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  } catch {
    return dateString
  }
}

export default function Blog({ initialPosts }: BlogProps) {
  const [selectedCat, setSelectedCat] = useState('All')
  
  const posts = (initialPosts && initialPosts.length > 0) ? initialPosts : fallbackBlogs
  
  const filteredPosts = selectedCat === 'All'
    ? posts
    : posts.filter(p => p.category?.toLowerCase() === selectedCat.toLowerCase())

  const categories = ['All', 'Banking', 'SSC', 'MBA', 'Defence', 'Current Affairs', 'Tips']

  return (
    <section className="blog section" id="blog">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Knowledge Hub</div>
          <h2 className="section-title split-text">Latest from Our <span className="gradient-text">Blog</span></h2>
          <p className="section-sub">Expert tips, exam strategy &amp; current affairs</p>
        </div>
        
        <div className="blog-categories">
          {categories.map(c => (
            <button 
              key={c} 
              className={`blog-cat${selectedCat === c ? ' active' : ''}`}
              onClick={() => setSelectedCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {filteredPosts.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            No articles found in this category.
          </div>
        ) : (
          <div className="blog-grid">
            {filteredPosts.map((post, index) => {
              const style = getCategoryStyle(post.category)
              
              if (index === 0) {
                // Featured layout for the first card
                return (
                  <article key={post.slug || index} className="blog-card featured-blog glass-card" itemScope itemType="https://schema.org/BlogPosting">
                    <div className="blog-img">
                      {post.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className={`blog-img-placeholder ${style.color}`}>
                          <i className={`fas ${style.icon}`}></i>
                        </div>
                      )}
                      <div className="blog-badge">{post.category}</div>
                    </div>
                    <div className="blog-content">
                      <div className="blog-meta">
                        <span><i className="fas fa-user"></i> {post.author}</span>
                        <span><i className="fas fa-clock"></i> {post.readTime}</span>
                        <span><i className="fas fa-calendar"></i> {formatDate(post.publishedAt)}</span>
                      </div>
                      <h2 className="blog-title" itemProp="headline">
                        <Link href={`/blog/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h2>
                      <p itemProp="description">{post.excerpt}</p>
                      <div className="blog-tags">
                        {post.tags?.map((tag: string) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <Link href={`/blog/${post.slug}`} className="blog-read-more">
                        Read Full Article <i className="fas fa-arrow-right"></i>
                      </Link>
                    </div>
                  </article>
                )
              }

              // Standard layout for subsequent cards
              return (
                <article key={post.slug || index} className="blog-card glass-card" itemScope itemType="https://schema.org/BlogPosting">
                  <div className="blog-img small">
                    {post.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className={`blog-img-placeholder ${style.color}`}>
                        <i className={`fas ${style.icon}`}></i>
                      </div>
                    )}
                    <div className="blog-badge">{post.category}</div>
                  </div>
                  <div className="blog-content">
                    <div className="blog-meta">
                      <span><i className="fas fa-clock"></i> {post.readTime}</span>
                      <span><i className="fas fa-calendar"></i> {formatDate(post.publishedAt)}</span>
                    </div>
                    <h3 className="blog-title" itemProp="headline">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>
                    <p>{post.excerpt}</p>
                    <Link href={`/blog/${post.slug}`} className="blog-read-more">
                      Read More <i className="fas fa-arrow-right"></i>
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <button 
            className="btn-outline magnetic"
            onClick={() => setSelectedCat('All')}
          >
            View All Articles <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </section>
  )
}
