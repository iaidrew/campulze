"use client"

export default function DiscoverFilters() {
  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl p-4 space-y-4">

      <div>
        <h4 className="text-sm font-semibold mb-2">
          Filters
        </h4>

        <label className="flex items-center gap-2 text-sm text-gray-400">
          <input type="checkbox" />
          Remote only
        </label>
      </div>

      <div>
        <h4 className="text-sm font-semibold mb-2">
          Sort By
        </h4>

        <div className="space-y-2">

          <button className="block w-full text-left text-sm bg-indigo-600 px-3 py-2 rounded-lg">
            Trending
          </button>

          <button className="block w-full text-left text-sm text-gray-400 hover:text-white">
            Deadline Soon
          </button>

          <button className="block w-full text-left text-sm text-gray-400 hover:text-white">
            Most Applied
          </button>

        </div>

      </div>

    </div>
  )
}