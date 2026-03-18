"use client"

type Opportunity = {
  title?: string
  organization?: string
  category?: string
  description?: string
  deadline?: string
  prize?: string
  link?: string
}

export default function OpportunityCard({
  opportunity
}: {
  opportunity?: Opportunity
}) {

  if (!opportunity) {
    return null
  }

  return (

    <div className="bg-[#111827] border border-gray-800 rounded-xl p-5 space-y-2">

      <p className="text-xs text-indigo-400">
        {opportunity.category || "Opportunity"}
      </p>

      <h3 className="text-lg font-bold">
        {opportunity.title || "Untitled"}
      </h3>

      <p className="text-gray-400 text-sm">
        {opportunity.organization || "Unknown"}
      </p>

      <p className="text-sm text-gray-300">
        {opportunity.description || ""}
      </p>

      <div className="flex justify-between items-center text-sm mt-2">

        <span>
          Deadline: {opportunity.deadline || "N/A"}
        </span>

        <span className="text-green-400">
          {opportunity.prize || ""}
        </span>

      </div>

      {opportunity.link && (
        <a
          href={opportunity.link}
          target="_blank"
          className="inline-block mt-3 px-4 py-2 bg-indigo-600 rounded text-white"
        >
          View Details
        </a>
      )}

    </div>

  )
}