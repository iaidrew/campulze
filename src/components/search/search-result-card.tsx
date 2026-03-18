import { SearchResult } from "@/lib/search/search-services"

export default function SearchResultCard({
  result
}: {
  result: SearchResult
}) {
  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl p-4">

      <span className="text-xs bg-indigo-600 px-2 py-1 rounded">
        {result.type}
      </span>

      <h3 className="font-semibold mt-2">
        {result.title}
      </h3>

      <p className="text-sm text-gray-400">
        {result.subtitle}
      </p>

    </div>
  )
}