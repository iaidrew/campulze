export default function CollaborationCard() {
  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl p-4">

      <div className="flex justify-between items-start mb-3">

        <div>
          <h3 className="font-semibold">
            AI Research Assistant
          </h3>

          <p className="text-sm text-gray-400">
            Posted by Aditya Kumar • MIT
          </p>
        </div>

        <span className="text-xs bg-indigo-600 px-2 py-1 rounded-full">
          Project
        </span>

      </div>

      <p className="text-sm text-gray-300 mb-4">
        Looking for collaborators to build an AI assistant that helps
        students summarize research papers automatically.
      </p>

      <div className="flex justify-between items-center">

        <span className="text-xs text-gray-400">
          3 collaborators needed
        </span>

        <button className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg text-sm">
          Join Project
        </button>

      </div>

    </div>
  )
}