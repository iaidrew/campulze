"use client"

export default function Composer() {
  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl p-4">

      <div className="flex items-center gap-3">

        <div className="h-10 w-10 rounded-full bg-gray-700 flex items-center justify-center text-sm">
          AK
        </div>

        <button className="flex-1 text-left bg-[#0B0F19] hover:bg-[#121826] transition rounded-full px-4 py-2 text-gray-400">
          Share a project, achievement, or opportunity...
        </button>

      </div>

      <div className="flex justify-between mt-4 text-sm text-gray-400">

        <button className="hover:text-white transition">
          Project
        </button>

        <button className="hover:text-white transition">
          Achievement
        </button>

        <button className="hover:text-white transition">
          Announcement
        </button>

        <button className="hover:text-white transition">
          Event
        </button>

      </div>

    </div>
  )
}