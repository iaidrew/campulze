export default function ScholarCard() {
  return (
    <div className="flex items-center justify-between bg-[#111827] border border-gray-800 rounded-xl p-4">

      <div className="flex items-center gap-3">

        <div className="h-10 w-10 rounded-full bg-gray-700 flex items-center justify-center">
          AK
        </div>

        <div>
          <p className="font-semibold">Aditya Kumar</p>
          <p className="text-xs text-gray-400">MIT</p>
        </div>

      </div>

      <div className="text-right">
        <p className="text-lg font-bold text-indigo-400">892</p>
        <p className="text-xs text-gray-400">Score</p>
      </div>

    </div>
  )
}