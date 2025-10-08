import { useEffect, useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

export default function DetailPage() {
  const { section, year, title } = useParams()
  const [item, setItem] = useState(null)
  const decodedTitle = useMemo(() => decodeURIComponent(title), [title])

  useEffect(() => {
    async function load() {
      try {
        const endpoint = `/api/${section}/${year}`
        const { data } = await axios.get(endpoint)
        const match = data.find((x) => x.title === decodedTitle)
        setItem(match || null)
      } catch (e) {
        setItem(null)
      }
    }
    load()
  }, [section, year, decodedTitle])

  if (!item) {
    return (
      <div className="max-w-3xl mx-auto p-4 sm:p-6">
        <Link to="/" className="text-blue-600 hover:underline">← Back</Link>
        <h1 className="text-xl font-semibold mt-4">No content found for this year</h1>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6">
      <Link to="/" className="text-blue-600 hover:underline">← Back</Link>
      <h1 className="text-3xl font-bold mt-4">{item.title}</h1>
      {item.image ? (
        <img src={item.image} alt={item.title} className="mt-4 w-full max-w-2xl rounded-md shadow" />
      ) : null}
      {item.artist ? <p className="mt-3 text-gray-700"><span className="font-medium">Artist:</span> {item.artist}</p> : null}
      {item.genre ? <p className="text-gray-700"><span className="font-medium">Genre:</span> {item.genre}</p> : null}
      <div className="mt-5 bg-white border rounded p-4 shadow-sm">
        <p className="text-gray-800 leading-relaxed">{item.details || item.description}</p>
      </div>
    </div>
  )
}


