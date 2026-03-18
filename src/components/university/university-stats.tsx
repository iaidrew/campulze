export default function UniversityStats() {
  return (
    <div className="grid grid-cols-2 gap-4">

      <div className="bg-[#111827] border border-gray-800 rounded-xl p-4 text-center">
        <p className="text-xl font-bold">11.5k</p>
        <p className="text-sm text-gray-400">Students</p>
      </div>

      <div className="bg-[#111827] border border-gray-800 rounded-xl p-4 text-center">
        <p className="text-xl font-bold">42</p>
        <p className="text-sm text-gray-400">Active Events</p>
      </div>

      <div className="bg-[#111827] border border-gray-800 rounded-xl p-4 text-center">
        <p className="text-xl font-bold">1.3k</p>
        <p className="text-sm text-gray-400">Achievements</p>
      </div>

      <div className="bg-[#111827] border border-gray-800 rounded-xl p-4 text-center">
        <p className="text-xl font-bold">#1</p>
        <p className="text-sm text-gray-400">Global Rank</p>
      </div>

    </div>
  )
}