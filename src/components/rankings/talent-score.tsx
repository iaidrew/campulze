import { calculateTalentScore } from "@/lib/utils/talent-score"

export default function TalentScore() {
  const score = calculateTalentScore({
    projects: 6,
    achievements: 3,
    events: 4,
    engagement: 12
  })

  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl p-4 text-center">

      <p className="text-sm text-gray-400">
        Talent Score
      </p>

      <p className="text-3xl font-bold text-indigo-400">
        {score}
      </p>

    </div>
  )
}