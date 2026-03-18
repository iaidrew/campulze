"use client"

import { useSearchParams } from "next/navigation"
import { search } from "@/lib/search/search-services"
import SearchResultCard from "@/components/search/search-result-card"

export default function SearchPage() {
  const params = useSearchParams()
  const query = params.get("q") || ""

  const results = search(query)

  return (
    <main className="p-6 space-y-6 max-w-3xl mx-auto">

      <h1 className="text-2xl font-bold">
        Search Results
      </h1>

      {results.map((result) => (
        <SearchResultCard key={result.id} result={result} />
      ))}

    </main>
  )
}