import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Counselling from '@/components/sections/Counselling'
import { panels } from '@/components/sections/Courses'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock, GraduationCap, Calendar, Users, CheckCircle, Award, HelpCircle } from 'lucide-react'
import { sanityFetch } from '@/sanity/lib/live'
import { defineQuery, PortableText } from 'next-sanity'
import { urlFor } from '@/sanity/lib/image'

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
            alt={value.alt || 'Course image'}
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

interface PageProps {
  params: Promise<{ slug: string }>
}

const COURSE_BY_SLUG_QUERY = defineQuery(`
  *[_type == "course" && slug.current == $slug][0] {
    _id,
    name,
    category,
    badge,
    badgeClass,
    desc,
    detailedDesc,
    duration,
    eligibility,
    batch,
    features,
    conductingBody,
    logoPath,
    overview,
    cutOffs,
    importantDates,
    analysis,
    vacancies,
    syllabus,
    examPattern,
    notification,
    salary,
    lastReviewed,
    "imageUrl": image.asset->url
  }
`)

const EXAM_SECTIONS: { key: string; title: string }[] = [
  { key: 'overview', title: 'Overview' },
  { key: 'notification', title: 'Notification' },
  { key: 'importantDates', title: 'Tentative Dates' },
  { key: 'vacancies', title: 'Vacancies' },
  { key: 'examPattern', title: 'Exam Pattern' },
  { key: 'syllabus', title: 'Syllabus' },
  { key: 'cutOffs', title: 'Cut Offs' },
  { key: 'analysis', title: 'Analysis' },
  { key: 'salary', title: 'Salary' },
]

const EXAM_INFO_CSS = `
/* ── Exam information sections (course detail) ── */
.exam-info { margin-top: 8px; }
.exam-info-nav {
  position: sticky; top: 76px; z-index: 5;
  display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none;
  padding: 10px 0; margin-bottom: 8px;
  background: var(--background, #fff);
  border-bottom: 1px solid var(--border, #e5e7eb);
}
.exam-info-nav::-webkit-scrollbar { display: none; }
.exam-info-nav a {
  flex: none; padding: 7px 14px; border-radius: 999px;
  font-size: 0.85rem; font-weight: 600; white-space: nowrap;
  color: #0B3D91; background: rgba(11,61,145,0.07); border: 1px solid rgba(11,61,145,0.15);
  transition: background .2s, color .2s;
}
.exam-info-nav a:hover { background: #0B3D91; color: #fff; }
.exam-info-section { scroll-margin-top: 140px; margin-top: 36px; }
.exam-info-section ul { list-style: disc; padding-left: 1.4rem; }
.exam-info-note { margin-top: 32px; font-size: 0.8rem; color: var(--muted-foreground, #64748b); font-style: italic; }
`

const CATEGORY_LABELS: Record<string, string> = {
  banking: 'Banking', ssc: 'SSC', railway: 'Railway', insurance: 'Insurance', post: 'Post Office',
  defence: 'Defence', mba: 'MBA', integrated: 'BBA + MBA', law: 'Law', mca: 'MCA', hotel: 'Hotel Management',
  bba: 'BBA', govt: 'Govt. Exams', ug: 'Undergraduate', tech: 'Technical',
}

