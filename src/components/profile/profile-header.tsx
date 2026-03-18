export default function ProfileHeader() {
  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl p-6">

      <div className="flex items-center gap-4">

        <div className="h-20 w-20 rounded-full bg-gray-700 flex items-center justify-center text-xl font-semibold">
          AK
        </div>

        <div className="flex-1">
          <h2 className="text-xl font-bold">Aditya Kumar</h2>
          <p className="text-sm text-gray-400">MIT</p>
        </div>

        <button className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg text-sm">
          Follow
        </button>

      </div>

      <p className="text-gray-300 mt-4 text-sm">
        CS student building AI tools for education and research.
      </p>

    </div>
  )
}