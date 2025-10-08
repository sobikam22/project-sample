import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import YearSelector from '../components/YearSelector'
import SectionCard from '../components/SectionCard'
import axios from 'axios'

export default function Home() {
  const [year, setYear] = useState('')
  const [news, setNews] = useState([])
  const [music, setMusic] = useState([])
  const [media, setMedia] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function fetchAll() {
      if (!year) {
        setNews([]); setMusic([]); setMedia([])
        return
      }
      try {
        setLoading(true)
        const [n, m, md] = await Promise.all([
          axios.get(`/api/news/${year}`),
          axios.get(`/api/music/${year}`),
          axios.get(`/api/media/${year}`),
        ])
        setNews(n.data || [])
        setMusic(m.data || [])
        setMedia(md.data || [])
      } catch {
        setNews([]); setMusic([]); setMedia([])
      } finally { setLoading(false) }
    }
    fetchAll()
  }, [year])

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      <header className="mb-6 sm:mb-8">
        <h1 className="text-3xl sm:text-4xl">Digital Time Travel (India Edition)</h1>
        <p className="mt-2 text-gray-600">Select a year to explore highlights across News, Music and Media.</p>
      </header>

      <div className="mb-8 bg-white border rounded p-4 shadow-sm">
        <YearSelector year={year} onChange={setYear} />
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          <Section title="News & Events" sectionKey="news" year={year} items={news} />
          <Section title="Music & Entertainment" sectionKey="music" year={year} items={music} />
          <Section title="Media & Trends" sectionKey="media" year={year} items={media} />
        </>
      )}
    </div>
  )
}

function Section({ title, sectionKey, year, items }) {
  return (
    <div className="mb-10">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>
      {!year ? (
        <p className="text-gray-600">Please select a year to view content.</p>
      ) : items.length === 0 ? (
        <p className="text-gray-600">No content found for this year</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <motion.div key={`${sectionKey}-${item.title}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: idx * 0.03 }}>
              <SectionCard section={sectionKey} item={item} year={year} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}


