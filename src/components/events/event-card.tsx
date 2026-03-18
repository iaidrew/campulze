export default function EventCard() {
  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl overflow-hidden">

      <div className="h-40 bg-gray-700"></div>

      <div className="p-4">

        <div className="flex justify-between mb-2">
          <span className="text-xs bg-indigo-600 px-2 py-1 rounded-full">
            Hackathon
          </span>

          <span className="text-xs text-yellow-400">
            $10,000 Prize
          </span>
        </div>

        <h3 className="font-semibold mb-1">
          Global AI Hackathon
        </h3>

        <p className="text-sm text-gray-400 mb-3">
          Stanford University
        </p>

        <div className="flex justify-between text-xs text-gray-400">

          <span>Deadline: 14 days</span>

          <button className="text-indigo-400 hover:text-indigo-300">
            View Details
          </button>

        </div>

      </div>

    </div>
  )
}