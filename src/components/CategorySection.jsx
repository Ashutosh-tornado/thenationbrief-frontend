import { Link } from 'react-router-dom'
import PostCard from './PostCard'

const CATEGORY_META = {
  'defence': { color: '#e63946', desc: 'Military & Defence' },
  'global-affairs': { color: '#3b82f6', desc: 'Geopolitics & Diplomacy' },
  'strategic-affairs': { color: '#f59e0b', desc: 'Strategy & Security' },
  'cricket': { color: '#22c55e', desc: 'Cricket & Sports' },
  'indian-infra-tech': { color: '#f97316', desc: 'Infrastructure & Technology' },
}

const CategorySection = ({ category, posts }) => {
  if (!posts?.length) return null
  const meta = CATEGORY_META[category.slug] || { color: '#e63946', desc: '' }

  return (
    <section className="mb-14">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-1 h-9 rounded-full" style={{ backgroundColor: meta.color }} />
          <div>
            <h2 className="text-white font-black text-xl" style={{ fontFamily: 'Playfair Display, serif' }}>
              {category.name}
            </h2>
            <p className="text-xs" style={{ color: '#4b5563' }}>{meta.desc}</p>
          </div>
        </div>
        <Link to={`/category/${category.slug}`}
          className="text-xs font-semibold px-4 py-2 rounded-full border transition-all"
          style={{ borderColor: meta.color + '50', color: meta.color }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = meta.color + '15'}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {posts.slice(0, 3).map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  )
}

export default CategorySection