const CATEGORY_THEMES: Record<string, { bg: string; text: string; gradient: string; lightBg: string; border: string; badgeColor: string }> = {
  banking: {
    bg: 'bg-blue-600',
    text: 'text-blue-600 dark:text-blue-400',
    gradient: 'from-blue-600/10 via-blue-500/5 to-transparent',
    lightBg: 'bg-blue-50 dark:bg-blue-950/20',
    border: 'border-blue-200 dark:border-blue-800/40',
    badgeColor: 'bg-blue-500 text-white',
  },
  govt: {
    bg: 'bg-amber-600',
    text: 'text-amber-600 dark:text-amber-400',
    gradient: 'from-amber-600/10 via-amber-500/5 to-transparent',
    lightBg: 'bg-amber-50 dark:bg-amber-950/20',
    border: 'border-amber-200 dark:border-amber-800/40',
    badgeColor: 'bg-amber-500 text-white',
  },
  mba: {
    bg: 'bg-emerald-600',
    text: 'text-emerald-600 dark:text-emerald-400',
    gradient: 'from-emerald-600/10 via-emerald-500/5 to-transparent',
    lightBg: 'bg-emerald-50 dark:bg-emerald-950/20',
    border: 'border-emerald-200 dark:border-emerald-800/40',
    badgeColor: 'bg-emerald-500 text-white',
  },
  defence: {
    bg: 'bg-indigo-600',
    text: 'text-indigo-600 dark:text-indigo-400',
    gradient: 'from-indigo-600/10 via-indigo-500/5 to-transparent',
    lightBg: 'bg-indigo-50 dark:bg-indigo-950/20',
    border: 'border-indigo-200 dark:border-indigo-800/40',
    badgeColor: 'bg-indigo-500 text-white',
  },
  law: {
    bg: 'bg-purple-600',
    text: 'text-purple-600 dark:text-purple-400',
    gradient: 'from-purple-600/10 via-purple-500/5 to-transparent',
    lightBg: 'bg-purple-50 dark:bg-purple-950/20',
    border: 'border-purple-200 dark:border-purple-800/40',
    badgeColor: 'bg-purple-500 text-white',
  },
  ug: {
    bg: 'bg-teal-600',
    text: 'text-teal-600 dark:text-teal-400',
    gradient: 'from-teal-600/10 via-teal-500/5 to-transparent',
    lightBg: 'bg-teal-50 dark:bg-teal-950/20',
    border: 'border-teal-200 dark:border-teal-800/40',
    badgeColor: 'bg-teal-500 text-white',
  },
  tech: {
    bg: 'bg-cyan-600',
    text: 'text-cyan-600 dark:text-cyan-400',
    gradient: 'from-cyan-600/10 via-cyan-500/5 to-transparent',
    lightBg: 'bg-cyan-50 dark:bg-cyan-950/20',
    border: 'border-cyan-200 dark:border-cyan-800/40',
    badgeColor: 'bg-cyan-500 text-white',
  },
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { slug } = await params

  // 1. Fetch from Sanity
  const { data: sanityCourse } = (await sanityFetch({
    query: COURSE_BY_SLUG_QUERY,
    params: { slug },
  })) as { data: any }

  // 2. Fallback to static
  const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const allStaticCourses = Object.entries(panels).flatMap(([category, cards]) =>
    cards.map((c) => ({
      ...c,
      category,
      slug: c.slug || slugify(c.name),
    }))
  )
  const staticCourse = allStaticCourses.find((c) => c.slug === slug)

  const defaultFeatures = [
    'Comprehensive syllabus coverage mapped to latest exam pattern',
    'Interactive daily lectures with expert faculty members',
    '100+ topic-wise practice tests & full-length mock papers',
    'Dedicated regular doubt-clearing sessions & personalized support',
    'High-quality updated study materials, notes, and key worksheets',
    'Interview guidance, personality development, and mock interviews',
  ]

  let course = sanityCourse || staticCourse

  if (!course) {
    const prettyName = slug
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')

    course = {
      name: prettyName,
      category: 'banking',
      badge: 'Preparation',
      desc: `Master the complete concepts and strategy for the ${prettyName} exam with expert teachers.`,
      detailedDesc: `This preparation program for ${prettyName} at ACS Academy is structured to align precisely with the latest exam patterns and difficulty trends. Our curriculum covers all major topics from the foundational level up to advanced-level problem solving, ensuring conceptual clarity.\n\nThrough a structured daily schedule of interactive lectures, practice worksheets, and continuous assessment tests, we build the speed, accuracy, and confidence required to excel. Our expert mentors work closely with each student to address individual weaknesses, monitor progress, and provide strategic tips.`,
      duration: '6 Months',
      eligibility: 'Graduates / Class 12',
      batch: 'New Batch Starting Soon',
      features: defaultFeatures,
    }
  }

  const theme = CATEGORY_THEMES[course.category] || {
    bg: 'bg-blue-600',
    text: 'text-blue-600 dark:text-blue-400',
    gradient: 'from-blue-600/10 via-blue-500/5 to-transparent',
    lightBg: 'bg-blue-50 dark:bg-blue-950/20',
    border: 'border-blue-200 dark:border-blue-800/40',
    badgeColor: 'bg-blue-500 text-white',
  }

  const featuresToRender = course.features || defaultFeatures

  const detailedDescription =
    course.detailedDesc && typeof course.detailedDesc === 'string'
      ? course.detailedDesc
      : `${course.desc} This preparation program at ACS Academy is structured to align precisely with the latest exam patterns and difficulty trends. Our curriculum covers all major topics from the foundational level up to advanced-level problem solving, ensuring conceptual clarity.

Through a structured daily schedule of interactive lectures, practice worksheets, and continuous assessment tests, we build the speed, accuracy, and confidence required to excel. Our expert mentors work closely with each student to address individual weaknesses, monitor progress, and provide strategic tips.`

  return (
    <>
      <Navbar />
      <main className="course-details-page">
        <div className="container">
          {/* Back button */}
          <Link
            href="/courses"
            className="course-back-btn"
          >
            <ArrowLeft className="size-4" />
            <span>Back to Courses</span>
          </Link>

          {/* Grid Layout */}
          <div className="course-details-grid">
            {/* Left Content (2 Columns) */}
            <div className="course-details-main">
              {/* Hero Banner Header */}
              <div className={`course-hero-banner banner-${course.category}`}>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className={`course-badge badge-${course.category}`}>
                      {CATEGORY_LABELS[course.category] || course.category}
                    </span>
                    {course.badge && course.badge.toLowerCase() !== (CATEGORY_LABELS[course.category] || course.category).toLowerCase() && (
                      <span className="course-badge" style={{ background: '#F59E0B', color: '#fff' }}>
                        {course.badge}
                      </span>
                    )}
                  </div>
                  <h1 className="course-title">
                    {course.name} Coaching
                  </h1>
                  <p className="course-excerpt">
                    {course.desc}
                  </p>
                </div>
              </div>

              {/* Course Media / Visual Placeholder */}
              <div className="course-media-box">
                {course.imageUrl || course.logoPath ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={course.imageUrl || encodeURI(course.logoPath)}
                    alt={course.name}
                    style={course.imageUrl ? undefined : { objectFit: 'contain', padding: '9% 20%', background: '#fff' }}
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-muted flex flex-col items-center justify-center p-6 text-center">
                    <div className="size-16 md:size-20 rounded-2xl flex items-center justify-center bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800/40 text-3xl mb-4">
                      <i className={`fas ${course.icon || 'fa-graduation-cap'} text-blue-600 dark:text-blue-400`} />
                    </div>
                    <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                      ACS Academy Course
                    </span>
                    <h3 className="text-xl md:text-2xl font-black mt-1" style={{ color: 'var(--foreground)' }}>{course.name} Program</h3>
                  </div>
                )}
              </div>

              {/* Course Overview */}
              <div className="course-overview-section" id="exam-overview">
                <h2 className="course-overview-title">{course.overview?.length ? `${course.name} Overview` : 'Course Overview'}</h2>
                <div className="course-overview-text">
                  {course.overview?.length ? (
                    <PortableText value={course.overview} components={portableTextComponents} />
                  ) : typeof course.detailedDesc === 'string' || !course.detailedDesc ? (
                    detailedDescription.split('\n\n').map((para: string, i: number) => (
                      <p key={i}>{para}</p>
                    ))
                  ) : (
                    <PortableText value={course.detailedDesc} components={portableTextComponents} />
                  )}
                </div>
              </div>

              {/* Exam information (from Sanity) */}
              {EXAM_SECTIONS.some((sec) => course[sec.key]?.length) && (
                <div className="exam-info">
                  <style>{EXAM_INFO_CSS}</style>
                  <nav className="exam-info-nav" aria-label="Exam information">
                    {EXAM_SECTIONS.filter((sec) => course[sec.key]?.length).map((sec) => (
                      <a key={sec.key} href={`#exam-${sec.key}`}>{sec.title}</a>
                    ))}
                  </nav>
                  {EXAM_SECTIONS.filter((sec) => sec.key !== 'overview' && course[sec.key]?.length).map((sec) => (
                    <section key={sec.key} id={`exam-${sec.key}`} className="exam-info-section">
                      <h2 className="course-overview-title">{course.name} {sec.title}</h2>
                      <div className="course-overview-text">
                        <PortableText value={course[sec.key]} components={portableTextComponents} />
                      </div>
                    </section>
                  ))}
                  {course.lastReviewed && (
                    <p className="exam-info-note">
                      Exam information last reviewed on {new Date(course.lastReviewed).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}. Always confirm dates and figures on the official website{course.conductingBody ? ` of ${course.conductingBody}` : ''}.
                    </p>
                  )}
                </div>
              )}

              {/* Course Key Features */}
              <div className="course-features-section">
                <h2 className="course-features-title">What You Will Get</h2>
                <div className="course-features-grid">
                  {featuresToRender.map((feature: string, idx: number) => (
                    <div
                      key={idx}
                      className="course-feature-card"
                    >
                      <CheckCircle className="size-5 course-feature-icon" />
                      <span className="course-feature-text">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar Widget (1 Column) */}
            <div className="course-sidebar-widget">
              {/* Course Info Widget */}
              <div className="course-info-widget">
                <h3 className="course-widget-title">
                  Course Details
                </h3>

                <div className="course-info-list">
                  <div className="course-info-item">
                    <div className="course-info-label">
                      <Clock className="size-4 shrink-0" />
                      <span>Duration</span>
                    </div>
                    <span className="course-info-value">{course.duration}</span>
                  </div>

                  <div className="course-info-item">
                    <div className="course-info-label">
                      <GraduationCap className="size-4 shrink-0" />
                      <span>Eligibility</span>
                    </div>
                    <span className="course-info-value">{course.eligibility}</span>
                  </div>

                  <div className="course-info-item">
                    <div className="course-info-label">
                      <Calendar className="size-4 shrink-0" />
                      <span>New Batch</span>
                    </div>
                    <span className="course-info-value">{course.batch}</span>
                  </div>

                  <div className="course-info-item">
                    <div className="course-info-label">
                      <Users className="size-4 shrink-0" />
                      <span>Batch Size</span>
                    </div>
                    <span className="course-info-value" style={{ color: '#ef4444' }}>Limited Seats</span>
                  </div>
                </div>

                {/* Admission Status Alert Banner */}
                <div className={`course-status-banner banner-${course.category}`}>
                  <Award className="size-5 shrink-0 mt-0.5" />
                  <div>
                    <strong>Admissions Open for {course.batch} Batch!</strong>
                    <p style={{ marginTop: '4px', opacity: 0.85 }}>Register today to secure your seat and receive free expert counseling.</p>
                  </div>
                </div>

                <a
                  href="#counselling"
                  className="course-widget-btn"
                >
                  Apply Now
                </a>
              </div>

              {/* Support Info Card */}
              <div className="course-support-card">
                <h4 className="course-support-title">
                  <HelpCircle className="size-5" /> Need Counselling?
                </h4>
                <p className="course-support-text">
                  Confused about which batch fits your schedule? Speak directly with our head of department for guidance.
                </p>
                <div className="course-support-links">
                  <a href="tel:+918149895185" className="course-support-link">
                    <i className="fas fa-phone" /> +91 81498 95185
                  </a>
                  <a href="https://wa.me/918149895185" className="course-support-link" style={{ color: '#16a34a' }}>
                    <i className="fab fa-whatsapp" /> WhatsApp Support
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reusing Counselling Section at the bottom */}
        <div style={{ borderTop: '1px solid var(--border)', marginTop: '80px', paddingTop: '32px' }}>
          <Counselling />
        </div>
      </main>
      <Footer />
    </>
  )
}

export async function generateStaticParams() {
  // Fetch dynamic slugs from Sanity
  const { data: dynamicCourses } = (await sanityFetch({
    query: defineQuery(`*[_type == "course" && defined(slug.current)] { "slug": slug.current }`),
    perspective: 'published',
    stega: false,
  })) as { data: any[] | null }

  const dynamicSlugs = (dynamicCourses || []).map((c: any) => ({
    slug: c.slug,
  }))

  const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  // Flatten the static panel data
  const staticSlugs = Object.entries(panels).flatMap(([_, cards]) =>
    cards.map((c) => ({
      slug: c.slug || slugify(c.name),
    }))
  )

  const allSlugs = [...staticSlugs, ...dynamicSlugs]
  const seen = new Set()
  return allSlugs.filter((el) => {
    const duplicate = seen.has(el.slug)
    seen.add(el.slug)
    return !duplicate
  })
}
