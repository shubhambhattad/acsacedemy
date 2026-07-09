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
    tags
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
    tags
  }
`)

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
      <main className="min-h-screen bg-background py-12">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          
          {/* Back button */}
          <Link 
            href="/blog"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "mb-6 rounded-lg gap-1 flex items-center w-fit border border-border/40 hover:bg-muted"
            )}
          >
            <ArrowLeft className="size-4" />
            <span>Back to Blogs</span>
          </Link>

          {/* Article Header */}
          <article className="space-y-6">
            <div className="space-y-3">
              <span className={cn("text-xs font-bold uppercase px-3 py-1 rounded-full border tracking-wide", colors.bg, colors.text, colors.border)}>
                {postToRender.category}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground tracking-tight leading-tight pt-2">
                {postToRender.title}
              </h1>
            </div>

            {/* Author / Date info */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-muted-foreground border-y border-border/40 py-3">
              <div className="flex items-center gap-1">
                <User className="size-3.5 text-primary shrink-0" />
                <span>{postToRender.author}</span>
              </div>
              <span className="text-border">•</span>
              <div className="flex items-center gap-1">
                <Calendar className="size-3.5 text-primary shrink-0" />
                <span>{formatDate(postToRender.publishedAt)}</span>
              </div>
              <span className="text-border">•</span>
              <div className="flex items-center gap-1">
                <Clock className="size-3.5 text-primary shrink-0" />
                <span>{postToRender.readTime}</span>
              </div>
            </div>

            {/* Excerpt */}
            <div className="p-4 bg-acs-cream/60 rounded-xl border border-border/40 text-xs sm:text-sm font-semibold italic text-muted-foreground leading-relaxed">
              {postToRender.excerpt}
            </div>

            {/* Article Content */}
            {typeof postToRender.content === 'string' ? (
              <div 
                className="prose prose-sm sm:prose max-w-none text-foreground/90 space-y-6 leading-relaxed pt-2"
                dangerouslySetInnerHTML={{ __html: postToRender.content }}
              />
            ) : (
              <div className="prose prose-sm sm:prose max-w-none text-foreground/90 space-y-6 leading-relaxed pt-2">
                <PortableText value={postToRender.content} />
              </div>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-6 border-t border-border/40">
              {postToRender.tags?.map((tag: string) => (
                <span key={tag} className="text-xs text-primary font-semibold">
                  {tag}
                </span>
              ))}
            </div>
          </article>

          {/* Related Articles Section */}
          <div className="mt-16 pt-10 border-t border-border/40 space-y-6">
            <h3 className="text-lg font-bold text-foreground">Related Articles</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((rPost) => {
                const rColors = CATEGORY_COLORS[rPost.category] || { bg: 'bg-muted', text: 'text-muted-foreground', border: 'border-border/40' }
                return (
                  <Card 
                    key={rPost.slug} 
                    className="border border-border/40 bg-card hover:border-primary/20 hover:shadow-md transition-all duration-300 flex flex-col justify-between rounded-2xl"
                  >
                    <CardContent className="p-5 space-y-4">
                      <span className={cn("text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border tracking-wide w-fit block", rColors.bg, rColors.text, rColors.border)}>
                        {rPost.category}
                      </span>
                      <h4 className="text-sm font-bold text-foreground leading-snug pt-1">
                        <Link href={`/blog/${rPost.slug}`} className="hover:text-primary transition-colors">
                          {rPost.title}
                        </Link>
                      </h4>
                      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                        {rPost.excerpt}
                      </p>
                    </CardContent>
                    <div className="border-t border-border/40 px-5 py-3 flex justify-end bg-muted/20 rounded-b-xl">
                      <Link 
                        href={`/blog/${rPost.slug}`}
                        className={cn(
                          buttonVariants({ variant: "link", size: "sm" }),
                          "text-primary hover:text-primary/80 font-bold gap-1 text-xs px-0 h-auto py-0 flex items-center"
                        )}
                      >
                        <span>Read Article</span>
                        <ArrowRight className="size-3" />
                      </Link>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Counselling Banner */}
          <Card className="mt-16 border border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5 p-8 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="space-y-1.5 text-center sm:text-left">
              <h3 className="text-base font-bold text-foreground">Accelerate Your Examination Preparation</h3>
              <p className="text-xs text-muted-foreground">
                Get targeted material, regular mock papers, and expert feedback at ACS Academy Pune.
              </p>
            </div>
            <Link 
              href="/contact"
              className={cn(
                buttonVariants({ size: "sm" }),
                "bg-primary hover:bg-primary/95 text-primary-foreground font-semibold rounded-lg shrink-0 flex items-center justify-center"
              )}
            >
              Book Free Consultation
            </Link>
          </Card>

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

