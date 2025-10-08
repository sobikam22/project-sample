import { useMemo } from 'react'

export default function YearSelector({ year, onChange }) {
  const years = useMemo(() => {
    const start = 1950
    const end = 2020
    const list = []
    for (let y = end; y >= start; y -= 1) list.push(y)
    return list
  }, [])

  return (
    <div className="year-selector">
      <label htmlFor="year" className="block mb-2 font-medium">Select Year</label>
      <select
        id="year"
        value={year}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
      >
        <option value="">-- Choose a year --</option>
        {years.map((y) => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>
    </div>
  )
}


