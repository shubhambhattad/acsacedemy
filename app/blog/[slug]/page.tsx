import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Card, CardContent } from '@/components/ui/card'
import { buttonVariants } from '@/components/ui/button'
import { blogs } from '@/data/blogs'
import { User, Clock, Calendar, ArrowLeft, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cn } from '@/lib/utils'
import { sanityFetch } from '@/sanity/lib/live'
import { defineQuery, PortableText } from 'next-sanity'
import { urlFor } from '@/sanity/lib/image'

interface PageProps {
  params: Promise<{ slug: string }>
}

const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  Banking: {
    bg: 'bg-acs-blue/10 dark:bg-acs-blue/20',
    text: 'text-acs-blue dark:text-acs-blue-light',
    border: 'border-acs-blue/20 dark:border-acs-blue/30'
  },
  SSC: {
    bg: 'bg-acs-amber/10 dark:bg-acs-amber/20',
    text: 'text-acs-amber dark:text-acs-amber-light',
    border: 'border-acs-amber/20 dark:border-acs-amber/30'
  },
  MBA: {
    bg: 'bg-acs-green/10 dark:bg-acs-green/20',
    text: 'text-acs-green dark:text-acs-green-light',
    border: 'border-acs-green/20 dark:border-acs-green/30'
  }
}

const BLOG_POST_QUERY = defineQuery(`
  *[_type == "blogPost" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    category,
    author,
    readTime,
    publishedAt,
    excerpt,
    content,
    tags,
    "imageUrl": image.asset->url
  }
`)

const RELATED_POSTS_QUERY = defineQuery(`
  *[_type == "blogPost" && slug.current != $slug] | order(publishedAt desc)[0...2] {
    _id,
    title,
    "slug": slug.current,
    category,
    author,
    readTime,
    publishedAt,
    excerpt,
    content,
    tags,
    "imageUrl": image.asset->url
  }
`)

