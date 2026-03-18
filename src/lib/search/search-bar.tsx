"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function SearchBar() {
  const [query, setQuery] = useState("")
  const router = useRouter()

  const handleSearch = () => {
    if (!query) return
    router.push(`/search?q=${query}`)
  }

  return (
    <div className="flex gap-2">

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search scholars, universities, events..."
        className="flex-1 bg-[#111827] border border-gray-800 rounded-lg p-2 text-sm"
      />

      <button
        onClick={handleSearch}
        className="bg-indigo-600 px-4 rounded-lg"
      >
        Search
      </button>

    </div>
  )
}