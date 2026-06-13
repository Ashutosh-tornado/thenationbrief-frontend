import { useState, useEffect } from 'react'
import { useParams, Link, useLocation } from 'react-router-dom'
import { fetchPostBySlug } from '../utils/api'
import { useTheme } from '../context/ThemeContext'

const CATEGORY_META = {
  'defence':           { label:'Defence',       color:'#2563EB' },
  'global-affairs':    { label:'Global Affairs', color:'#D97706' },
  'strategic-affairs': { label:'Strategic',      color:'#7c3aed' },
  'daily-brief':       { label:'Daily Brief',    color:'#DC2626' },
  'indian-infra-tech': { label:'Infra & Tech',   color:'#10B981' },
}

const processContent = (html) => {
  if (!html) return ''
  const siteUrl = 'https://ghostwhite-finch-655895.hostingersite.com'
  let p = html.replace(new RegExp(`href="${siteUrl}[^"]*?(#[^"]+)"`, 'g'), 'href="$1"')
  p = p.replace(/href="https?:\/\/[^"]*?(#[^"]+)"/g, 'href="$1"')
  p = p.replace(/background-color\s*:\s*[^;'"]+;?/gi, '')
  p = p.replace(/background\s*:\s*(?!url|linear|radial)[^;'"]+;?/gi, '')
  return p
}

const SinglePost = () => {
  const { slug }   = useParams()
  const { isDark } = useTheme()
  const location   = useLocation()
  const [post,    setPost]    = useState(null)
  const [loading, setLoading] = useState(true)

  const fromCtx   = location.state?.from
  const fromSlug  = location.state?.categorySlug
  const fromLabel = location.state?.categoryLabel

  useEffect(() => {
    setLoading(true); setPost(null)
    fetchPostBySlug(slug)
      .then(d => { setPost(d); setLoading(false) })
      .catch(() => setLoading(false))
  }, [slug])

  useEffect(() => {
    if (!post) return
    // Anchor smooth scroll
    const handleAnchorClick = (e) => {
      const href = e.currentTarget.getAttribute('href')
      if (href?.startsWith('#')) {
        e.preventDefault()
        const el = document.querySelector(href)
        if (el) el.scrollIntoView({ behavior:'smooth', block:'start' })
      }
    }
    const anchors = document.querySelectorAll('a[href^="#"]')
    anchors.forEach(a => a.addEventListener('click', handleAnchorClick))
    return () => anchors.forEach(a => a.removeEventListener('click', handleAnchorClick))
  }, [post])

  const BG = isDark ? '#0B0C10' : '#F5F5F0'
  const B  = isDark ? '#1E293B' : '#E5E5E5'
  const TM = isDark ? '#9ca3af' : '#6b7280'

  if (loading) return (
    <div className="flex flex-col items-center justify-center gap-3"
      style={{ minHeight:'60vh', backgroundColor:BG }}>
      <div className="w-8 h-8 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
      <p className="text-xs" style={{ fontFamily:'JetBrains Mono, monospace', color:'#6b7280' }}>
        DECRYPTING FILE...
      </p>
    </div>
  )

  if (!post) return (
    <div className="flex justify-center items-center"
      style={{ minHeight:'60vh', backgroundColor:BG }}>
      <p className="text-sm" style={{ fontFamily:'JetBrains Mono, monospace', color:'#6b7280' }}>
        FILE NOT FOUND.
      </p>
    </div>
  )

  const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url
  const categories    = post._embedded?.['wp:term']?.[0] || []
  const primaryCat    = categories[0]
  const cm            = primaryCat
    ? (CATEGORY_META[primaryCat.slug] || { label:primaryCat.name, color:'#2563EB' })
    : { label:'General', color:'#2563EB' }

  const date      = new Date(post.date).toLocaleDateString('en-IN',
    { day:'numeric', month:'long', year:'numeric' })
  const wordCount = post.content?.rendered?.replace(/<[^>]+>/g,'')?.split(' ')?.length || 300
  const readTime  = Math.max(2, Math.ceil(wordCount / 300))

  const backLabel = fromCtx === 'home'
    ? 'HOME'
    : fromCtx === 'category' && fromLabel
      ? fromLabel.toUpperCase()
      : cm.label.toUpperCase()

  const backPath = fromCtx === 'home'
    ? '/'
    : fromCtx === 'category' && fromSlug
      ? `/category/${fromSlug}`
      : primaryCat ? `/category/${primaryCat.slug}` : '/'

  return (
    <article style={{ backgroundColor:BG, minHeight:'100vh' }}>

      {/* ── TOC Hide ── */}
      <style>{`
        .ez-toc-container, .ez-toc-widget-container,
        .wp-block-table-of-contents, [class*="toc"] {
          display: none !important;
        }
      `}</style>



      {/* ── Content ── */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 relative z-10 pb-16 sm:pb-24 space-y-4 sm:space-y-6">

        {/* Back button */}
        <Link to={backPath}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider transition-opacity hover:opacity-70"
          style={{ fontFamily:'JetBrains Mono, monospace', color: cm.color }}>
          ← BACK TO {backLabel}
        </Link>



        {/* Badge + date + read time */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {primaryCat && (
            <Link to={`/category/${primaryCat.slug}`}
              className="text-white font-black px-2.5 sm:px-3 py-1 rounded uppercase tracking-widest"
              style={{ fontFamily:'JetBrains Mono, monospace', fontSize:'10px',
                       backgroundColor: cm.color }}>
              {cm.label}
            </Link>
          )}
          <span style={{ fontFamily:'JetBrains Mono, monospace', fontSize:'10px', color:TM }}>
            {date}
          </span>
          <span style={{ color:B, fontSize:'10px' }}>•</span>
          <span style={{ fontFamily:'JetBrains Mono, monospace', fontSize:'10px', color:TM }}>
            {readTime} MIN READ
          </span>
        </div>

        {/* Title */}
        <h1 className="font-black leading-tight"
          style={{
            fontFamily: 'Playfair Display, serif',
            fontSize:   'clamp(1.5rem, 5vw, 3rem)',
            color:       isDark ? '#F1F5F9' : '#1A1D20',
          }}
          dangerouslySetInnerHTML={{ __html: post.title.rendered }} />

        {/* Author */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-sm flex-shrink-0"
            style={{ backgroundColor: cm.color, fontFamily:'JetBrains Mono, monospace' }}>
            TNB
          </div>
          <div>
            <p className="text-xs font-bold"
              style={{ fontFamily:'JetBrains Mono, monospace',
                       color: isDark ? '#F1F5F9' : '#1A1D20' }}>
              TNB Editorial
            </p>
            <p style={{ fontFamily:'Inter, sans-serif', fontSize:'10px', color:TM }}>
              TheNationBrief Policy Research Desk
            </p>
          </div>
        </div>

        {/* Featured image inline */}
        {featuredImage && (
          <div className="space-y-2 sm:space-y-3 pt-2 sm:pt-4">
            <div className="rounded-xl sm:rounded-2xl overflow-hidden border shadow-lg"
              style={{ borderColor:B }}>
              <img src={featuredImage} alt="" className="w-full h-auto" />
            </div>

          </div>
        )}

        {/* Article content */}
        <div
          className="pt-2 sm:pt-4 article-content"
          style={{ color: isDark ? '#d1d5db' : '#374151' }}
          dangerouslySetInnerHTML={{ __html: processContent(post.content.rendered) }}
        />

        {/* Footer nav */}
        <div className="pt-6 sm:pt-8 flex items-center justify-between border-t"
          style={{ borderColor:B }}>
          <Link to={backPath}
            className="text-xs font-bold uppercase tracking-wider transition-opacity hover:opacity-70"
            style={{ fontFamily:'JetBrains Mono, monospace', color: cm.color }}>
            ← {backLabel.charAt(0) + backLabel.slice(1).toLowerCase()}
          </Link>
          <Link to="/"
            className="text-xs font-bold uppercase tracking-wider transition-opacity hover:opacity-70"
            style={{ fontFamily:'JetBrains Mono, monospace', color:TM }}>
            Home →
          </Link>
        </div>
      </div>
    </article>
  )
}

export default SinglePost