import { Link } from 'react-router-dom'

export default function SectionCard({ section, item, year }) {
  return (
    <div className="border rounded overflow-hidden shadow-sm bg-white hover:shadow-md transition-shadow">
      {item.image ? (
        <img src={item.image} alt={item.title} className="w-full h-40 object-cover" />
      ) : null}
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
        {item.description ? (
          <p className="text-sm text-gray-700 mb-3">{item.description}</p>
        ) : null}
        <Link
          to={`/detail/${section}/${year}/${encodeURIComponent(item.title)}`}
          className="inline-block text-blue-600 hover:underline font-medium"
        >
          Read More
        </Link>
      </div>
    </div>
  )
}


