'use client'

import { useEffect, useRef } from 'react'

/**
 * Trustindex Google-reviews widget. The widget's look and star filter
 * (4–5 stars only) are configured in the Trustindex dashboard; the loader
 * script renders it in place of the script tag.
 */
export default function TrustindexWidget({ widgetId }: { widgetId: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current
    if (!host || host.dataset.loaded) return
    host.dataset.loaded = '1'
    const s = document.createElement('script')
    s.src = `https://cdn.trustindex.io/loader.js?${widgetId}`
    s.defer = true
    s.async = true
    host.appendChild(s)
  }, [widgetId])

  return <div ref={ref} className="grv-trustindex" />
}