const portableTextComponents: any = {
  block: {
    h1: ({ children }: any) => <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground mt-8 mb-4 tracking-tight">{children}</h1>,
    h2: ({ children }: any) => <h2 className="text-xl sm:text-2xl font-bold text-foreground mt-6 mb-3 tracking-tight">{children}</h2>,
    h3: ({ children }: any) => <h3 className="text-lg sm:text-xl font-bold text-foreground mt-5 mb-2">{children}</h3>,
    normal: ({ children }: any) => <p className="text-sm sm:text-base leading-relaxed text-muted-foreground mt-4 mb-4">{children}</p>,
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground bg-muted/20 py-2 px-4 rounded-r-xl my-6">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: any) => <ul className="list-disc pl-6 space-y-2 text-muted-foreground my-4">{children}</ul>,
    number: ({ children }: any) => <ol className="list-decimal pl-6 space-y-2 text-muted-foreground my-4">{children}</ol>,
  },
  listItem: {
    bullet: ({ children }: any) => <li className="text-sm sm:text-base leading-relaxed">{children}</li>,
    number: ({ children }: any) => <li className="text-sm sm:text-base leading-relaxed">{children}</li>,
  },
  marks: {
    bold: ({ children }: any) => <strong className="font-extrabold text-foreground">{children}</strong>,
    italic: ({ children }: any) => <em className="italic">{children}</em>,
    code: ({ children }: any) => <code className="bg-muted px-1.5 py-0.5 rounded-md font-mono text-sm border border-border/20 text-foreground">{children}</code>,
    link: ({ children, value }: any) => {
      const rel = !value.href.startsWith('/') ? 'noreferrer noopener' : undefined
      const target = !value.href.startsWith('/') ? '_blank' : undefined
      return (
        <a href={value.href} rel={rel} target={target} className="text-primary font-semibold hover:underline decoration-2 underline-offset-2 transition-all">
          {children}
        </a>
      )
    },
  },
  types: {
    image: ({ value }: any) => {
      return (
        <div className="relative my-8 rounded-2xl overflow-hidden border border-border/40 bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={urlFor(value).url()}
            alt={value.alt || 'Blog image'}
            className="w-full h-auto max-h-[450px] object-cover"
            loading="lazy"
          />
          {value.caption && (
            <div className="p-3 bg-muted/30 border-t border-border/20 text-xs text-muted-foreground text-center font-medium">
              {value.caption}
            </div>
          )}
        </div>
      )
    },
  },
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

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  
  // 1. Fetch main post from Sanity
  const { data: post } = (await sanityFetch({
    query: BLOG_POST_QUERY,
    params: { slug }
  })) as { data: any }

  // 2. Fallback to static post if not found in Sanity
  const postToRender = post || blogs.find((b) => b.slug === slug)

  if (!postToRender) {
    notFound()
  }

  // 3. Fetch related posts from Sanity
  const { data: sanityRelated } = (await sanityFetch({
    query: RELATED_POSTS_QUERY,
    params: { slug }
  })) as { data: any[] | null }

  // 4. Fallback to static related posts if Sanity has none
  const relatedPosts = (sanityRelated && sanityRelated.length > 0)
    ? sanityRelated
    : blogs.filter((b) => b.slug !== slug).slice(0, 2)

  const colors = CATEGORY_COLORS[postToRender.category] || { bg: 'bg-muted', text: 'text-muted-foreground', border: 'border-border/40' }

  return (
    <>
      <Navbar />
      <main className="blog-details-page">
        <div className="blog-details-container">
          
          {/* Back button */}
          <Link 
            href="/blog"
            className="blog-back-btn"
          >
            <ArrowLeft className="size-4" />
            <span>Back to Blogs</span>
          </Link>

          {/* Article Content Area */}
          <article className="blog-article">
            <div>
              <span className="blog-cat-badge">
                {postToRender.category}
              </span>
              <h1 className="blog-details-title">
                {postToRender.title}
              </h1>
            </div>

            {/* Author / Date info */}
            <div className="blog-meta-bar">
              <div className="blog-meta-item">
                <User className="size-3.5" />
                <span>{postToRender.author}</span>
              </div>
              <span>•</span>
              <div className="blog-meta-item">
                <Calendar className="size-3.5" />
                <span>{formatDate(postToRender.publishedAt)}</span>
              </div>
              <span>•</span>
              <div className="blog-meta-item">
                <Clock className="size-3.5" />
                <span>{postToRender.readTime}</span>
              </div>
            </div>

            {/* Main Featured Image */}
            {postToRender.imageUrl && (
              <div className="blog-featured-img-box">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={postToRender.imageUrl}
                  alt={postToRender.title}
                />
              </div>
            )}

            {/* Excerpt */}
            <div className="blog-excerpt-box">
              {postToRender.excerpt}
            </div>

            {/* Article Content */}
            {typeof postToRender.content === 'string' ? (
              <div 
                className="blog-content-body"
                dangerouslySetInnerHTML={{ __html: postToRender.content }}
              />
            ) : (
              <div className="blog-content-body">
                <PortableText value={postToRender.content} components={portableTextComponents} />
              </div>
            )}

            {/* Tags */}
            {postToRender.tags && postToRender.tags.length > 0 && (
              <div className="blog-tags-row">
                {postToRender.tags.map((tag: string) => (
                  <span key={tag} className="blog-tag-pill">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </article>

          {/* Related Articles Section */}
          {relatedPosts.length > 0 && (
            <div style={{ marginTop: '60px', paddingTop: '40px', borderTop: '1px solid var(--border)' }}>
              <h3 className="blog-related-title">Related Articles</h3>
              <div className="blog-related-grid">
                {relatedPosts.map((rPost) => (
                  <Link 
                    key={rPost.slug} 
                    href={`/blog/${rPost.slug}`}
                    className="blog-related-card"
                  >
                    {/* Related Card Image */}
                    <div className="blog-related-img">
                      {rPost.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img 
                          src={rPost.imageUrl} 
                          alt={rPost.title} 
                        />
                      ) : (
                        <div className="blog-related-fallback-img">
                          <i className="fas fa-graduation-cap" />
                        </div>
                      )}
                    </div>
                    <div className="blog-related-info">
                      <span className="blog-related-cat">
                        {rPost.category}
                      </span>
                      <h4 className="blog-related-headline">
                        {rPost.title}
                      </h4>
                      <div className="blog-related-meta">
                        <span>{rPost.readTime}</span>
                        <span style={{ fontWeight: '700', color: 'var(--color-acs-blue)' }}>Read Article →</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Counselling Banner */}
          <div className="blog-counselling-banner">
            <div className="blog-counselling-content">
              <h3>Accelerate Your Examination Preparation</h3>
              <p>
                Get targeted material, regular mock papers, and expert feedback at ACS Academy Pune.
              </p>
            </div>
            <Link 
              href="/contact"
              className="blog-counselling-btn"
            >
              Book Free Consultation
            </Link>
          </div>

        </div>
      </main>
      <Footer />
    </>
  )
}

export async function generateStaticParams() {
  const { data: dynamicPosts } = (await sanityFetch({
    query: defineQuery(`*[_type == "blogPost" && defined(slug.current)] { "slug": slug.current }`),
    perspective: 'published',
    stega: false,
  })) as { data: any[] | null }

  const dynamicSlugs = (dynamicPosts || []).map((post: any) => ({
    slug: post.slug,
  }))

  const staticSlugs = blogs.map((post) => ({
    slug: post.slug,
  }))

  const allSlugs = [...staticSlugs, ...dynamicSlugs]
  const seen = new Set()
  return allSlugs.filter((el) => {
    const duplicate = seen.has(el.slug)
    seen.add(el.slug)
    return !duplicate
  })
}
