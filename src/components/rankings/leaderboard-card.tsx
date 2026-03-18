"use client"

type Scholar = {
  name: string
  university: string
  avatar_url: string
  talent_score: number
}

export default function LeaderboardCard({
  scholar,
  rank
}: {
  scholar: Scholar
  rank: number
}) {

  return (

    <div className="bg-[#111827] border border-gray-800 rounded-xl p-4 flex items-center justify-between">

      <div className="flex items-center gap-4">

        <p className="text-lg font-bold">
          #{rank}
        </p>

        {scholar.avatar_url ? (
          <img
            src={scholar.avatar_url}
            className="w-10 h-10 rounded-full"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
            {scholar.name?.charAt(0)}
          </div>
        )}

        <div>

          <p className="font-semibold">
            {scholar.name}
          </p>

          <p className="text-sm text-gray-400">
            {scholar.university}
          </p>

        </div>

      </div>

      <p className="text-indigo-400 font-bold">
        {scholar.talent_score}
      </p>

    </div>

  )
}