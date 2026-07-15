'use client'

interface Video {
  _id?: string
  title: string
  url: string
  category: string
  views?: string
  isFeatured?: boolean
  order?: number
}

interface YouTubeProps {
  initialVideos?: Video[]
}

const fallbackVideos: Video[] = [
  { category: 'Banking', title: 'IBPS PO 2026 Complete Strategy', views: '45K views', url: 'https://www.youtube.com/watch?v=PLrAXtmErZgOeY0lkVCIVafdGFOTi45amq' },
  { category: 'MBA', title: 'MBA CET 2026 Last 30 Days Plan', views: '38K views', url: 'https://www.youtube.com/watch?v=PLrAXtmErZgOeY0lkVCIVafdGFOTi45amq' },
  { category: 'SSC', title: 'SSC CGL Reasoning Top 50 Questions', views: '62K views', url: 'https://www.youtube.com/watch?v=PLrAXtmErZgOeY0lkVCIVafdGFOTi45amq' },
]

function getEmbedUrl(url: string) {
  if (!url) return 'https://www.youtube.com/embed/videoseries?list=PLrAXtmErZgOeY0lkVCIVafdGFOTi45amq'
  
  // 1. Match watch parameters
  const watchMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/)
  if (watchMatch) {
    // Check if there is also a playlist parameter in the watch URL
    const listMatch = url.match(/list=([a-zA-Z0-9_-]+)/)
    if (listMatch) {
      return `https://www.youtube.com/embed/${watchMatch[1]}?list=${listMatch[1]}`
    }
    return `https://www.youtube.com/embed/${watchMatch[1]}`
  }

  // 2. Match playlist-only URL
  const listMatch = url.match(/list=([a-zA-Z0-9_-]+)/)
  if (listMatch) {
    return `https://www.youtube.com/embed/videoseries?list=${listMatch[1]}`
  }

  return url
}

export default function YouTube({ initialVideos }: YouTubeProps) {
  // If we have dynamic videos from Sanity, use them. Otherwise, fall back.
  const hasDynamic = initialVideos && initialVideos.length > 0
  const videosList = hasDynamic ? initialVideos : fallbackVideos

  // Find the featured video or take the first one
  const featuredVideo = hasDynamic 
    ? (initialVideos.find(v => v.isFeatured) || initialVideos[0])
    : { title: 'Free Classes – Banking, SSC, MBA & More', url: 'https://www.youtube.com/embed/videoseries?list=PLrAXtmErZgOeY0lkVCIVafdGFOTi45amq', category: 'ACS Academy Channel', views: '1000+ free videos' }

  // Sidebar videos (excluding the featured one if using dynamic data)
  const sidebarVideos = hasDynamic
    ? initialVideos.filter(v => v._id !== featuredVideo._id).slice(0, 3)
    : fallbackVideos

  const featuredEmbed = getEmbedUrl(featuredVideo.url)

  return (
    <section className="youtube-sec section" id="youtube">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Free Learning</div>
          <h2 className="section-title split-text">Learn for <span className="gradient-text">Free on YouTube</span></h2>
          <p className="section-sub">1000+ free videos to kickstart your preparation</p>
        </div>
        <div className="yt-featured">
          {/* Main Embed Video */}
          <div className="yt-main glass-card">
            <div className="yt-embed-wrap">
              <iframe 
                src={featuredEmbed} 
                title={featuredVideo.title} 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen 
                loading="lazy"
              ></iframe>
            </div>
            <div className="yt-main-info">
              <span className="yt-badge"><i className="fab fa-youtube"></i> {featuredVideo.category || 'Featured'}</span>
              <h3>{featuredVideo.title}</h3>
              <p>{hasDynamic ? 'Watch our high-quality session directly on YouTube. Subscribe for regular updates.' : '1000+ free videos covering complete syllabus, daily current affairs, previous year papers & tips.'}</p>
              <a href="https://www.youtube.com/@acsacademy" target="_blank" rel="noopener noreferrer" className="btn-yt magnetic"><i className="fab fa-youtube"></i> Subscribe Now</a>
            </div>
          </div>

          {/* Sidebar Videos */}
          <div className="yt-videos">
            {sidebarVideos.map((v, i) => (
              <a 
                key={v._id || i}
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="yt-vid-card glass-card hover:border-primary/30 transition-all block"
              >
                <div className="yt-thumb">
                  <div className={`yt-thumb-placeholder${i === 1 ? ' green' : ''}`}><i className="fab fa-youtube"></i></div>
                  <div className="yt-play-btn"><i className="fas fa-play"></i></div>
                </div>
                <div className="yt-vid-info">
                  <span className="yt-vid-tag">{v.category || (v as any).tag}</span>
                  <h4>{v.title}</h4>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
